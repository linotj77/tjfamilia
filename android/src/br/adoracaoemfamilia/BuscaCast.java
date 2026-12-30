package br.adoracaoemfamilia;

import android.net.nsd.NsdManager;
import android.net.nsd.NsdServiceInfo;
import android.os.Handler;
import android.os.Looper;
import java.util.ArrayDeque;
import java.util.Map;

/** Procura no Wi-Fi as TVs com Google Cast, como fazem o Google Fotos e o YouTube. Usar só na linha principal. */
class BuscaCast implements NsdManager.DiscoveryListener {
    private final NsdManager nsd;
    private final Rede rede;
    private final Handler h = new Handler(Looper.getMainLooper());
    private final ArrayDeque<NsdServiceInfo> fila = new ArrayDeque<NsdServiceInfo>();
    private boolean resolvendo, parada;

    BuscaCast(NsdManager n, Rede r) { nsd = n; rede = r; }

    void comeca() {
        try { nsd.discoverServices("_googlecast._tcp", NsdManager.PROTOCOL_DNS_SD, this); } catch (Exception e) { parada = true; return; }
        h.postDelayed(new Runnable() { @Override public void run() { para(); } }, 15000);
    }
    void para() { if (parada) return; parada = true; try { nsd.stopServiceDiscovery(this); } catch (Exception e) { /* não chegou a começar */ } }

    /** O Android só resolve um endereço por vez. */
    private void proximo() {
        if (resolvendo || fila.isEmpty()) return;
        resolvendo = true;
        try {
            nsd.resolveService(fila.poll(), new NsdManager.ResolveListener() {
                @Override public void onResolveFailed(NsdServiceInfo s, int e) { segue(); }
                @Override public void onServiceResolved(NsdServiceInfo s) { mostra(s); segue(); }
            });
        } catch (Exception e) { segue(); }
    }
    private void segue() { h.post(new Runnable() { @Override public void run() { resolvendo = false; proximo(); } }); }
    private static String campo(Map<String, byte[]> m, String k) { try { byte[] b = m.get(k); return b == null ? "" : new String(b, "UTF-8"); } catch (Exception e) { return ""; } }
    private void mostra(NsdServiceInfo s) {
        if (s.getHost() == null || s.getHost().getAddress().length != 4) return;
        String nome = campo(s.getAttributes(), "fn"), modelo = campo(s.getAttributes(), "md"), ca = campo(s.getAttributes(), "ca");
        try { if (!ca.isEmpty() && (Integer.parseInt(ca) & 1) == 0) return; /* caixa de som, sem tela */ } catch (NumberFormatException e) { /* mostra mesmo assim */ }
        rede.achou("cast:" + s.getHost().getHostAddress() + ":" + s.getPort(), nome.isEmpty() ? modelo.isEmpty() ? "TV com Google Cast" : modelo : nome);
    }

    @Override public void onServiceFound(final NsdServiceInfo s) { h.post(new Runnable() { @Override public void run() { fila.add(s); proximo(); } }); }
    @Override public void onServiceLost(NsdServiceInfo s) { }
    @Override public void onDiscoveryStarted(String t) { }
    @Override public void onDiscoveryStopped(String t) { }
    @Override public void onStartDiscoveryFailed(String t, int e) { parada = true; }
    @Override public void onStopDiscoveryFailed(String t, int e) { }
}
