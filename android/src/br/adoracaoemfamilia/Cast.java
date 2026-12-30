package br.adoracaoemfamilia;

import android.util.Log;
import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.IOException;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.security.cert.X509Certificate;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import javax.net.ssl.SSLContext;
import javax.net.ssl.SSLSocket;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509TrustManager;
import org.json.JSONArray;
import org.json.JSONObject;

/** Fala direto com uma TV com Google Cast: abre nela a página do receptor e envia o estudo. */
class Cast extends Thread implements Rede.Destino {
    static final String APP = "22D67D46", CANAL = "urn:x-cast:br.adoracaoemfamilia";
    private static final String LIGA = "urn:x-cast:com.google.cast.tp.connection", VIVO = "urn:x-cast:com.google.cast.tp.heartbeat",
        TV = "urn:x-cast:com.google.cast.receiver", EU = "sender-adoracao", RAIZ = "receiver-0";
    private static final int MAX = 65536;
    private final Rede rede;
    private final String ip;
    private final int porta;
    private final BlockingQueue<byte[]> fila = new LinkedBlockingQueue<byte[]>();
    private static final byte[] FIM = new byte[0];
    private volatile Socket s;
    private volatile String sessao, destino;
    private volatile boolean parando;

    Cast(Rede r, String ip, int porta) { super("cast"); rede = r; this.ip = ip; this.porta = porta; }

    // ---------- mensagem do protocolo Cast (protobuf CastMessage) ----------
    private static void num(ByteArrayOutputStream o, int v) { while ((v & ~127) != 0) { o.write(v & 127 | 128); v >>>= 7; } o.write(v); }
    private static void texto(ByteArrayOutputStream o, int campo, String t) throws IOException { byte[] b = t.getBytes("UTF-8"); o.write(campo << 3 | 2); num(o, b.length); o.write(b); }
    static byte[] monta(String de, String para, String canal, String corpo) throws IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        o.write(1 << 3); o.write(0);
        texto(o, 2, de); texto(o, 3, para); texto(o, 4, canal);
        o.write(5 << 3); o.write(0);
        texto(o, 6, corpo);
        return o.toByteArray();
    }
    /** Devolve {origem, canal, texto}. */
    static String[] abre(byte[] b) throws IOException {
        String[] r = {"", "", ""};
        int[] p = {0};
        while (p[0] < b.length) {
            int k = le(b, p), campo = k >>> 3;
            if ((k & 7) == 0) le(b, p);
            else if ((k & 7) == 2) {
                int n = le(b, p);
                if (n < 0 || n > b.length - p[0]) throw new IOException("mensagem inválida");
                String t = new String(b, p[0], n, "UTF-8");
                p[0] += n;
                if (campo == 2) r[0] = t; else if (campo == 4) r[1] = t; else if (campo == 6) r[2] = t;
            } else throw new IOException("mensagem inválida");
        }
        return r;
    }
    private static int le(byte[] b, int[] p) throws IOException {
        int v = 0;
        for (int i = 0; i < 35; i += 7) {
            if (p[0] >= b.length) throw new IOException("mensagem cortada");
            int c = b[p[0]++];
            v |= (c & 127) << i;
            if ((c & 128) == 0) return v;
        }
        throw new IOException("número inválido");
    }

    private void envia(String para, String canal, String corpo) {
        try {
            byte[] m = monta(EU, para, canal, corpo);
            if (m.length <= MAX) fila.offer(m); else Log.w("Adoracao", new IOException("mensagem grande: " + m.length));
        } catch (IOException e) { Log.w("Adoracao", e); }
    }

    @Override public void manda(String linha) { String d = destino; if (d != null) envia(d, CANAL, "{\"x\":" + JSONObject.quote(linha) + "}"); }
    @Override public void para() {
        parando = true;
        if (sessao != null) envia(RAIZ, TV, "{\"type\":\"STOP\",\"requestId\":9,\"sessionId\":" + JSONObject.quote(sessao) + "}");
        fila.offer(FIM);
    }

    @Override public void run() {
        String fim = "falhou";
        try {
            InetAddress a = InetAddress.getByName(ip);
            if (!a.isSiteLocalAddress()) throw new IOException("fora da rede de casa");
            Socket cru = new Socket();
            s = cru;
            cru.connect(new InetSocketAddress(a, porta), 5000);
            // A TV usa um certificado próprio, que nenhuma autoridade assina; é assim em todo o Google Cast.
            SSLContext x = SSLContext.getInstance("TLS");
            x.init(null, new TrustManager[] {new X509TrustManager() {
                @Override public void checkClientTrusted(X509Certificate[] c, String t) { }
                @Override public void checkServerTrusted(X509Certificate[] c, String t) { }
                @Override public X509Certificate[] getAcceptedIssuers() { return new X509Certificate[0]; }
            }}, null);
            SSLSocket t = (SSLSocket) x.getSocketFactory().createSocket(cru, ip, porta, true);
            s = t;
            t.setSoTimeout(20000);
            t.startHandshake();
            escreve(new DataOutputStream(t.getOutputStream()));
            envia(RAIZ, LIGA, "{\"type\":\"CONNECT\",\"origin\":{}}");
            envia(RAIZ, TV, "{\"type\":\"LAUNCH\",\"requestId\":1,\"appId\":\"" + APP + "\"}");
            DataInputStream i = new DataInputStream(t.getInputStream());
            long limite = System.currentTimeMillis() + 45000;
            while (!parando) {
                int n = i.readInt();
                if (n < 0 || n > MAX * 2) throw new IOException("resposta inválida");
                byte[] b = new byte[n];
                i.readFully(b);
                String[] m = abre(b);
                JSONObject j;
                try { j = new JSONObject(m[2]); } catch (Exception e) { continue; }
                String tipo = j.optString("type");
                if (VIVO.equals(m[1])) { if ("PING".equals(tipo)) envia(m[0], VIVO, "{\"type\":\"PONG\"}"); }
                else if (LIGA.equals(m[1]) && "CLOSE".equals(tipo)) { if (m[0].equals(destino) || RAIZ.equals(m[0])) break; }
                else if (TV.equals(m[1])) {
                    if ("LAUNCH_ERROR".equals(tipo) || "INVALID_REQUEST".equals(tipo)) { fim = "recusou:" + j.optString("reason", tipo).replaceAll("[^A-Za-z_]", ""); break; }
                    if ("RECEIVER_STATUS".equals(tipo)) {
                        JSONObject app = nosso(j);
                        if (app != null) {
                            sessao = app.optString("sessionId");
                            if (destino == null && temCanal(app)) {
                                String d = app.optString("transportId");
                                envia(d, LIGA, "{\"type\":\"CONNECT\",\"origin\":{}}");
                                destino = d;
                                fim = "caiu";
                                rede.estado(this, "ligada");
                            }
                        } else if (sessao != null) break;
                    }
                }
                if (destino == null && System.currentTimeMillis() > limite) { fim = "recusou:" + (sessao == null ? "TEMPO" : "PAGINA"); para(); break; }
            }
        } catch (Exception e) { Log.w("Adoracao", e); }
        if (!parando) fila.offer(FIM);
        rede.estado(this, fim);
        rede.acabou(this);
    }

    private static JSONObject nosso(JSONObject j) {
        JSONObject st = j.optJSONObject("status");
        JSONArray l = st == null ? null : st.optJSONArray("applications");
        for (int i = 0; l != null && i < l.length(); i++) { JSONObject a = l.optJSONObject(i); if (a != null && APP.equals(a.optString("appId"))) return a; }
        return null;
    }
    private static boolean temCanal(JSONObject app) {
        JSONArray n = app.optJSONArray("namespaces");
        for (int i = 0; n != null && i < n.length(); i++) { JSONObject c = n.optJSONObject(i); if (c != null && CANAL.equals(c.optString("name"))) return true; }
        return false;
    }

    /** Uma linha só escreve no soquete; quando não há nada a enviar por 5 segundos, manda um sinal de vida. */
    private void escreve(final DataOutputStream o) {
        new Thread("cast-envia") { @Override public void run() {
            try {
                long sinal = System.currentTimeMillis();
                while (true) {
                    byte[] m = fila.poll(1, java.util.concurrent.TimeUnit.SECONDS);
                    if (m == FIM) break;
                    if (m != null) { o.writeInt(m.length); o.write(m); }
                    if (System.currentTimeMillis() - sinal > 5000) { sinal = System.currentTimeMillis(); byte[] v = monta(EU, RAIZ, VIVO, "{\"type\":\"PING\"}"); o.writeInt(v.length); o.write(v); }
                    if (fila.isEmpty()) o.flush();
                }
                o.flush();
            } catch (Exception e) { /* conexão encerrada */ }
            try { s.close(); } catch (IOException e) { /* já fechado */ }
        } }.start();
    }
}
