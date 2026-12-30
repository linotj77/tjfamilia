package br.adoracaoemfamilia;

import android.util.Log;
import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.ByteArrayOutputStream;
import java.io.Closeable;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.InterfaceAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Liga o celular à TV pelo Wi-Fi de casa, sem internet e sem Chromecast. As duas pontas usam este aplicativo.
 * A TV espera na PORTA; o celular pergunta à rede quem está esperando e envia linhas de texto (JSON).
 */
class Rede {
    interface Pagina { void chame(String js); }
    /** Uma TV conectada: por este aplicativo aberto nela ou por Google Cast. */
    interface Destino { void start(); void manda(String linha); void para(); }

    static final int PORTA = 47630;
    private static final String PERGUNTA = "ADORACAO?1", RESPOSTA = "ADORACAO!1:", OLA = "ADORACAO1";
    private static final int LINHA = 200000;
    private final Pagina pagina;

    Rede(Pagina p) { pagina = p; }

    private static void fecha(Closeable c) { if (c != null) try { c.close(); } catch (IOException e) { /* já fechado */ } }
    private static void linha(OutputStream o, String t) throws IOException { o.write((t + "\n").getBytes("UTF-8")); }
    private static String leia(InputStream i) throws IOException {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        for (int c; (c = i.read()) != '\n';) {
            if (c < 0) return null;
            if (b.size() > LINHA) throw new IOException("linha grande demais");
            b.write(c);
        }
        return b.toString("UTF-8");
    }

    // ---------- na TV ----------
    private volatile ServerSocket porta;
    private volatile DatagramSocket ouvido;
    private volatile Socket celular;
    private final BlockingQueue<String> chegou = new LinkedBlockingQueue<String>(400);

    String proxima() { return chegou.poll(); }

    synchronized void esperar(final String nome) {
        if (porta != null) return;
        try { ServerSocket s = new ServerSocket(); s.setReuseAddress(true); s.bind(new InetSocketAddress(PORTA)); porta = s; }
        catch (IOException e) { Log.w("Adoracao", e); return; }
        final ServerSocket s = porta;
        new Thread("tv-espera") { @Override public void run() {
            while (!s.isClosed()) try { atender(s.accept()); } catch (IOException e) { /* tenta de novo ou sai */ }
        } }.start();
        new Thread("tv-responde") { @Override public void run() {
            try (DatagramSocket d = new DatagramSocket(null)) {
                d.setReuseAddress(true);
                d.bind(new InetSocketAddress(PORTA));
                ouvido = d;
                byte[] m = new byte[64], r = (RESPOSTA + nome).getBytes("UTF-8");
                while (!s.isClosed()) {
                    DatagramPacket p = new DatagramPacket(m, m.length);
                    d.receive(p);
                    if (PERGUNTA.equals(new String(m, 0, p.getLength(), "UTF-8"))) d.send(new DatagramPacket(r, r.length, p.getSocketAddress()));
                }
            } catch (IOException e) { /* encerrado */ }
        } }.start();
    }

    private void atender(final Socket c) {
        new Thread("tv-recebe") { @Override public void run() {
            boolean aceito = false;
            try {
                c.setSoTimeout(5000);
                InputStream i = new BufferedInputStream(c.getInputStream());
                if (!OLA.equals(leia(i))) return;
                c.setSoTimeout(0);
                c.setKeepAlive(true);
                Socket antes = celular;
                celular = c;
                aceito = true;
                fecha(antes);
                linha(c.getOutputStream(), "pronto");
                for (String t; (t = leia(i)) != null && celular == c;) {
                    chegou.put(t);
                    pagina.chame("window.tvChegou&&tvChegou()");
                }
            } catch (IOException e) { /* o celular saiu */ } catch (InterruptedException e) { /* encerrado */ }
            finally {
                fecha(c);
                if (aceito && celular == c) { celular = null; pagina.chame("window.tvSaiu&&tvSaiu()"); }
            }
        } }.start();
    }

    /** Endereço desta TV na rede, para digitar no celular se a busca não achar. */
    static String endereco() {
        try {
            for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces()))
                if (n.isUp() && !n.isLoopback() && !n.isPointToPoint())
                    for (InetAddress a : Collections.list(n.getInetAddresses()))
                        if (a.getAddress().length == 4 && a.isSiteLocalAddress()) return a.getHostAddress();
        } catch (Exception e) { /* sem rede */ }
        return "";
    }

    // ---------- no celular ----------
    private final Map<String, String> tvs = Collections.synchronizedMap(new LinkedHashMap<String, String>());
    private volatile Destino envio;
    void achou(String id, String nome) { if (tvs.put(id, nome) == null) pagina.chame("window.tvAchou&&tvAchou()"); }
    void estado(Destino d, String e) { if (envio == d) pagina.chame("window.tvEstado&&tvEstado('" + e + "')"); }
    void acabou(Destino d) { if (envio == d) envio = null; }

    String lista() {
        JSONArray l = new JSONArray();
        synchronized (tvs) { for (Map.Entry<String, String> e : tvs.entrySet()) try { l.put(new JSONObject().put("ip", e.getKey()).put("nome", e.getValue())); } catch (Exception x) { /* ignora */ } }
        return l.toString();
    }

    void buscar() {
        tvs.clear();
        new Thread("busca-tv") { @Override public void run() {
            try (DatagramSocket d = new DatagramSocket()) {
                d.setBroadcast(true);
                d.setSoTimeout(300);
                byte[] q = PERGUNTA.getBytes("UTF-8"), m = new byte[256];
                for (int vez = 0; vez < 5; vez++) {
                    for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces()))
                        if (n.isUp() && !n.isLoopback()) for (InterfaceAddress a : n.getInterfaceAddresses())
                            if (a.getBroadcast() != null) try { d.send(new DatagramPacket(q, q.length, a.getBroadcast(), PORTA)); } catch (IOException e) { /* outra rede */ }
                    long fim = System.currentTimeMillis() + 1000;
                    while (System.currentTimeMillis() < fim) try {
                        DatagramPacket p = new DatagramPacket(m, m.length);
                        d.receive(p);
                        String t = new String(m, 0, p.getLength(), "UTF-8");
                        if (t.startsWith(RESPOSTA) && tvs.put(p.getAddress().getHostAddress(), t.substring(RESPOSTA.length())) == null) pagina.chame("window.tvAchou&&tvAchou()");
                    } catch (java.net.SocketTimeoutException e) { /* continua */ }
                }
            } catch (IOException e) { Log.w("Adoracao", e); }
            pagina.chame("window.tvAchou&&tvAchou(1)");
        } }.start();
    }

    private class Envio extends Thread implements Destino {
        final String ip;
        final BlockingQueue<String> fila = new LinkedBlockingQueue<String>();
        final Socket s = new Socket();
        Envio(String ip) { super("envia-tv"); this.ip = ip; }
        private void estado(String e) { Rede.this.estado(this, e); }
        @Override public void manda(String t) { fila.offer(t); }
        @Override public void para() { fila.offer(""); }
        @Override public void run() {
            boolean ligou = false;
            try {
                InetAddress a = InetAddress.getByName(ip);
                if (!a.isSiteLocalAddress()) throw new IOException("fora da rede de casa");
                s.connect(new InetSocketAddress(a, PORTA), 4000);
                s.setTcpNoDelay(true);
                OutputStream o = new BufferedOutputStream(s.getOutputStream());
                linha(o, OLA);
                o.flush();
                s.setSoTimeout(5000);
                final InputStream i = s.getInputStream();
                if (!"pronto".equals(leia(i))) throw new IOException("não é a TV");
                s.setSoTimeout(0);
                ligou = true;
                estado("ligada");
                new Thread("vigia-tv") { @Override public void run() {
                    try { while (i.read() >= 0) { /* a TV não manda mais nada */ } } catch (IOException e) { /* caiu */ }
                    fecha(s);
                    fila.offer("");
                } }.start();
                for (String t; !(t = fila.take()).isEmpty();) { linha(o, t); if (fila.isEmpty()) o.flush(); }
            } catch (Exception e) { Log.w("Adoracao", e); }
            fecha(s);
            estado(ligou ? "caiu" : "falhou");
            acabou(this);
        }
    }

    synchronized void conectar(String ip) {
        desligar();
        java.util.regex.Matcher m = java.util.regex.Pattern.compile("(cast:)?(\\d{1,3}(?:\\.\\d{1,3}){3})(?::(\\d{2,5}))?").matcher(ip);
        if (!m.matches()) { pagina.chame("window.tvEstado&&tvEstado('falhou')"); return; }
        envio = m.group(1) == null ? new Envio(m.group(2)) : new Cast(this, m.group(2), m.group(3) == null ? 8009 : Integer.parseInt(m.group(3)));
        envio.start();
    }
    void mandar(String t) { Destino e = envio; if (e != null && !t.isEmpty() && t.indexOf('\n') < 0) e.manda(t); }
    synchronized void desligar() { Destino e = envio; envio = null; if (e != null) e.para(); }

    synchronized void encerrar() { desligar(); fecha(porta); porta = null; fecha(celular); DatagramSocket d = ouvido; if (d != null) d.close(); }
}
