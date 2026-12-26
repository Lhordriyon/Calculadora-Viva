package io.github.lhordriyon.trajetoria;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/**
 * O save sai do app como arquivo, na pasta que quem joga escolher (a tela "salvar" do Android; não pede permissão).
 * A área de transferência não serve: ela aguenta cerca de 1 MB, e o save de uma dinastia longa passa disso.
 */
@CapacitorPlugin(name = "Arquivo")
public class ArquivoPlugin extends Plugin {

    private File espera() {
        return new File(getContext().getCacheDir(), "save-para-guardar.txt");
    }

    @PluginMethod
    public void guardar(PluginCall call) {
        String texto = call.getString("texto");
        if (texto == null) {
            call.reject("sem texto");
            return;
        }
        try (OutputStream saida = new FileOutputStream(espera())) {
            saida.write(texto.getBytes(StandardCharsets.UTF_8));
        } catch (Exception e) {
            call.reject("não deu para preparar o arquivo", e);
            return;
        }
        // O Android guarda o pedido enquanto a outra tela está aberta, com o mesmo limite de 1 MB: o texto fica no arquivo.
        call.getData().remove("texto");
        Intent pedido = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        pedido.addCategory(Intent.CATEGORY_OPENABLE);
        pedido.setType("text/plain");
        pedido.putExtra(Intent.EXTRA_TITLE, call.getString("nome", "trajetoria-save.txt"));
        try {
            startActivityForResult(call, pedido, "guardou");
        } catch (Exception e) {
            call.reject("o aparelho não tem onde salvar", e);
        }
    }

    @ActivityCallback
    private void guardou(PluginCall call, ActivityResult resultado) {
        if (call == null) return;
        Uri destino = resultado.getData() == null ? null : resultado.getData().getData();
        JSObject resposta = new JSObject();
        if (resultado.getResultCode() != Activity.RESULT_OK || destino == null) {
            espera().delete();
            resposta.put("guardado", false);
            call.resolve(resposta);
            return;
        }
        try (InputStream entrada = new FileInputStream(espera()); OutputStream saida = getContext().getContentResolver().openOutputStream(destino, "wt")) {
            if (saida == null) throw new IllegalStateException("destino fechado");
            byte[] parte = new byte[64 * 1024];
            for (int n; (n = entrada.read(parte)) > 0; ) saida.write(parte, 0, n);
            saida.flush();
            resposta.put("guardado", true);
        } catch (Exception e) {
            call.reject("não deu para gravar o arquivo", e);
            return;
        } finally {
            espera().delete();
        }
        call.resolve(resposta);
    }
}
