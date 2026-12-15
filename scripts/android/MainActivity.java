package com.liangjilun.arena;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResult;
import androidx.appcompat.app.AlertDialog;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

public class MainActivity extends BridgeActivity {
    private boolean checkingBack;

    @Override
    protected void onCreate(Bundle state) {
        registerPlugin(ArenaFiles.class);
        super.onCreate(state);
        if (bridge == null) return;
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override public void handleOnBackPressed() {
                if (checkingBack) return;
                checkingBack = true;
                bridge.getWebView().evaluateJavascript(
                    "Boolean(window.PowerScale && window.PowerScale.dismissOverlay && window.PowerScale.dismissOverlay())",
                    handled -> {
                        checkingBack = false;
                        if (isFinishing() || isDestroyed() || "true".equals(handled)) return;
                        new AlertDialog.Builder(MainActivity.this)
                            .setTitle("退出量级论大乱斗？")
                            .setMessage("未保存的卡牌编辑与当前对局会丢失。")
                            .setNegativeButton("继续游戏", null)
                            .setPositiveButton("退出", (dialog, which) -> finish())
                            .show();
                    });
            }
        });
    }

    // 系统文档选择器由用户指定保存位置，不需要外部存储权限。
    @CapacitorPlugin(name = "ArenaFiles")
    public static class ArenaFiles extends Plugin {
        @PluginMethod
        public void saveJson(PluginCall call) {
            if (call.getString("text") == null) {
                call.reject("缺少 JSON 数据");
                return;
            }
            Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                .addCategory(Intent.CATEGORY_OPENABLE)
                .setType("application/json")
                .putExtra(Intent.EXTRA_TITLE, call.getString("name", "arena.json"));
            getActivity().runOnUiThread(() -> {
                try {
                    startActivityForResult(call, intent, "writeDocument");
                } catch (RuntimeException ex) {
                    call.reject("无法打开系统文件选择器", ex);
                }
            });
        }

        @ActivityCallback
        private void writeDocument(PluginCall call, ActivityResult result) {
            if (call == null) return;
            Intent data = result.getData();
            Uri uri = data == null ? null : data.getData();
            JSObject response = new JSObject();
            if (result.getResultCode() != Activity.RESULT_OK || uri == null) {
                response.put("saved", false);
                call.resolve(response);
                return;
            }
            getBridge().execute(() -> {
                try (OutputStream out = getContext().getContentResolver().openOutputStream(uri, "wt")) {
                    if (out == null) throw new IOException("无法写入文档");
                    out.write(call.getString("text").getBytes(StandardCharsets.UTF_8));
                } catch (IOException | RuntimeException ex) {
                    call.reject("无法写入 JSON 文件", ex);
                    return;
                }
                response.put("saved", true);
                call.resolve(response);
            });
        }
    }
}
