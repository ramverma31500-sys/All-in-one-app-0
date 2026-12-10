package com.allinone.app;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import androidx.core.content.ContextCompat;

public class AlarmReceiver extends BroadcastReceiver {
    public static final String EXTRA_ALARM_ID = "alarm_id";
    public static final String EXTRA_ALARM_TITLE = "alarm_title";
    public static final String EXTRA_ALARM_BODY = "alarm_body";
    public static final String ALERT_CHANNEL_ID = "aio_alerts_v2";

    public static void ensureAlertChannel(Context context, NotificationManager nm) {
        if (nm == null || Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        if (nm.getNotificationChannel(ALERT_CHANNEL_ID) != null) return;

        NotificationChannel channel = new NotificationChannel(
            ALERT_CHANNEL_ID,
            "Alarms & Timers",
            NotificationManager.IMPORTANCE_HIGH
        );
        channel.setDescription("Alarm clock, countdown timers, and important device alerts.");
        channel.enableVibration(true);
        channel.setVibrationPattern(new long[] { 0, 350, 180, 350, 180, 450 });
        channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);

        Uri soundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
        if (soundUri == null) {
            soundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
        }
        if (soundUri != null) {
            AudioAttributes attrs = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ALARM)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();
            channel.setSound(soundUri, attrs);
        }
        nm.createNotificationChannel(channel);
    }

    public static Bitmap roundBitmapCorners(Bitmap source, int size, float radius) {
        if (source == null) return null;
        try {
            Bitmap output = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
            Canvas canvas = new Canvas(output);
            android.graphics.Paint paint = new android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG);
            android.graphics.RectF rect = new android.graphics.RectF(0, 0, size, size);
            android.graphics.Path path = new android.graphics.Path();
            path.addRoundRect(rect, radius, radius, android.graphics.Path.Direction.CW);
            canvas.clipPath(path);
            paint.setColor(0xFF111311);
            canvas.drawRect(rect, paint);
            Bitmap scaled = Bitmap.createScaledBitmap(source, size, size, true);
            canvas.drawBitmap(scaled, 0f, 0f, paint);
            return output;
        } catch (Exception ignored) {
            return source;
        }
    }

    public static Bitmap loadAppLargeIcon(Context context) {
        try {
            Drawable drawable = ContextCompat.getDrawable(context, R.mipmap.ic_launcher);
            if (drawable == null) return null;
            int size = 256;
            Bitmap bitmap = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
            Canvas canvas = new Canvas(bitmap);
            drawable.setBounds(0, 0, canvas.getWidth(), canvas.getHeight());
            drawable.draw(canvas);
            return roundBitmapCorners(bitmap, size, 48f);
        } catch (Exception ignored) {
            return null;
        }
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        if (context == null || intent == null) return;
        if (
            Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
                && ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS)
                    != PackageManager.PERMISSION_GRANTED
        ) {
            return;
        }

        NotificationManager nm =
            (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        ensureAlertChannel(context, nm);

        String alarmId = intent.getStringExtra(EXTRA_ALARM_ID);
        String title = intent.getStringExtra(EXTRA_ALARM_TITLE);
        String body = intent.getStringExtra(EXTRA_ALARM_BODY);
        if (title == null || title.isEmpty()) title = "ALL IN ONE APP Alarm";
        if (body == null || body.isEmpty()) body = "Tap to open and manage your alarm.";

        Intent launchIntent = new Intent(context, MainActivity.class);
        launchIntent.setFlags(
            Intent.FLAG_ACTIVITY_NEW_TASK
                | Intent.FLAG_ACTIVITY_SINGLE_TOP
                | Intent.FLAG_ACTIVITY_CLEAR_TOP
        );
        PendingIntent contentIntent = PendingIntent.getActivity(
            context,
            alarmId != null ? Math.abs(alarmId.hashCode()) % 5000 + 3000 : 3001,
            launchIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? new Notification.Builder(context, ALERT_CHANNEL_ID)
            : new Notification.Builder(context);

        Uri alarmSound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
        if (alarmSound == null) {
            alarmSound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
        }

        builder
            .setSmallIcon(R.drawable.ic_stat_app)
            .setContentTitle(title)
            .setContentText(body)
            .setCategory(Notification.CATEGORY_ALARM)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setAutoCancel(true)
            .setContentIntent(contentIntent);

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            builder.setPriority(Notification.PRIORITY_HIGH);
            if (alarmSound != null) {
                builder.setSound(alarmSound);
            }
            builder.setVibrate(new long[] { 0, 350, 180, 350, 180, 450 });
        }

        Bitmap largeIcon = loadAppLargeIcon(context);
        if (largeIcon != null) {
            builder.setLargeIcon(largeIcon);
        }

        int notifId = alarmId != null ? Math.abs(alarmId.hashCode()) % 10000 + 8000 : 8500;
        nm.notify(notifId, builder.build());
    }
}
