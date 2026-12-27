package com.mhacademy.spokenenglish

import android.content.Context
import org.json.JSONObject

data class Word(
    val id: String,
    val english: String,
    val bengaliMeaning: String,
    val pronunciation: String,
    val ipa: String,
    val partOfSpeech: String,
    val example: String,
    val exampleBengali: String
)

data class SentencePattern(
    val id: String,
    val pattern: String,
    val bengaliMeaning: String,
    val example: String,
    val exampleBengali: String
)

data class DayLesson(
    val day: Int,
    val title: String,
    val titleBengali: String,
    val words: List<Word>,
    val sentencePatterns: List<SentencePattern>
)

object CurriculumLoader {
    /** Loads the offline curriculum from assets/curriculum.json (30 days, 1500 words, 150 patterns). */
    fun load(context: Context): List<DayLesson> {
        val json = context.assets.open("curriculum.json").bufferedReader().use { it.readText() }
        val root = JSONObject(json)
        val days = root.getJSONArray("days")
        return List(days.length()) { i ->
            val d = days.getJSONObject(i)
            val wordsJson = d.getJSONArray("words")
            val words = List(wordsJson.length()) { j ->
                val w = wordsJson.getJSONObject(j)
                Word(
                    id = w.getString("id"),
                    english = w.getString("english"),
                    bengaliMeaning = w.getString("bengaliMeaning"),
                    pronunciation = w.getString("pronunciation"),
                    ipa = w.optString("ipa"),
                    partOfSpeech = w.optString("partOfSpeech"),
                    example = w.getString("example"),
                    exampleBengali = w.getString("exampleBengali")
                )
            }
            val patternsJson = d.getJSONArray("sentencePatterns")
            val patterns = List(patternsJson.length()) { j ->
                val p = patternsJson.getJSONObject(j)
                SentencePattern(
                    id = p.getString("id"),
                    pattern = p.getString("pattern"),
                    bengaliMeaning = p.getString("bengaliMeaning"),
                    example = p.getString("example"),
                    exampleBengali = p.getString("exampleBengali")
                )
            }
            DayLesson(
                day = d.getInt("day"),
                title = d.getString("title"),
                titleBengali = d.getString("titleBengali"),
                words = words,
                sentencePatterns = patterns
            )
        }
    }
}
