package com.allinone.app;

import android.Manifest;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.media.MediaMetadata;
import android.media.MediaScannerConnection;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.view.View;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.URLUtil;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {
    private static final int REQ_ALL_PERMISSIONS = 4001;
    private static final int MUSIC_NOTIFICATION_ID = 7001;
    private static final String MUSIC_CHANNEL_ID = "aio_music_playback_v2";

    private static final String ACTION_MEDIA_PREV = "com.allinone.app.MEDIA_PREV";
    private static final String ACTION_MEDIA_TOGGLE = "com.allinone.app.MEDIA_TOGGLE";
    private static final String ACTION_MEDIA_NEXT = "com.allinone.app.MEDIA_NEXT";
    private static final String ACTION_MEDIA_STOP = "com.allinone.app.MEDIA_STOP";

    private MediaSession mediaSession;
    private NotificationManager notificationManager;
    private boolean mediaReceiverRegistered = false;
    private boolean bridgeAttached = false;
    private boolean currentIsPlaying = false;

    private final BroadcastReceiver mediaControlReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            if (intent == null || intent.getAction() == null) return;
            String action = intent.getAction();
            if (ACTION_MEDIA_PREV.equals(action)) {
                dispatchMediaActionToJs("previoustrack");
            } else if (ACTION_MEDIA_TOGGLE.equals(action)) {
                dispatchMediaActionToJs(currentIsPlaying ? "pause" : "play");
            } else if (ACTION_MEDIA_NEXT.equals(action)) {
                dispatchMediaActionToJs("nexttrack");
            } else if (ACTION_MEDIA_STOP.equals(action)) {
                dispatchMediaActionToJs("stop");
                clearNativeMusicNotification();
            }
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        createNotificationChannels();
        initMediaSession();
        registerMediaReceiver();

        // Register plugin BEFORE super.onCreate so AndroidNative attaches BEFORE WebView loads index.html
        registerPlugin(AndroidNativePlugin.class);
        super.onCreate(savedInstanceState);

        if (this.bridge != null && this.bridge.getWebView() != null) {
            attachWebViewBridge(this.bridge.getWebView());
        }
    }

    public void attachWebViewBridge(WebView webView) {
        if (webView == null || bridgeAttached) return;
        bridgeAttached = true;

        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        WebSettings webSettings = webView.getSettings();
        webSettings.setMediaPlaybackRequiresUserGesture(false);
        webSettings.setDomStorageEnabled(true);
        webSettings.setDatabaseEnabled(true);
        webSettings.setCacheMode(WebSettings.LOAD_DEFAULT);
        webSettings.setUseWideViewPort(true);
        webSettings.setLoadWithOverviewMode(true);
        webSettings.setBuiltInZoomControls(false);
        webSettings.setDisplayZoomControls(false);

        webView.addJavascriptInterface(new AndroidNativeBridge(), "AndroidNative");
        webView.setDownloadListener(new DownloadListener() {
            @Override
            public void onDownloadStart(
                String url,
                String userAgent,
                String contentDisposition,
                String mimetype,
                long contentLength
            ) {
                if (url == null) return;
                if (url.startsWith("http://") || url.startsWith("https://")) {
                    try {
                        Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                        startActivity(intent);
                    } catch (Exception ignored) {
                        // Ignore if no browser/downloader activity available
                    }
                    return;
                }
                if (url.startsWith("blob:") || url.startsWith("data:")) {
                    String guessedName = URLUtil.guessFileName(url, contentDisposition, mimetype);
                    if (guessedName == null || guessedName.isEmpty()) {
                        guessedName = "all_in_one_file";
                    }
                    String safeMime = mimetype != null && !mimetype.isEmpty()
                        ? mimetype
                        : "application/octet-stream";
                    String js = "(function(){try{fetch("
                        + JSONObject.quote(url)
                        + ").then(function(r){return r.blob();}).then(function(b){var fr=new FileReader();fr.onloadend=function(){if(window.AndroidNative&&typeof fr.result==='string'){window.AndroidNative.saveBase64File("
                        + JSONObject.quote(guessedName)
                        + ","
                        + JSONObject.quote(safeMime)
                        + ",fr.result);}};fr.readAsDataURL(b);});}catch(e){}})();";
                    webView.evaluateJavascript(js, null);
                }
            }
        });
    }

    @Override
    public void onResume() {
        super.onResume();
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().onResume();
            this.bridge.getWebView().resumeTimers();
        }
        // Automatically clear paused song notification when the user opens/maximizes the app
        if (!currentIsPlaying && notificationManager != null) {
            notificationManager.cancel(MUSIC_NOTIFICATION_ID);
        }
    }

    @Override
    public void onPause() {
        super.onPause();
        // Keep music playing smoothly in background without WebView auto-pausing
        if (currentIsPlaying && this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().onResume();
            this.bridge.getWebView().resumeTimers();
        }
    }

    @Override
    public void onDestroy() {
        if (mediaReceiverRegistered) {
            try {
                unregisterReceiver(mediaControlReceiver);
            } catch (Exception ignored) {
                // Ignore
            }
            mediaReceiverRegistered = false;
        }
        if (mediaSession != null) {
            try {
                mediaSession.setActive(false);
                mediaSession.release();
            } catch (Exception ignored) {
                // Ignore
            }
            mediaSession = null;
        }
        super.onDestroy();
    }

    private void createNotificationChannels() {
        if (notificationManager == null) return;
        AlarmReceiver.ensureAlertChannel(this, notificationManager);

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;

        NotificationChannel musicChannel = new NotificationChannel(
            MUSIC_CHANNEL_ID,
            "Music Player Controls",
            NotificationManager.IMPORTANCE_DEFAULT
        );
        musicChannel.setDescription("Shows active song title, app icon, and play/pause controls.");
        musicChannel.setSound(null, null);
        musicChannel.enableVibration(false);
        musicChannel.setShowBadge(false);
        musicChannel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        notificationManager.createNotificationChannel(musicChannel);
    }

    private void initMediaSession() {
        try {
            mediaSession = new MediaSession(this, "AllInOneMusicSession");
            mediaSession.setCallback(new MediaSession.Callback() {
                @Override
                public void onPlay() {
                    dispatchMediaActionToJs("play");
                }

                @Override
                public void onPause() {
                    dispatchMediaActionToJs("pause");
                }

                @Override
                public void onSkipToNext() {
                    dispatchMediaActionToJs("nexttrack");
                }

                @Override
                public void onSkipToPrevious() {
                    dispatchMediaActionToJs("previoustrack");
                }

                @Override
                public void onStop() {
                    dispatchMediaActionToJs("stop");
                    clearNativeMusicNotification();
                }
            });
        } catch (Exception ignored) {
            mediaSession = null;
        }
    }

    private void registerMediaReceiver() {
        if (mediaReceiverRegistered) return;
        IntentFilter filter = new IntentFilter();
        filter.addAction(ACTION_MEDIA_PREV);
        filter.addAction(ACTION_MEDIA_TOGGLE);
        filter.addAction(ACTION_MEDIA_NEXT);
        filter.addAction(ACTION_MEDIA_STOP);
        ContextCompat.registerReceiver(
            this,
            mediaControlReceiver,
            filter,
            ContextCompat.RECEIVER_NOT_EXPORTED
        );
        mediaReceiverRegistered = true;
    }

    private void dispatchMediaActionToJs(final String actionName) {
        runOnUiThread(() -> {
            if (this.bridge == null || this.bridge.getWebView() == null) return;
            String js = "window.dispatchEvent(new CustomEvent('aio-native-media-action',{detail:{action:"
                + JSONObject.quote(actionName)
                + "}}));";
            this.bridge.getWebView().evaluateJavascript(js, null);
        });
    }

    private boolean areNotificationsEnabledInOs() {
        if (notificationManager == null) return true;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            return notificationManager.areNotificationsEnabled();
        }
        return true;
    }

    private boolean hasNotificationPermission() {
        if (!areNotificationsEnabledInOs()) return false;
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return true;
        return ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
            == PackageManager.PERMISSION_GRANTED;
    }

    private boolean hasCameraPermission() {
        return ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA)
            == PackageManager.PERMISSION_GRANTED;
    }

    private boolean hasMicrophonePermission() {
        return ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO)
            == PackageManager.PERMISSION_GRANTED;
    }

    private boolean hasMediaPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            return ContextCompat.checkSelfPermission(this, Manifest.permission.READ_MEDIA_AUDIO)
                == PackageManager.PERMISSION_GRANTED
                && ContextCompat.checkSelfPermission(this, Manifest.permission.READ_MEDIA_IMAGES)
                == PackageManager.PERMISSION_GRANTED;
        }
        return ContextCompat.checkSelfPermission(this, Manifest.permission.READ_EXTERNAL_STORAGE)
            == PackageManager.PERMISSION_GRANTED;
    }

    private JSONObject buildPermissionStatusJson() {
        JSONObject obj = new JSONObject();
        try {
            boolean notif = hasNotificationPermission();
            boolean camera = hasCameraPermission();
            boolean microphone = hasMicrophonePermission();
            boolean media = hasMediaPermission();
            obj.put("isNative", true);
            obj.put("notifications", notif);
            obj.put("notificationsEnabledInOs", areNotificationsEnabledInOs());
            obj.put("camera", camera);
            obj.put("microphone", microphone);
            obj.put("media", media);
            obj.put("allGranted", notif && camera && microphone && media);
            obj.put("sdkInt", Build.VERSION.SDK_INT);
        } catch (Exception ignored) {
            // Ignore JSON build error
        }
        return obj;
    }

    private void dispatchPermissionsResultToJs() {
        final String payload = buildPermissionStatusJson().toString();
        runOnUiThread(() -> {
            if (this.bridge == null || this.bridge.getWebView() == null) return;
            String js = "window.dispatchEvent(new CustomEvent('aio-native-permissions-result',{detail:"
                + payload
                + "}));";
            this.bridge.getWebView().evaluateJavascript(js, null);
        });
    }

    @Override
    public void onRequestPermissionsResult(
        int requestCode,
        String[] permissions,
        int[] grantResults
    ) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_ALL_PERMISSIONS) {
            dispatchPermissionsResultToJs();
        }
    }

    private PendingIntent makeActionPendingIntent(String action, int requestCode) {
        Intent intent = new Intent(action);
        intent.setPackage(getPackageName());
        return PendingIntent.getBroadcast(
            this,
            requestCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
    }

    private Bitmap decodeNotificationArtwork(String coverDataUrl) {
        if (coverDataUrl != null && coverDataUrl.startsWith("data:image")) {
            try {
                int commaIdx = coverDataUrl.indexOf(',');
                if (commaIdx != -1) {
                    String b64 = coverDataUrl.substring(commaIdx + 1);
                    byte[] bytes = Base64.decode(b64, Base64.DEFAULT);
                    Bitmap raw = BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
                    if (raw != null) {
                        return AlarmReceiver.roundBitmapCorners(raw, 256, 44f);
                    }
                }
            } catch (Exception ignored) {
                // Fall back to app icon below
            }
        }
        return AlarmReceiver.loadAppLargeIcon(this);
    }

    private void showOrUpdateMusicNotification(
        String title,
        String artist,
        String album,
        boolean isPlaying,
        String coverDataUrl
    ) {
        currentIsPlaying = isPlaying;
        if (notificationManager == null || !hasNotificationPermission()) return;

        try {
            String cleanTitle = (title != null && !title.trim().isEmpty())
                ? title.trim()
                : "ALL IN ONE APP";
            String cleanArtist = (artist != null && !artist.trim().isEmpty())
                ? artist.trim()
                : "Offline Music";
            String cleanAlbum = (album != null && !album.trim().isEmpty())
                ? album.trim()
                : "ALL IN ONE APP";
            String signatureText = "made by \u2764\ufe0f DIPANSHU";
            String albumWithCredit = cleanAlbum.contains("DIPANSHU")
                ? cleanAlbum
                : (cleanAlbum.equalsIgnoreCase("ALL IN ONE APP")
                    ? signatureText
                    : cleanAlbum + " \u00b7 " + signatureText);

            Bitmap artBitmap = decodeNotificationArtwork(coverDataUrl);

            if (mediaSession != null) {
                MediaMetadata.Builder metaBuilder = new MediaMetadata.Builder()
                    .putString(MediaMetadata.METADATA_KEY_TITLE, cleanTitle)
                    .putString(MediaMetadata.METADATA_KEY_ARTIST, cleanArtist)
                    .putString(MediaMetadata.METADATA_KEY_ALBUM, albumWithCredit)
                    .putString(MediaMetadata.METADATA_KEY_DISPLAY_TITLE, cleanTitle)
                    .putString(MediaMetadata.METADATA_KEY_DISPLAY_SUBTITLE, cleanArtist)
                    .putString(
                        MediaMetadata.METADATA_KEY_DISPLAY_DESCRIPTION,
                        "ALL IN ONE APP \u00b7 " + signatureText
                    );
                if (artBitmap != null) {
                    metaBuilder.putBitmap(MediaMetadata.METADATA_KEY_ART, artBitmap);
                    metaBuilder.putBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART, artBitmap);
                }
                mediaSession.setMetadata(metaBuilder.build());

                PlaybackState state = new PlaybackState.Builder()
                    .setActions(
                        PlaybackState.ACTION_PLAY
                            | PlaybackState.ACTION_PAUSE
                            | PlaybackState.ACTION_PLAY_PAUSE
                            | PlaybackState.ACTION_SKIP_TO_PREVIOUS
                            | PlaybackState.ACTION_SKIP_TO_NEXT
                            | PlaybackState.ACTION_STOP
                    )
                    .setState(
                        isPlaying ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED,
                        PlaybackState.PLAYBACK_POSITION_UNKNOWN,
                        isPlaying ? 1.0f : 0.0f
                    )
                    .build();
                mediaSession.setPlaybackState(state);
                mediaSession.setActive(true);
            }

            Intent launchIntent = new Intent(this, MainActivity.class);
            launchIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent contentIntent = PendingIntent.getActivity(
                this,
                100,
                launchIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            );

            Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(this, MUSIC_CHANNEL_ID)
                : new Notification.Builder(this);

            builder
                .setSmallIcon(R.drawable.ic_stat_app)
                .setContentTitle(cleanTitle)
                .setContentText(cleanArtist)
                .setSubText(signatureText)
                .setContentIntent(contentIntent)
                .setOnlyAlertOnce(true)
                .setOngoing(isPlaying)
                .setShowWhen(false)
                .setVisibility(Notification.VISIBILITY_PUBLIC);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                builder.setColor(0xFF141812);
                builder.setColorized(true);
            } else {
                builder.setColor(0xFF9CE23F);
                builder.setPriority(Notification.PRIORITY_DEFAULT);
            }

            if (artBitmap != null) {
                builder.setLargeIcon(artBitmap);
            }

            builder.addAction(
                new Notification.Action.Builder(
                    android.R.drawable.ic_media_previous,
                    "Previous",
                    makeActionPendingIntent(ACTION_MEDIA_PREV, 101)
                ).build()
            );
            builder.addAction(
                new Notification.Action.Builder(
                    isPlaying
                        ? android.R.drawable.ic_media_pause
                        : android.R.drawable.ic_media_play,
                    isPlaying ? "Pause" : "Play",
                    makeActionPendingIntent(ACTION_MEDIA_TOGGLE, 102)
                ).build()
            );
            builder.addAction(
                new Notification.Action.Builder(
                    android.R.drawable.ic_media_next,
                    "Next",
                    makeActionPendingIntent(ACTION_MEDIA_NEXT, 103)
                ).build()
            );
            builder.addAction(
                new Notification.Action.Builder(
                    android.R.drawable.ic_menu_close_clear_cancel,
                    "Stop",
                    makeActionPendingIntent(ACTION_MEDIA_STOP, 104)
                ).build()
            );

            if (mediaSession != null) {
                builder.setStyle(
                    new Notification.MediaStyle()
                        .setMediaSession(mediaSession.getSessionToken())
                        .setShowActionsInCompactView(0, 1, 2)
                );
            }

            notificationManager.notify(MUSIC_NOTIFICATION_ID, builder.build());
        } catch (Exception ignored) {
            // Ignore transient notification errors
        }
    }

    private void clearNativeMusicNotification() {
        currentIsPlaying = false;
        if (notificationManager != null) {
            notificationManager.cancel(MUSIC_NOTIFICATION_ID);
        }
        if (mediaSession != null) {
            try {
                mediaSession.setActive(false);
            } catch (Exception ignored) {
                // Ignore
            }
        }
    }

    private void showNativeAlertNotification(String title, String body, String tag) {
        if (notificationManager == null || !hasNotificationPermission()) return;
        AlarmReceiver.ensureAlertChannel(this, notificationManager);
        try {
            Intent launchIntent = new Intent(this, MainActivity.class);
            launchIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent contentIntent = PendingIntent.getActivity(
                this,
                200,
                launchIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            );

            Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(this, AlarmReceiver.ALERT_CHANNEL_ID)
                : new Notification.Builder(this);

            Bitmap appIcon = AlarmReceiver.loadAppLargeIcon(this);
            builder
                .setSmallIcon(R.drawable.ic_stat_app)
                .setContentTitle(title)
                .setContentText(body)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setAutoCancel(true)
                .setContentIntent(contentIntent);

            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
                builder.setPriority(Notification.PRIORITY_HIGH);
            }
            if (appIcon != null) {
                builder.setLargeIcon(appIcon);
            }

            int notifId = tag != null ? Math.abs(tag.hashCode()) % 10000 + 8000 : 8001;
            notificationManager.notify(notifId, builder.build());
        } catch (Exception ignored) {
            // Ignore
        }
    }

    private void scheduleNativeAlarmInternal(
        String alarmId,
        long triggerAtMs,
        String title,
        String body
    ) {
        if (alarmId == null || alarmId.isEmpty() || triggerAtMs <= System.currentTimeMillis()) {
            return;
        }
        AlarmManager am = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        Intent intent = new Intent(this, AlarmReceiver.class);
        intent.putExtra(AlarmReceiver.EXTRA_ALARM_ID, alarmId);
        intent.putExtra(AlarmReceiver.EXTRA_ALARM_TITLE, title);
        intent.putExtra(AlarmReceiver.EXTRA_ALARM_BODY, body);

        int reqCode = Math.abs(alarmId.hashCode()) % 50000 + 10000;
        PendingIntent pi = PendingIntent.getBroadcast(
            this,
            reqCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        try {
            boolean canExact = Build.VERSION.SDK_INT < Build.VERSION_CODES.S || am.canScheduleExactAlarms();
            if (canExact) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            } else {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            }
        } catch (SecurityException se) {
            try {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            } catch (Exception ignored) {
                // Ignore
            }
        } catch (Exception ignored) {
            // Ignore
        }
    }

    private void cancelNativeAlarmInternal(String alarmId) {
        if (alarmId == null || alarmId.isEmpty()) return;
        AlarmManager am = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        Intent intent = new Intent(this, AlarmReceiver.class);
        int reqCode = Math.abs(alarmId.hashCode()) % 50000 + 10000;
        PendingIntent pi = PendingIntent.getBroadcast(
            this,
            reqCode,
            intent,
            PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE
        );
        if (pi != null) {
            am.cancel(pi);
            pi.cancel();
        }
    }

    private boolean saveBase64FileToDownloads(
        String filename,
        String mimeType,
        String base64OrDataUrl
    ) {
        if (base64OrDataUrl == null || base64OrDataUrl.isEmpty()) return false;
        try {
            String cleanBase64 = base64OrDataUrl;
            int commaIdx = cleanBase64.indexOf(',');
            if (cleanBase64.startsWith("data:") && commaIdx != -1) {
                cleanBase64 = cleanBase64.substring(commaIdx + 1);
            }
            byte[] bytes = Base64.decode(cleanBase64, Base64.DEFAULT);
            String safeName = (filename == null || filename.trim().isEmpty())
                ? "all_in_one_" + System.currentTimeMillis()
                : filename.replaceAll("[^a-zA-Z0-9._-]", "_");
            String safeMime = (mimeType == null || mimeType.trim().isEmpty())
                ? "application/octet-stream"
                : mimeType;

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentResolver resolver = getContentResolver();
                ContentValues values = new ContentValues();
                values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                values.put(MediaStore.Downloads.MIME_TYPE, safeMime);
                values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                values.put(MediaStore.Downloads.IS_PENDING, 1);

                Uri uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                if (uri == null) return false;
                try (OutputStream out = resolver.openOutputStream(uri)) {
                    if (out == null) return false;
                    out.write(bytes);
                }
                values.clear();
                values.put(MediaStore.Downloads.IS_PENDING, 0);
                resolver.update(uri, values, null, null);
            } else {
                File dir = Environment.getExternalStoragePublicDirectory(
                    Environment.DIRECTORY_DOWNLOADS
                );
                if (dir != null && !dir.exists()) {
                    dir.mkdirs();
                }
                File outFile = new File(dir, safeName);
                try (FileOutputStream fos = new FileOutputStream(outFile)) {
                    fos.write(bytes);
                }
                MediaScannerConnection.scanFile(
                    this,
                    new String[] { outFile.getAbsolutePath() },
                    new String[] { safeMime },
                    null
                );
            }

            showNativeAlertNotification(
                "File Saved to Downloads",
                safeName + " saved on your device.",
                "aio-file-" + safeName
            );
            return true;
        } catch (Exception ignored) {
            return false;
        }
    }

    private class AndroidNativeBridge {
        @JavascriptInterface
        public String getPermissionsStatus() {
            return buildPermissionStatusJson().toString();
        }

        @JavascriptInterface
        public void requestAllPermissions() {
            runOnUiThread(() -> {
                List<String> needed = new ArrayList<>();
                if (
                    Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
                        && ContextCompat.checkSelfPermission(
                            MainActivity.this,
                            Manifest.permission.POST_NOTIFICATIONS
                        ) != PackageManager.PERMISSION_GRANTED
                ) {
                    needed.add(Manifest.permission.POST_NOTIFICATIONS);
                }
                if (!hasCameraPermission()) {
                    needed.add(Manifest.permission.CAMERA);
                }
                if (!hasMicrophonePermission()) {
                    needed.add(Manifest.permission.RECORD_AUDIO);
                }
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    if (
                        ContextCompat.checkSelfPermission(
                            MainActivity.this,
                            Manifest.permission.READ_MEDIA_AUDIO
                        ) != PackageManager.PERMISSION_GRANTED
                    ) {
                        needed.add(Manifest.permission.READ_MEDIA_AUDIO);
                    }
                    if (
                        ContextCompat.checkSelfPermission(
                            MainActivity.this,
                            Manifest.permission.READ_MEDIA_IMAGES
                        ) != PackageManager.PERMISSION_GRANTED
                    ) {
                        needed.add(Manifest.permission.READ_MEDIA_IMAGES);
                    }
                    if (
                        ContextCompat.checkSelfPermission(
                            MainActivity.this,
                            Manifest.permission.READ_MEDIA_VIDEO
                        ) != PackageManager.PERMISSION_GRANTED
                    ) {
                        needed.add(Manifest.permission.READ_MEDIA_VIDEO);
                    }
                } else {
                    if (
                        ContextCompat.checkSelfPermission(
                            MainActivity.this,
                            Manifest.permission.READ_EXTERNAL_STORAGE
                        ) != PackageManager.PERMISSION_GRANTED
                    ) {
                        needed.add(Manifest.permission.READ_EXTERNAL_STORAGE);
                    }
                    if (
                        Build.VERSION.SDK_INT < Build.VERSION_CODES.Q
                            && ContextCompat.checkSelfPermission(
                                MainActivity.this,
                                Manifest.permission.WRITE_EXTERNAL_STORAGE
                            ) != PackageManager.PERMISSION_GRANTED
                    ) {
                        needed.add(Manifest.permission.WRITE_EXTERNAL_STORAGE);
                    }
                }

                if (needed.isEmpty()) {
                    dispatchPermissionsResultToJs();
                } else {
                    ActivityCompat.requestPermissions(
                        MainActivity.this,
                        needed.toArray(new String[0]),
                        REQ_ALL_PERMISSIONS
                    );
                }
            });
        }

        @JavascriptInterface
        public void requestMicrophonePermission() {
            runOnUiThread(() -> {
                if (hasMicrophonePermission()) {
                    dispatchPermissionsResultToJs();
                } else {
                    ActivityCompat.requestPermissions(
                        MainActivity.this,
                        new String[] { Manifest.permission.RECORD_AUDIO },
                        REQ_ALL_PERMISSIONS
                    );
                }
            });
        }

        @JavascriptInterface
        public void openAppPermissionsSettings() {
            runOnUiThread(() -> {
                try {
                    Intent intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS)
                        .setData(Uri.fromParts("package", getPackageName(), null));
                    startActivity(intent);
                } catch (Exception ignored) {
                    // Ignore
                }
            });
        }

        @JavascriptInterface
        public void openAppNotificationSettings() {
            runOnUiThread(() -> {
                try {
                    Intent intent;
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        intent = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                            .putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName());
                    } else {
                        intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS)
                            .setData(Uri.fromParts("package", getPackageName(), null));
                    }
                    startActivity(intent);
                } catch (Exception ignored) {
                    // Ignore
                }
            });
        }

        @JavascriptInterface
        public void updateMusicNotification(
            final String title,
            final String artist,
            final String album,
            final boolean isPlaying
        ) {
            runOnUiThread(() -> showOrUpdateMusicNotification(
                title,
                artist,
                album,
                isPlaying,
                null
            ));
        }

        @JavascriptInterface
        public void updateMusicNotificationWithArt(
            final String title,
            final String artist,
            final String album,
            final boolean isPlaying,
            final String coverDataUrl
        ) {
            runOnUiThread(() -> showOrUpdateMusicNotification(
                title,
                artist,
                album,
                isPlaying,
                coverDataUrl
            ));
        }

        @JavascriptInterface
        public void clearMusicNotification() {
            runOnUiThread(MainActivity.this::clearNativeMusicNotification);
        }

        @JavascriptInterface
        public void showDeviceNotification(
            final String title,
            final String body,
            final String tag
        ) {
            runOnUiThread(() -> showNativeAlertNotification(
                title != null ? title : "ALL IN ONE APP",
                body != null ? body : "",
                tag != null ? tag : "aio-alert"
            ));
        }

        @JavascriptInterface
        public void scheduleNativeAlarm(
            final String alarmId,
            final long triggerAtMs,
            final String title,
            final String body
        ) {
            runOnUiThread(() -> scheduleNativeAlarmInternal(
                alarmId,
                triggerAtMs,
                title != null ? title : "ALL IN ONE APP Alarm",
                body != null ? body : "Tap to open your alarm."
            ));
        }

        @JavascriptInterface
        public void cancelNativeAlarm(final String alarmId) {
            runOnUiThread(() -> cancelNativeAlarmInternal(alarmId));
        }

        @JavascriptInterface
        public boolean saveBase64File(
            final String filename,
            final String mimeType,
            final String base64OrDataUrl
        ) {
            return saveBase64FileToDownloads(filename, mimeType, base64OrDataUrl);
        }
    }
}
