package com.mhacademy.spokenenglish

import android.content.Context
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

private val Context.dataStore by preferencesDataStore(name = "progress")

data class Progress(
    val learnedWordIds: Set<String> = emptySet(),
    val completedDays: Set<Int> = emptySet(),
    val lastCompletedDate: String = ""
) {
    fun currentDay(totalDays: Int = 30): Int =
        (1..totalDays).firstOrNull { it !in completedDays } ?: totalDays

    fun allDone(totalDays: Int = 30): Boolean = completedDays.size >= totalDays

    fun completedToday(): Boolean = lastCompletedDate == todayString()

    companion object {
        fun todayString(): String =
            SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())
    }
}

class ProgressStore(private val context: Context) {
    private val learnedKey = stringSetPreferencesKey("learned_word_ids")
    private val completedKey = stringSetPreferencesKey("completed_days")
    private val lastDateKey = stringPreferencesKey("last_completed_date")

    val progress: Flow<Progress> = context.dataStore.data.map { prefs ->
        Progress(
            learnedWordIds = prefs[learnedKey] ?: emptySet(),
            completedDays = (prefs[completedKey] ?: emptySet()).mapNotNull { it.toIntOrNull() }.toSet(),
            lastCompletedDate = prefs[lastDateKey] ?: ""
        )
    }

    suspend fun current(): Progress = progress.first()

    suspend fun setWordLearned(wordId: String, learned: Boolean) {
        context.dataStore.edit { prefs ->
            val set = (prefs[learnedKey] ?: emptySet()).toMutableSet()
            if (learned) set.add(wordId) else set.remove(wordId)
            prefs[learnedKey] = set
        }
    }

    suspend fun markWordsLearned(wordIds: Collection<String>) {
        context.dataStore.edit { prefs ->
            prefs[learnedKey] = (prefs[learnedKey] ?: emptySet()) + wordIds
        }
    }

    suspend fun completeDay(day: Int, wordIds: Collection<String>) {
        context.dataStore.edit { prefs ->
            prefs[learnedKey] = (prefs[learnedKey] ?: emptySet()) + wordIds
            prefs[completedKey] = (prefs[completedKey] ?: emptySet()) + day.toString()
            prefs[lastDateKey] = Progress.todayString()
        }
    }

    suspend fun uncompleteDay(day: Int) {
        context.dataStore.edit { prefs ->
            prefs[completedKey] = (prefs[completedKey] ?: emptySet()) - day.toString()
        }
    }
}
