# ৩০ দিনে Spoken English — Android অ্যাপ (MH Academy)

বাংলাভাষী শিক্ষকদের জন্য native Android অ্যাপ: Kotlin + Jetpack Compose + Material 3।
৩০ দিন × ৫০টি = ১,৫০০টি শব্দ (বাংলা অর্থ, উচ্চারণ, IPA, উদাহরণ), প্রতিদিন ৫টি sentence pattern,
বাংলা → ইংরেজি recall অনুশীলন, ইংরেজি TTS, অফলাইন curriculum, আর সকাল ১০টা–রাত ১২টা
ঘণ্টায় ঘণ্টায় রিমাইন্ডার (WorkManager) — "আজকের ৫০টি শব্দ শেখা হয়েছে" চাপ দিলে সেদিনের
রিমাইন্ডার বন্ধ হয়ে যায়। অগ্রগতি DataStore-এ সেভ থাকে।

## Android Studio দিয়ে APK বানানো

1. Android Studio (সর্বশেষ সংস্করণ) ইনস্টল করুন: https://developer.android.com/studio
2. এই ফোল্ডারটি (`spoken-english-android`) Android Studio-তে **Open** করুন।
3. Gradle sync শেষ হওয়া পর্যন্ত অপেক্ষা করুন (প্রথমবার ইন্টারনেট লাগবে — dependency নামবে)।
   - Gradle wrapper jar (`gradle/wrapper/gradle-wrapper.jar`) এই zip-এ নেই; Android Studio
     নিজে Gradle 8.7 নামিয়ে sync করবে। কমান্ড লাইন থেকে বানাতে চাইলে আগে
     `gradle wrapper` চালিয়ে wrapper তৈরি করে নিন।
4. ফোনে চালাতে: USB debugging চালু করে ফোন লাগান, তারপর ▶ **Run** চাপুন।
5. APK ফাইল বানাতে: **Build → Build App Bundle(s) / APK(s) → Build APK(s)**।
   তৈরি APK পাবেন `app/build/outputs/apk/debug/app-debug.apk`-এ — এই ফাইলটাই ফোনে
   ইনস্টল করা যাবে (অজানা উৎস থেকে ইনস্টলের অনুমতি লাগতে পারে)।
6. Play Store-এ দিতে চাইলে signed release bundle বানাতে হবে:
   **Build → Generate Signed App Bundle / APK** — keystore তৈরি করে সাবধানে রেখে দিন।

## প্রয়োজনীয়তা

- JDK 17 (Android Studio-র সঙ্গে আসে)
- Android SDK Platform 34 (Android Studio SDK Manager থেকে)
- ফোন: Android 7.0 (API 24) বা তার উপরে
- রিমাইন্ডারের জন্য: Android 13+ ফোনে notification-এর অনুমতি দিন

## প্রজেক্টের গঠন

- `app/src/main/assets/curriculum.json` — ৩০ দিনের পুরো পাঠ (অফলাইন)
- `app/src/main/java/com/mhacademy/spokenenglish/MainActivity.kt` — সব screen (Compose)
- `Models.kt` — curriculum loader, `ProgressStore.kt` — DataStore অগ্রগতি
- `ReminderWorker.kt` — WorkManager ঘণ্টায় ঘণ্টায় রিমাইন্ডার, `TtsHelper.kt` — উচ্চারণ

এমএইচ অ্যাকাডেমি / MH Academy — https://mh-academy-hub.vercel.app/
