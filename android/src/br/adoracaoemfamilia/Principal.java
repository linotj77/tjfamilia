package br.adoracaoemfamilia;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.content.Context;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.net.nsd.NsdManager;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;

/** Mostra o aplicativo, que está inteiro dentro do APK (pasta assets). Links de fora abrem no navegador. */
public class Principal extends Activity {
    // Endereço reservado pelo Android para conteúdo que vem de dentro do aplicativo.
    private static final String HOST = "appassets.androidplatform.net";
    private static final String SITE = "https://linotj77.github.io/tjfamilia/";
    private static final int ESCOLHER = 1, SALVAR = 2;
    private static final int CHEIA = View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION;
    private WebView web;
    private FrameLayout raiz;
    private View video;
    private WebChromeClient.CustomViewCallback fimVideo;
    private ValueCallback<Uri[]> escolha;
    private File pronto;
    private volatile String recebido;
    private Rede rede;
    private BuscaCast busca;
    private WifiManager.MulticastLock trava;
    private boolean cheia;
    private int barras;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        raiz = new FrameLayout(this);
        web = new WebView(this);
        raiz.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(raiz);
        barras = getWindow().getDecorView().getSystemUiVisibility();
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setTextZoom(100);
        rede = new Rede(new Rede.Pagina() { @Override public void chame(final String js) {
            runOnUiThread(new Runnable() { @Override public void run() { if (!isDestroyed()) web.evaluateJavascript(js, null); } });
        } });
        web.addJavascriptInterface(new Ponte(), "AppAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return HOST.equals(r.getUrl().getHost()) ? deDentro(r.getUrl()) : null;
            }
            // Existe desde o Android 7; a biblioteca usada para montar é a do 6, por isso não há @Override aqui.
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return false;
                if ("https".equals(u.getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); }
                    catch (Exception e) { aviso("Nenhum navegador encontrado neste aparelho."); }
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> c, FileChooserParams p) {
                if (escolha != null) escolha.onReceiveValue(null);
                escolha = c;
                String tipos = String.valueOf(java.util.Arrays.asList(p.getAcceptTypes()));
                Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType(tipos.contains("image") ? "image/*" : tipos.contains("video") ? "video/*" : "*/*");
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                try { startActivityForResult(i, ESCOLHER); }
                catch (Exception e) { escolha = null; c.onReceiveValue(null); aviso("Não há um aplicativo de arquivos neste aparelho."); }
                return true;
            }
            @Override public void onShowCustomView(View v, CustomViewCallback c) {
                if (video != null) { c.onCustomViewHidden(); return; }
                video = v;
                fimVideo = c;
                raiz.addView(v, new FrameLayout.LayoutParams(-1, -1));
                telas();
            }
            @Override public void onHideCustomView() {
                if (video == null) return;
                raiz.removeView(video);
                video = null;
                fimVideo.onCustomViewHidden();
                telas();
            }
        });
        if (b == null) guarda(getIntent());
        if (b == null || web.restoreState(b) == null) web.loadUrl("https://" + HOST + "/index.html" + (televisao() ? "?estudo=tv" : ""));
    }

    private WebResourceResponse deDentro(Uri u) {
        String c = u.getPath() == null || u.getPath().length() < 2 ? "index.html" : u.getPath().substring(1);
        String t = c.endsWith(".html") ? "text/html" : c.endsWith(".js") ? "text/javascript" : c.endsWith(".png") ? "image/png"
            : c.endsWith(".woff2") ? "font/woff2" : c.endsWith(".webmanifest") ? "application/manifest+json" : "application/octet-stream";
        try { return new WebResourceResponse(t, "utf-8", getAssets().open(c)); }
        catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0])); }
    }

    /** Deixa o Wi-Fi receber as respostas da busca de TVs. */
    private synchronized void ouvirRede() {
        if (trava == null) try {
            trava = ((WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE)).createMulticastLock("adoracao");
            trava.acquire();
        } catch (Exception e) { /* aparelho sem Wi-Fi */ }
    }

    private boolean televisao() { return getPackageManager().hasSystemFeature(PackageManager.FEATURE_LEANBACK) || getPackageManager().hasSystemFeature("android.hardware.type.television"); }

    /** Respostas que voltam da aba do navegador. A página pede confirmação antes de guardar. */
    private void guarda(Intent i) {
        Uri u = i == null ? null : i.getData();
        if (u != null && "adoracaofamilia".equals(u.getScheme()) && (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) == 0) recebido = u.toString();
    }
    @Override protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        guarda(i);
        web.evaluateJavascript("window.receberDoNavegador && receberDoNavegador()", null);
    }

    private void telas() { getWindow().getDecorView().setSystemUiVisibility(cheia || video != null ? CHEIA : barras); }
    private void aviso(String m) { Toast.makeText(this, m, Toast.LENGTH_LONG).show(); }

    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) telas(); }
    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { if (busca != null) busca.para(); rede.encerrar(); if (trava != null && trava.isHeld()) trava.release(); raiz.removeAllViews(); web.destroy(); super.onDestroy(); }

    @Override public void onBackPressed() {
        if (video != null) fimVideo.onCustomViewHidden();
        else if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override protected void onActivityResult(int pedido, int r, Intent d) {
        if (pedido == ESCOLHER && escolha != null) {
            Uri[] l = null;
            if (r == RESULT_OK && d != null) {
                ClipData c = d.getClipData();
                if (c != null) { l = new Uri[c.getItemCount()]; for (int i = 0; i < l.length; i++) l[i] = c.getItemAt(i).getUri(); }
                else if (d.getData() != null) l = new Uri[] {d.getData()};
            }
            escolha.onReceiveValue(l);
            escolha = null;
        } else if (pedido == SALVAR && r == RESULT_OK && d != null && d.getData() != null && pronto != null) {
            try (InputStream de = new FileInputStream(pronto); OutputStream para = getContentResolver().openOutputStream(d.getData())) {
                byte[] m = new byte[65536];
                for (int n; (n = de.read(m)) > 0;) para.write(m, 0, n);
                aviso("Cópia salva");
            } catch (Exception e) { aviso("Não foi possível salvar a cópia."); }
        }
    }

    /** O que a página pode pedir ao aparelho. */
    private class Ponte {
        private OutputStream saida;
        private File arq;

        @JavascriptInterface public synchronized void comeca(String nome) {
            try {
                File p = new File(getCacheDir(), "envio");
                p.mkdirs();
                File[] velhos = p.listFiles();
                if (velhos != null) for (File f : velhos) f.delete();
                arq = new File(p, nome.replaceAll("[^A-Za-z0-9._-]", "-"));
                saida = new FileOutputStream(arq);
            } catch (IOException e) { saida = null; }
        }
        @JavascriptInterface public synchronized void parte(String t) {
            try { if (saida != null) saida.write(t.getBytes("UTF-8")); } catch (IOException e) { saida = null; }
        }
        @JavascriptInterface public synchronized boolean termina(final boolean enviar) {
            if (saida == null) return false;
            try { saida.close(); } catch (IOException e) { return false; } finally { saida = null; }
            final File f = arq;
            runOnUiThread(new Runnable() { @Override public void run() {
                pronto = f;
                try {
                    if (enviar) {
                        Uri u = Uri.parse("content://br.adoracaoemfamilia.envio/" + Uri.encode(f.getName()));
                        Intent i = new Intent(Intent.ACTION_SEND).setType("application/json").putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        i.setClipData(ClipData.newRawUri(f.getName(), u));
                        startActivity(Intent.createChooser(i, "Enviar projeto"));
                    } else startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json").putExtra(Intent.EXTRA_TITLE, f.getName()), SALVAR);
                } catch (Exception e) { aviso("Este aparelho não tem um aplicativo para isso."); }
            } });
            return true;
        }
        @JavascriptInterface public void telaCheia(final boolean s) { runOnUiThread(new Runnable() { @Override public void run() { cheia = s; telas(); } }); }
        @JavascriptInterface public void telaLigada(final boolean s) {
            runOnUiThread(new Runnable() { @Override public void run() {
                if (s) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            } });
        }
        // TV pela rede de casa: ver Rede.java
        @JavascriptInterface public boolean ehTv() { return televisao(); }
        @JavascriptInterface public String tvEspera() {
            ouvirRede();
            String nome = Build.MODEL == null ? "TV" : Build.MODEL;
            rede.esperar(nome);
            return nome + "\n" + Rede.endereco();
        }
        @JavascriptInterface public String tvProxima() { String l = rede.proxima(); return l == null ? "" : l; }
        @JavascriptInterface public void tvBusca() {
            ouvirRede();
            rede.buscar();
            runOnUiThread(new Runnable() { @Override public void run() {
                if (busca != null) busca.para();
                busca = new BuscaCast((NsdManager) getSystemService(Context.NSD_SERVICE), rede);
                busca.comeca();
            } });
        }
        @JavascriptInterface public String tvLista() { return rede.lista(); }
        @JavascriptInterface public void tvConecta(String ip) { rede.conectar(ip); }
        @JavascriptInterface public void tvManda(String l) { rede.mandar(l); }
        @JavascriptInterface public void tvFecha() { rede.desligar(); }
        @JavascriptInterface public String recebido() { String r = recebido; recebido = null; return r == null ? "" : r; }
        /** Abre o estudo em uma aba do navegador: de preferência no Chrome. */
        @JavascriptInterface public boolean abrirEstudo(String endereco) {
            if (!endereco.startsWith(SITE)) return false;
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(endereco)).addCategory(Intent.CATEGORY_BROWSABLE);
            try { startActivity(new Intent(i).setPackage("com.android.chrome")); return true; } catch (Exception e) { /* sem Chrome */ }
            try { startActivity(i); return true; } catch (Exception e) { return false; }
        }
        /** Abre a tela do Android que conecta à TV. */
        @JavascriptInterface public void transmitir() {
            runOnUiThread(new Runnable() { @Override public void run() { Transmitir.abrir(Principal.this); } });
        }
    }
}
