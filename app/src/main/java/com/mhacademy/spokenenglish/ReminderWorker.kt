package com.mhacademy.spokenenglish

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import androidx.work.CoroutineWorker
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import java.util.Calendar
import java.util.concurrent.TimeUnit

/**
 * Hourly reminder between 10:00 and 24:00.
 * Stops for the day once the user taps "আজকের ৫০টি শব্দ শেখা হয়েছে"
 * (Progress.completedToday), and stops entirely after all 30 days.
 */
class ReminderWorker(context: Context, params: WorkerParameters) :
    CoroutineWorker(context, params) {

    override suspend fun doWork(): Result {
        val hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY)
        if (hour < 10) return Result.success() // reminder window: 10:00-24:00

        val progress = ProgressStore(applicationContext).current()
        if (progress.allDone() || progress.completedToday()) return Result.success()

        val day = progress.currentDay()
        showNotification(day)
        return Result.success()
    }

    private fun showNotification(day: Int) {
        val context = applicationContext
        if (Build.VERSION.SDK_INT >= 33 &&
            ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS)
            != PackageManager.PERMISSION_GRANTED
        ) return

        val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        if (Build.VERSION.SDK_INT >= 26) {
            manager.createNotificationChannel(
                NotificationChannel(
                    CHANNEL_ID,
                    "প্রতিদিনের রিমাইন্ডার",
                    NotificationManager.IMPORTANCE_DEFAULT
                ).apply { description = "আজকের ৫০টি শব্দের ঘণ্টায় ঘণ্টায় রিমাইন্ডার" }
            )
        }

        val intent = Intent(context, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        val pending = PendingIntent.getActivity(
            context, 0, intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val notification = NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle("🎓 আজকের ৫০টি শব্দ বাকি আছে")
            .setContentText("দিন ${bn(day)}-এর শব্দগুলো অনুশীলন করুন। শেষ হলে “আজকের ৫০টি শব্দ শেখা হয়েছে” চাপ দিন।")
            .setStyle(
                NotificationCompat.BigTextStyle().bigText(
                    "দিন ${bn(day)}-এর ৫০টি শব্দ অনুশীলন করুন। শেষ হলে অ্যাপে “আজকের ৫০টি শব্দ শেখা হয়েছে” বোতামে চাপ দিন — তাহলে আজকের রিমাইন্ডার বন্ধ হয়ে যাবে।"
                )
            )
            .setContentIntent(pending)
            .setAutoCancel(true)
            .build()

        NotificationManagerCompat.from(context).notify(NOTIFICATION_ID, notification)
    }

    companion object {
        private const val CHANNEL_ID = "daily_reminder"
        private const val NOTIFICATION_ID = 3001
        private const val WORK_NAME = "hourly_spoken_english_reminder"

        fun schedule(context: Context) {
            val request = PeriodicWorkRequestBuilder<ReminderWorker>(1, TimeUnit.HOURS)
                .build()
            WorkManager.getInstance(context).enqueueUniquePeriodicWork(
                WORK_NAME,
                ExistingPeriodicWorkPolicy.UPDATE,
                request
            )
        }
    }
}

fun bn(n: Int): String = n.toString().map { c ->
    if (c.isDigit()) "০১২৩৪৫৬৭৮৯"[c - '0'] else c
}.joinToString("")
