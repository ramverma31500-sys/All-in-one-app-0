package com.allinone.app;

import android.app.Activity;
import com.getcapacitor.Plugin;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "AndroidNative")
public class AndroidNativePlugin extends Plugin {
    @Override
    public void load() {
        Activity activity = getActivity();
        if (activity instanceof MainActivity && getBridge() != null && getBridge().getWebView() != null) {
            ((MainActivity) activity).attachWebViewBridge(getBridge().getWebView());
        }
    }
}
