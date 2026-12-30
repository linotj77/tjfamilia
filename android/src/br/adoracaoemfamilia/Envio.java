package br.adoracaoemfamilia;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;

/** Entrega a outro aplicativo (WhatsApp, e-mail) só o arquivo que a pessoa escolheu enviar. */
public class Envio extends ContentProvider {
    private File arquivo(Uri u) { return new File(new File(getContext().getCacheDir(), "envio"), new File(u.getLastPathSegment()).getName()); }
    @Override public boolean onCreate() { return true; }
    @Override public String getType(Uri u) { return "application/json"; }
    @Override public ParcelFileDescriptor openFile(Uri u, String modo) throws FileNotFoundException {
        return ParcelFileDescriptor.open(arquivo(u), ParcelFileDescriptor.MODE_READ_ONLY);
    }
    @Override public Cursor query(Uri u, String[] col, String s, String[] a, String o) {
        String[] c = col != null ? col : new String[] {OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
        Object[] v = new Object[c.length];
        File f = arquivo(u);
        for (int i = 0; i < c.length; i++) v[i] = OpenableColumns.DISPLAY_NAME.equals(c[i]) ? f.getName() : OpenableColumns.SIZE.equals(c[i]) ? (Object) f.length() : null;
        MatrixCursor m = new MatrixCursor(c, 1);
        m.addRow(v);
        return m;
    }
    @Override public Uri insert(Uri u, ContentValues v) { return null; }
    @Override public int delete(Uri u, String s, String[] a) { return 0; }
    @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
