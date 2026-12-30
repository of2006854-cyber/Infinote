package com.lienzo.app;

import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;

/* Actualización de la parte nativa: descarga el APK nuevo (publicado en GitHub) y lo instala
   desde la app. Android puede pedir confirmación.
   El APK nuevo va firmado con la MISMA llave, así que se instala encima y conserva los datos. */
@CapacitorPlugin(name = "ActualizadorNativo")
public class ActualizadorNativoPlugin extends Plugin {

    private volatile boolean ocupado = false;

    /* ¿Tiene Lienzo permiso para instalar aplicaciones? */
    @PluginMethod
    public void estado(PluginCall call) {
        JSObject o = new JSObject();
        boolean ok = Build.VERSION.SDK_INT < 26
                || getContext().getPackageManager().canRequestPackageInstalls();
        o.put("puedeInstalar", ok);
        o.put("sinConfirmar", Build.VERSION.SDK_INT >= 31);
        call.resolve(o);
    }

    /* Abre los ajustes de Android donde se activa "Permitir desde esta fuente" */
    @PluginMethod
    public void abrirPermiso(PluginCall call) {
        try {
            Intent i = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + getContext().getPackageName()));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(i);
            call.resolve();
        } catch (Exception e) {
            call.reject("No se pudieron abrir los ajustes");
        }
    }

    @PluginMethod
    public void descargar(final PluginCall call) {
        final String url = call.getString("url");
        final String sha = call.getString("sha256");
        if (url == null || !url.startsWith("https://")) {
            call.reject("Dirección de descarga no válida");
            return;
        }
        if (ocupado) {
            call.reject("Ya se está descargando");
            return;
        }
        ocupado = true;
        new Thread(new Runnable() {
            @Override
            public void run() {
                HttpURLConnection c = null;
                try {
                    File dir = new File(getContext().getCacheDir(), "updates");
                    if (!dir.exists()) dir.mkdirs();
                    File out = new File(dir, "Lienzo.apk");
                    /* si ya se descargó completo antes, se reutiliza */
                    if (out.exists()) {
                        if (sha != null && sha.length() > 0 && sha.trim().equalsIgnoreCase(huella(out))) {
                            call.resolve();
                            return;
                        }
                        out.delete();
                    }

                    c = (HttpURLConnection) new URL(url).openConnection();
                    c.setConnectTimeout(15000);
                    c.setReadTimeout(30000);
                    c.setInstanceFollowRedirects(true);
                    int code = c.getResponseCode();
                    if (code != 200) throw new Exception("Error HTTP " + code);

                    long total = c.getContentLengthLong();
                    MessageDigest md = MessageDigest.getInstance("SHA-256");
                    long hecho = 0;
                    int ultimo = -1;
                    byte[] buf = new byte[65536];
                    try (InputStream in = c.getInputStream();
                         FileOutputStream fos = new FileOutputStream(out)) {
                        int n;
                        while ((n = in.read(buf)) > 0) {
                            fos.write(buf, 0, n);
                            md.update(buf, 0, n);
                            hecho += n;
                            if (total > 0) {
                                int pct = (int) (hecho * 100 / total);
                                if (pct != ultimo) {
                                    ultimo = pct;
                                    JSObject p = new JSObject();
                                    p.put("pct", pct);
                                    notifyListeners("progreso", p);
                                }
                            }
                        }
                    }

                    if (sha != null && sha.length() > 0) {
                        StringBuilder sb = new StringBuilder();
                        for (byte b : md.digest()) sb.append(String.format("%02x", b));
                        if (!sb.toString().equalsIgnoreCase(sha.trim())) {
                            out.delete();
                            throw new Exception("El archivo descargado no coincide (SHA-256)");
                        }
                    }

                    call.resolve();
                } catch (Exception e) {
                    call.reject(e.getMessage() == null ? "No se pudo descargar" : e.getMessage());
                } finally {
                    ocupado = false;
                    if (c != null) c.disconnect();
                }
            }
        }).start();
    }

    private String huella(File f) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        try (InputStream in = new FileInputStream(f)) {
            byte[] buf = new byte[65536];
            int n;
            while ((n = in.read(buf)) > 0) md.update(buf, 0, n);
        }
        StringBuilder sb = new StringBuilder();
        for (byte b : md.digest()) sb.append(String.format("%02x", b));
        return sb.toString();
    }

    /* Instala el APK ya descargado. En Android 12+, cuando la app se actualiza a sí misma,
       puede hacerlo sin pedir confirmación. La app se cierra al instalarse. */
    @PluginMethod
    public void instalar(final PluginCall call) {
        final File apk = new File(new File(getContext().getCacheDir(), "updates"), "Lienzo.apk");
        if (!apk.exists()) {
            call.reject("Todavía no se descargó la actualización");
            return;
        }
        new Thread(() -> {
            PackageInstaller.Session ses = null;
            try {
                PackageInstaller pi = getContext().getPackageManager().getPackageInstaller();
                PackageInstaller.SessionParams p =
                        new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
                p.setAppPackageName(getContext().getPackageName());
                if (Build.VERSION.SDK_INT >= 31) {
                    p.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
                }
                int id = pi.createSession(p);
                ses = pi.openSession(id);
                try (InputStream in = new FileInputStream(apk);
                     OutputStream os = ses.openWrite("base.apk", 0, apk.length())) {
                    byte[] buf = new byte[65536];
                    int n;
                    while ((n = in.read(buf)) > 0) os.write(buf, 0, n);
                    ses.fsync(os);
                }
                Intent i = new Intent(getContext(), InstalacionReceiver.class);
                int flags = PendingIntent.FLAG_UPDATE_CURRENT
                        | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
                ses.commit(PendingIntent.getBroadcast(getContext(), id, i, flags).getIntentSender());
                call.resolve();
            } catch (Exception e) {
                if (ses != null) ses.abandon();
                call.reject(e.getMessage() == null ? "No se pudo instalar" : e.getMessage());
            } finally {
                if (ses != null) ses.close();
            }
        }).start();
    }
}
