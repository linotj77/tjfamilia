package br.adoracaoemfamilia;

import android.app.Activity;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.widget.Toast;

/** Abre a lista de TVs do Android. A aba do estudo chama por adoracaofamilia://transmitir. */
public class Transmitir extends Activity {
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        abrir(this);
        finish();
    }

    static void abrir(Activity a) {
        String[] op = {"com.samsung.wfd.LAUNCH_WFD_PICKER_DLG", "android.settings.CAST_SETTINGS", "android.settings.WIFI_DISPLAY_SETTINGS"};
        for (int i = "samsung".equalsIgnoreCase(Build.MANUFACTURER) ? 0 : 1; i < op.length; i++)
            try { a.startActivity(new Intent(op[i])); return; } catch (Exception e) { /* tenta a próxima */ }
        Toast.makeText(a, "Abra a barra de atalhos do celular e toque em Transmitir ou Smart View.", Toast.LENGTH_LONG).show();
    }
}
