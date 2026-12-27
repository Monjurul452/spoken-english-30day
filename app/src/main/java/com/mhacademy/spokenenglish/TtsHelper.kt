package com.mhacademy.spokenenglish

import android.content.Context
import android.speech.tts.TextToSpeech
import java.util.Locale

/** English text-to-speech wrapper. Call [shutdown] when the activity is destroyed. */
class TtsHelper(context: Context) {
    private var ready = false
    private val tts: TextToSpeech = TextToSpeech(context.applicationContext) { status ->
        if (status == TextToSpeech.SUCCESS) {
            ready = true
        }
    }

    fun speak(text: String) {
        if (!ready) return
        tts.language = Locale.US
        tts.setSpeechRate(0.88f)
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "se30-utterance")
    }

    fun shutdown() {
        tts.stop()
        tts.shutdown()
    }
}
