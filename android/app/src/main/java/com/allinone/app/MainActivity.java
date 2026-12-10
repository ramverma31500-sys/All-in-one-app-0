package com.allinone.app;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.BridgeActivity;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {
    private static final int REQ_ALL_PERMISSIONS = 4001;
    private static final int MUSIC_NOTIFICATION_ID = 7001;
    private static final String MUSIC_CHANNEL_ID = "aio_music_playback";
    private static final String ALERT_CHANNEL_ID = "aio_alerts";

    private static final String ACTION_MEDIA_PREV = "com.allinone.app.MEDIA_PREV";
    private static final String ACTION_MEDIA_TOGGLE = "com.allinone.app.MEDIA_TOGGLE";
    private static final String ACTION_MEDIA_NEXT = "com.allinone.app.MEDIA_NEXT";
    private static final String ACTION_MEDIA_STOP = "com.allinone.app.MEDIA_STOP";

    private MediaSession mediaSession;
    private NotificationManager notificationManager;
    private boolean mediaReceiverRegistered = false;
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
        super.onCreate(savedInstanceState);
        notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        createNotificationChannels();
        initMediaSession();
        registerMediaReceiver();

        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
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
                    if (url != null && (url.startsWith("http://") || url.startsWith("https://"))) {
                        try {
                            Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                            startActivity(intent);
                        } catch (Exception ignored) {
                            // Ignore if no browser/downloader activity available
                        }
                    }
                }
            });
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
        if (notificationManager == null || Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;

        NotificationChannel musicChannel = new NotificationChannel(
            MUSIC_CHANNEL_ID,
            "Music Player Controls",
            NotificationManager.IMPORTANCE_LOW
        );
        musicChannel.setDescription("Shows active song title, app icon, and play/pause controls.");
        musicChannel.setShowBadge(false);
        musicChannel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        notificationManager.createNotificationChannel(musicChannel);

        NotificationChannel alertChannel = new NotificationChannel(
            ALERT_CHANNEL_ID,
            "Alarms & App Alerts",
            NotificationManager.IMPORTANCE_HIGH
        );
        alertChannel.setDescription("Alarm clock, countdown timers, and app reminders.");
        alertChannel.enableVibration(true);
        notificationManager.createNotificationChannel(alertChannel);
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

    private boolean hasNotificationPermission() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return true;
        return ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
            == PackageManager.PERMISSION_GRANTED;
    }

    private boolean hasCameraPermission() {
        return ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA)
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
            boolean media = hasMediaPermission();
            obj.put("isNative", true);
            obj.put("notifications", notif);
            obj.put("camera", camera);
            obj.put("media", media);
            obj.put("allGranted", notif && camera && media);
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

    private void showOrUpdateMusicNotification(
        String title,
        String artist,
        String album,
        boolean isPlaying
    ) {
        currentIsPlaying = isPlaying;
        if (notificationManager == null || !hasNotificationPermission()) return;

        try {
            Bitmap appIcon = BitmapFactory.decodeResource(getResources(), R.mipmap.ic_launcher);

            if (mediaSession != null) {
                MediaMetadata.Builder metaBuilder = new MediaMetadata.Builder()
                    .putString(MediaMetadata.METADATA_KEY_TITLE, title)
                    .putString(MediaMetadata.METADATA_KEY_ARTIST, artist)
                    .putString(MediaMetadata.METADATA_KEY_ALBUM, album);
                if (appIcon != null) {
                    metaBuilder.putBitmap(MediaMetadata.METADATA_KEY_ART, appIcon);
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
                .setSmallIcon(
                    isPlaying
                        ? android.R.drawable.ic_media_play
                        : android.R.drawable.ic_media_pause
                )
                .setContentTitle(title)
                .setContentText(artist)
                .setSubText("ALL IN ONE APP")
                .setContentIntent(contentIntent)
                .setOnlyAlertOnce(true)
                .setOngoing(isPlaying)
                .setVisibility(Notification.VISIBILITY_PUBLIC);

            if (appIcon != null) {
                builder.setLargeIcon(appIcon);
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
                ? new Notification.Builder(this, ALERT_CHANNEL_ID)
                : new Notification.Builder(this);

            Bitmap appIcon = BitmapFactory.decodeResource(getResources(), R.mipmap.ic_launcher);
            builder
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle(title)
                .setContentText(body)
                .setAutoCancel(true)
                .setContentIntent(contentIntent);
            if (appIcon != null) {
                builder.setLargeIcon(appIcon);
            }

            int notifId = tag != null ? Math.abs(tag.hashCode()) + 8000 : 8001;
            notificationManager.notify(notifId, builder.build());
        } catch (Exception ignored) {
            // Ignore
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
                        && !hasNotificationPermission()
                ) {
                    needed.add(Manifest.permission.POST_NOTIFICATIONS);
                }
                if (!hasCameraPermission()) {
                    needed.add(Manifest.permission.CAMERA);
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
                } else if (
                    ContextCompat.checkSelfPermission(
                        MainActivity.this,
                        Manifest.permission.READ_EXTERNAL_STORAGE
                    ) != PackageManager.PERMISSION_GRANTED
                ) {
                    needed.add(Manifest.permission.READ_EXTERNAL_STORAGE);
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
        public void updateMusicNotification(
            final String title,
            final String artist,
            final String album,
            final boolean isPlaying
        ) {
            runOnUiThread(() -> showOrUpdateMusicNotification(
                title != null && !title.isEmpty() ? title : "ALL IN ONE APP",
                artist != null && !artist.isEmpty() ? artist : "Offline Music",
                album != null && !album.isEmpty() ? album : "ALL IN ONE APP",
                isPlaying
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
    }
}
