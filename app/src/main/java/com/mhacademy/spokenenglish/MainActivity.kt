package com.mhacademy.spokenenglish

import android.Manifest
import android.os.Build
import android.os.Bundle
import android.content.Intent
import android.net.Uri
import android.util.Log
import android.webkit.ConsoleMessage
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import java.io.ByteArrayInputStream
import androidx.activity.ComponentActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import kotlinx.coroutines.launch

private val Blue = Color(0xFF0B5CAD)
private val Green = Color(0xFF12805C)
private val Amber = Color(0xFFF59E0B)

sealed interface Screen {
    data object Home : Screen
    data class Day(val day: Int) : Screen
    data class Recall(val day: Int) : Screen
    data object Grammar : Screen
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        ReminderWorker.schedule(this)
        setContent {
            MaterialTheme(
                colorScheme = lightColorScheme(primary = Blue, secondary = Green, tertiary = Amber)
            ) {
                App()
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun App() {
    val context = LocalContext.current
    val store = remember { ProgressStore(context) }
    val days = remember { CurriculumLoader.load(context) }
    val progress by store.progress.collectAsState(initial = Progress())
    val tts = remember { TtsHelper(context) }
    DisposableEffect(Unit) { onDispose { tts.shutdown() } }

    // Ask for notification permission (Android 13+) so hourly reminders can show.
    val permissionLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { /* result handled by system; worker checks permission before notifying */ }
    LaunchedEffect(Unit) {
        if (Build.VERSION.SDK_INT >= 33) {
            permissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
        }
    }

    var screen by remember { mutableStateOf<Screen>(Screen.Home) }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Column {
                        Text("🎓 ৩০ দিনে Spoken English", fontWeight = FontWeight.Bold)
                        Text("MH Academy • প্রতিদিন ৫০টি শব্দ", fontSize = 12.sp)
                    }
                },
                navigationIcon = {
                    if (screen !is Screen.Home) {
                        IconButton(onClick = {
                            screen = when (val s = screen) {
                                is Screen.Recall -> Screen.Day(s.day)
                                else -> Screen.Home
                            }
                        }) {
                            Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "পেছনে")
                        }
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = Blue,
                    titleContentColor = Color.White,
                    navigationIconContentColor = Color.White
                )
            )
        }
    ) { padding ->
        Box(Modifier.fillMaxSize().padding(padding)) {
            when (val s = screen) {
                is Screen.Home -> HomeScreen(
                    days = days,
                    progress = progress,
                    tts = tts,
                    store = store,
                    onOpenDay = { screen = Screen.Day(it) },
                    onOpenGrammar = { screen = Screen.Grammar }
                )
                is Screen.Grammar -> GrammarScreen()
                is Screen.Day -> DayScreen(
                    lesson = days.first { it.day == s.day },
                    progress = progress,
                    tts = tts,
                    store = store,
                    onRecall = { screen = Screen.Recall(s.day) },
                    onDone = { screen = Screen.Home },
                    onOpenDay = { screen = Screen.Day(it) }
                )
                is Screen.Recall -> RecallScreen(
                    lesson = days.first { it.day == s.day },
                    tts = tts,
                    store = store,
                    onBack = { screen = Screen.Day(s.day) }
                )
            }
        }
    }
}

@Composable
fun HomeScreen(
    days: List<DayLesson>,
    progress: Progress,
    tts: TtsHelper,
    store: ProgressStore,
    onOpenDay: (Int) -> Unit,
    onOpenGrammar: () -> Unit
) {
    var query by remember { mutableStateOf("") }
    val learned = progress.learnedWordIds.size
    val currentDay = progress.currentDay(days.size)

    LazyColumn(
        Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Card(colors = CardDefaults.cardColors(containerColor = Blue)) {
                Column(Modifier.padding(18.dp)) {
                    Text(
                        "৩০ দিনে ১,৫০০ শব্দ — মুখে বলার ইংরেজি",
                        color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.Bold
                    )
                    Spacer(Modifier.height(6.dp))
                    Text(
                        "দিন শেষ: ${bn(progress.completedDays.size)}/৩০ • শব্দ শেখা: ${bn(learned)}/১৫০০" +
                            if (progress.allDone(days.size)) " • 🎉 সব শেষ!" else " • আজকের দিন: ${bn(currentDay)}",
                        color = Color.White
                    )
                    Spacer(Modifier.height(10.dp))
                    LinearProgressIndicator(
                        progress = { learned / 1500f },
                        modifier = Modifier.fillMaxWidth(),
                        color = Amber,
                        trackColor = Color.White.copy(alpha = 0.35f)
                    )
                    if (!progress.allDone(days.size)) {
                        Spacer(Modifier.height(12.dp))
                        Button(onClick = { onOpenDay(currentDay) }) {
                            Text("▶ আজকের দিন ${bn(currentDay)} শুরু করুন")
                        }
                    }
                }
            }
        }
        item {
            OutlinedTextField(
                value = query,
                onValueChange = { query = it },
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("🔍 শব্দ খুঁজুন — English বা বাংলা অর্থ") },
                leadingIcon = { Icon(Icons.Filled.Search, contentDescription = null) },
                singleLine = true
            )
            Text(
                "রিমাইন্ডার: সকাল ১০টা–রাত ১২টা প্রতি ঘণ্টায়, আজকের ৫০ শব্দ শেষ না হওয়া পর্যন্ত।",
                fontSize = 13.sp, color = Color.Gray,
                modifier = Modifier.padding(top = 6.dp)
            )
        }

        val q = query.trim()
        if (q.length >= 2) {
            val hits = days.flatMap { d -> d.words.map { d.day to it } }
                .filter { (_, w) ->
                    w.english.contains(q, ignoreCase = true) ||
                        w.bengaliMeaning.contains(q) || w.pronunciation.contains(q)
                }
                .take(40)
            item { Text("${bn(hits.size)}টি ফলাফল", fontWeight = FontWeight.Bold) }
            items(hits, key = { it.second.id }) { (dayNum, word) ->
                WordCard(word, dayNum, progress, tts, store)
            }
        } else {
            item {
                Card(
                    modifier = Modifier.fillMaxWidth().clickable { onOpenGrammar() },
                    colors = CardDefaults.cardColors(containerColor = Color(0xFFEAF3FF))
                ) {
                    Column(Modifier.padding(16.dp)) {
                        Text("📚 Grammar ও English বই", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Blue)
                        Spacer(Modifier.height(4.dp))
                        Text(
                            "Tense, Narration, Voice, Preposition, Article, Parts of Speech, Sentence Making, HSC Suggestion, বোর্ড প্রশ্নসহ সব grammar প্রজেক্ট এখন এই অ্যাপেই।",
                            color = Color.DarkGray
                        )
                        Spacer(Modifier.height(8.dp))
                        Button(onClick = onOpenGrammar) { Text("📖 Grammar পড়া শুরু করুন") }
                    }
                }
            }
            item { Text("📅 ৩০ দিনের পাঠ", fontSize = 18.sp, fontWeight = FontWeight.Bold) }
            items(days, key = { it.day }) { lesson ->
                val lc = lesson.words.count { it.id in progress.learnedWordIds }
                val done = lesson.day in progress.completedDays
                Card(
                    modifier = Modifier.fillMaxWidth().clickable { onOpenDay(lesson.day) }
                ) {
                    Column(Modifier.padding(16.dp)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text("দিন ${bn(lesson.day)}", color = Blue, fontWeight = FontWeight.Bold)
                            Spacer(Modifier.padding(horizontal = 4.dp))
                            when {
                                done -> Text("✓ শেষ", color = Green, fontWeight = FontWeight.Bold)
                                lesson.day == currentDay && !progress.allDone(days.size) ->
                                    Text("আজকের দিন", color = Amber, fontWeight = FontWeight.Bold)
                            }
                        }
                        Text(lesson.titleBengali, fontSize = 17.sp, fontWeight = FontWeight.Bold)
                        Text(lesson.title, color = Color.Gray, fontSize = 13.sp)
                        Spacer(Modifier.height(8.dp))
                        LinearProgressIndicator(
                            progress = { lc / 50f },
                            modifier = Modifier.fillMaxWidth(),
                            color = Green
                        )
                        Text("${bn(lc)}/৫০ শব্দ শেখা", fontSize = 13.sp, color = Color.Gray)
                    }
                }
            }
            item {
                Text(
                    "এমএইচ অ্যাকাডেমি / MH Academy — Learning to Earning Bangladesh\nসব ফ্রি অ্যাপ: mh-academy-hub.vercel.app",
                    color = Color.Gray, fontSize = 13.sp,
                    modifier = Modifier.padding(vertical = 12.dp)
                )
            }
        }
    }
}

@Composable
fun WordCard(
    word: Word,
    dayNum: Int?,
    progress: Progress,
    tts: TtsHelper,
    store: ProgressStore
) {
    val scope = rememberCoroutineScope()
    val learned = word.id in progress.learnedWordIds
    Card(
        colors = CardDefaults.cardColors(
            containerColor = if (learned) Color(0xFFF2FBF6) else MaterialTheme.colorScheme.surface
        )
    ) {
        Column(Modifier.padding(16.dp)) {
            Row(
                Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(word.english, fontSize = 22.sp, fontWeight = FontWeight.Bold)
                IconButton(onClick = { tts.speak(word.english) }) {
                    Icon(Icons.Filled.VolumeUp, contentDescription = "উচ্চারণ শুনুন", tint = Blue)
                }
            }
            Text(
                word.partOfSpeech + if (dayNum != null) " • দিন ${bn(dayNum)}" else "",
                color = Color.Gray, fontSize = 13.sp
            )
            Text(word.bengaliMeaning, fontSize = 18.sp)
            Text("উচ্চারণ: ${word.pronunciation}  ${word.ipa}", color = Blue)
            Spacer(Modifier.height(8.dp))
            Row(
                Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(Modifier.weight(1f)) {
                    Text(word.example)
                    Text(word.exampleBengali, color = Color.Gray)
                }
                IconButton(onClick = { tts.speak(word.example) }) {
                    Icon(Icons.Filled.VolumeUp, contentDescription = "উদাহরণ শুনুন", tint = Blue)
                }
            }
            Spacer(Modifier.height(8.dp))
            if (learned) {
                Button(onClick = { scope.launch { store.setWordLearned(word.id, false) } }) {
                    Icon(Icons.Filled.Check, contentDescription = null)
                    Text(" শেখা হয়েছে")
                }
            } else {
                OutlinedButton(onClick = { scope.launch { store.setWordLearned(word.id, true) } }) {
                    Text("শেখা হয়েছে বলে চিহ্ন দিন")
                }
            }
        }
    }
}

@Composable
fun DayScreen(
    lesson: DayLesson,
    progress: Progress,
    tts: TtsHelper,
    store: ProgressStore,
    onRecall: () -> Unit,
    onDone: () -> Unit,
    onOpenDay: (Int) -> Unit
) {
    val scope = rememberCoroutineScope()
    val lc = lesson.words.count { it.id in progress.learnedWordIds }
    val done = lesson.day in progress.completedDays

    LazyColumn(
        Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Card(colors = CardDefaults.cardColors(containerColor = Blue)) {
                Column(Modifier.padding(18.dp)) {
                    Text(
                        "দিন ${bn(lesson.day)}: ${lesson.titleBengali}",
                        color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.Bold
                    )
                    Text(
                        "${lesson.title} • ${bn(lc)}/৫০ শব্দ শেখা" + if (done) " • ✓ শেষ" else "",
                        color = Color.White
                    )
                    Spacer(Modifier.height(10.dp))
                    LinearProgressIndicator(
                        progress = { lc / 50f },
                        modifier = Modifier.fillMaxWidth(),
                        color = Amber,
                        trackColor = Color.White.copy(alpha = 0.35f)
                    )
                    Spacer(Modifier.height(12.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        Button(onClick = onRecall) { Text("🧠 Recall অনুশীলন") }
                        OutlinedButton(onClick = {
                            scope.launch { store.markWordsLearned(lesson.words.map { it.id }) }
                        }) { Text("সব শেখা চিহ্ন", color = Color.White) }
                    }
                }
            }
        }
        item { Text("📝 আজকের ৫০টি শব্দ", fontSize = 18.sp, fontWeight = FontWeight.Bold) }
        items(lesson.words, key = { it.id }) { word ->
            WordCard(word, null, progress, tts, store)
        }
        item { Text("💬 আজকের ৫টি Sentence Pattern", fontSize = 18.sp, fontWeight = FontWeight.Bold) }
        items(lesson.sentencePatterns, key = { it.id }) { pattern ->
            Card(colors = CardDefaults.cardColors(containerColor = Color(0xFFFFFAF0))) {
                Column(Modifier.padding(16.dp)) {
                    Row(
                        Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(pattern.pattern, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                        IconButton(onClick = { tts.speak(pattern.example) }) {
                            Icon(Icons.Filled.VolumeUp, contentDescription = "উদাহরণ শুনুন", tint = Blue)
                        }
                    }
                    Text(pattern.bengaliMeaning)
                    Text("${pattern.example} — ${pattern.exampleBengali}", color = Color.Gray)
                }
            }
        }
        item {
            Card {
                Column(
                    Modifier.padding(18.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    if (done) {
                        Text("✓ এই দিন শেষ করা হয়েছে।", fontWeight = FontWeight.Bold)
                        Spacer(Modifier.height(10.dp))
                        OutlinedButton(onClick = { scope.launch { store.uncompleteDay(lesson.day) } }) {
                            Text("শেষের চিহ্ন তুলে নিন")
                        }
                    } else {
                        Text("আজকের ৫০টি শব্দ পড়া ও অনুশীলন শেষ হলে নিচের বোতামে চাপ দিন। তাহলে আজকের রিমাইন্ডার বন্ধ হয়ে যাবে।")
                        Spacer(Modifier.height(12.dp))
                        Button(onClick = {
                            scope.launch {
                                store.completeDay(lesson.day, lesson.words.map { it.id })
                                onDone()
                            }
                        }) {
                            Text("✓ আজকের ৫০টি শব্দ শেখা হয়েছে", fontSize = 16.sp)
                        }
                    }
                    Spacer(Modifier.height(14.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        if (lesson.day > 1) {
                            OutlinedButton(onClick = { onOpenDay(lesson.day - 1) }) {
                                Text("← দিন ${bn(lesson.day - 1)}")
                            }
                        }
                        if (lesson.day < 30) {
                            Button(onClick = { onOpenDay(lesson.day + 1) }) {
                                Text("দিন ${bn(lesson.day + 1)} →")
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun RecallScreen(
    lesson: DayLesson,
    tts: TtsHelper,
    store: ProgressStore,
    onBack: () -> Unit
) {
    val scope = rememberCoroutineScope()
    var queue by remember(lesson.day) { mutableStateOf(lesson.words.shuffled()) }
    var index by remember(lesson.day) { mutableIntStateOf(0) }
    var revealed by remember(lesson.day) { mutableStateOf(false) }
    var known by remember(lesson.day) { mutableIntStateOf(0) }
    var unknown by remember(lesson.day) { mutableIntStateOf(0) }

    Column(
        Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Text(
            "🧠 Recall — দিন ${bn(lesson.day)} • কার্ড ${bn(minOf(index + 1, queue.size))}/${bn(queue.size)} • জানি ${bn(known)} • জানি না ${bn(unknown)}",
            color = Color.Gray
        )
        if (index >= queue.size) {
            Card(Modifier.fillMaxWidth()) {
                Column(
                    Modifier.padding(24.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Text("🎉 Recall অনুশীলন শেষ!", fontSize = 20.sp, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.height(8.dp))
                    Text("জানি: ${bn(known)}টি • জানি না: ${bn(unknown)}টি (মোট ${bn(queue.size)}টি)")
                    Text(
                        "“জানি না” শব্দগুলো তালিকায় আবার পড়ে নিন।",
                        color = Color.Gray, modifier = Modifier.padding(top = 6.dp)
                    )
                    Spacer(Modifier.height(14.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        Button(onClick = {
                            queue = lesson.words.shuffled()
                            index = 0; revealed = false; known = 0; unknown = 0
                        }) { Text("🔀 আবার অনুশীলন") }
                        OutlinedButton(onClick = onBack) { Text("শব্দের তালিকা") }
                    }
                }
            }
        } else {
            val word = queue[index]
            Card(
                modifier = Modifier.fillMaxWidth().clickable { if (!revealed) revealed = true }
            ) {
                Column(
                    Modifier.padding(28.dp).fillMaxWidth(),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    if (revealed) {
                        Text(word.english, fontSize = 32.sp, fontWeight = FontWeight.Bold)
                        Text("${word.bengaliMeaning} • উচ্চারণ: ${word.pronunciation} ${word.ipa}")
                        Text("${word.example}\n${word.exampleBengali}", color = Color.Gray)
                        IconButton(onClick = { tts.speak(word.english + ". " + word.example) }) {
                            Icon(Icons.Filled.VolumeUp, contentDescription = "উচ্চারণ শুনুন", tint = Blue)
                        }
                    } else {
                        Text("বাংলা অর্থ দেখে ইংরেজি শব্দটি মুখে বলুন", color = Color.Gray)
                        Text(word.bengaliMeaning, fontSize = 32.sp, fontWeight = FontWeight.Bold)
                        Text("👆 উত্তর দেখতে কার্ডে চাপ দিন", color = Color.Gray)
                    }
                }
            }
            if (revealed) {
                Row(
                    Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Button(
                        onClick = {
                            known++
                            scope.launch { store.setWordLearned(word.id, true) }
                            index++; revealed = false
                        },
                        modifier = Modifier.weight(1f)
                    ) { Text("✓ জানি", fontSize = 17.sp) }
                    Button(
                        onClick = { unknown++; index++; revealed = false },
                        modifier = Modifier.weight(1f)
                    ) { Text("✗ জানি না", fontSize = 17.sp) }
                }
            }
            OutlinedButton(onClick = onBack, modifier = Modifier.align(Alignment.CenterHorizontally)) {
                Text("অনুশীলন বন্ধ করুন")
            }
        }
    }
}


/**
 * Grammar pages are bundled in assets/grammar. They are served through a
 * virtual https origin (intercepted below) instead of file:///android_asset:
 * on modern Android WebViews, a file:// page is blocked from loading its
 * relative subresources (CSS/JS/images) unless file-access-from-file-URLs is
 * enabled, which left the Grammar screen blank on real devices while the
 * same pages worked on the web. Serving via https://appassets... makes
 * relative links, scripts and images resolve like on the web app.
 */
private const val GRAMMAR_ORIGIN = "https://appassets.androidplatform.net"

private fun grammarMimeType(path: String): String = when {
    path.endsWith(".html") -> "text/html"
    path.endsWith(".css") -> "text/css"
    path.endsWith(".js") -> "text/javascript"
    path.endsWith(".json") -> "application/json"
    path.endsWith(".jpg") || path.endsWith(".jpeg") -> "image/jpeg"
    path.endsWith(".png") -> "image/png"
    path.endsWith(".svg") -> "image/svg+xml"
    path.endsWith(".webp") -> "image/webp"
    else -> "application/octet-stream"
}

@Composable
fun GrammarScreen() {
    var webView by remember { mutableStateOf<WebView?>(null) }
    BackHandler(enabled = webView?.canGoBack() == true) { webView?.goBack() }
    AndroidView(
        modifier = Modifier.fillMaxSize(),
        factory = { ctx ->
            WebView(ctx).apply {
                settings.javaScriptEnabled = true
                settings.allowFileAccess = true
                @Suppress("DEPRECATION")
                settings.allowFileAccessFromFileURLs = true
                @Suppress("DEPRECATION")
                settings.allowUniversalAccessFromFileURLs = true
                settings.allowContentAccess = true
                settings.domStorageEnabled = true
                webChromeClient = object : WebChromeClient() {
                    override fun onConsoleMessage(message: ConsoleMessage): Boolean {
                        Log.d(
                            "GrammarWebView",
                            "${message.message()} (${message.sourceId()}:${message.lineNumber()})"
                        )
                        return true
                    }
                }
                webViewClient = object : WebViewClient() {
                    override fun shouldInterceptRequest(
                        view: WebView?,
                        request: WebResourceRequest?
                    ): WebResourceResponse? {
                        val uri = request?.url ?: return null
                        if (uri.scheme != "https" ||
                            uri.host != "appassets.androidplatform.net"
                        ) return null
                        val assetPath = uri.path?.removePrefix("/") ?: return null
                        if (!assetPath.startsWith("grammar/")) return null
                        return try {
                            val stream = ctx.assets.open(assetPath)
                            WebResourceResponse(
                                grammarMimeType(assetPath), "UTF-8", stream
                            )
                        } catch (e: Exception) {
                            Log.e("GrammarWebView", "Missing asset: $assetPath", e)
                            WebResourceResponse(
                                "text/html", "UTF-8",
                                ByteArrayInputStream(
                                    ("<html lang=\"bn\"><meta charset=\"UTF-8\">" +
                                        "<body style=\"font-family:sans-serif;padding:24px\">" +
                                        "<h2>পেজটি পাওয়া যায়নি</h2>" +
                                        "<p>$assetPath</p>" +
                                        "<p><a href=\"$GRAMMAR_ORIGIN/grammar/index.html\">" +
                                        "📚 Grammar তালিকায় ফিরুন</a></p></body></html>")
                                        .toByteArray(Charsets.UTF_8)
                                )
                            )
                        }
                    }

                    override fun shouldOverrideUrlLoading(
                        view: WebView?,
                        request: WebResourceRequest?
                    ): Boolean {
                        val url = request?.url?.toString() ?: return false
                        return if (url.startsWith(GRAMMAR_ORIGIN) ||
                            url.startsWith("file:///android_asset/")
                        ) {
                            false
                        } else {
                            // External links (e.g. MH Academy hub) open in the browser.
                            try {
                                ctx.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                            } catch (e: Exception) {
                                Log.e("GrammarWebView", "No browser for $url", e)
                            }
                            true
                        }
                    }

                    override fun onReceivedError(
                        view: WebView?,
                        request: WebResourceRequest?,
                        error: WebResourceError?
                    ) {
                        super.onReceivedError(view, request, error)
                        Log.e(
                            "GrammarWebView",
                            "Load error ${error?.errorCode} ${error?.description} " +
                                "for ${request?.url}"
                        )
                        if (request?.isForMainFrame == true) {
                            view?.loadDataWithBaseURL(
                                "$GRAMMAR_ORIGIN/grammar/",
                                "<html lang=\"bn\"><meta charset=\"UTF-8\">" +
                                    "<body style=\"font-family:sans-serif;padding:24px\">" +
                                    "<h2>Grammar লোড করা যায়নি</h2>" +
                                    "<p>অ্যাপটি আবার খুলে চেষ্টা করুন। সমস্যা থাকলে " +
                                    "ওয়েব সংস্করণে পড়ুন: " +
                                    "spoken-english-30day-six.vercel.app</p>" +
                                    "<p><a href=\"index.html\">আবার চেষ্টা করুন</a></p>" +
                                    "</body></html>",
                                "text/html", "UTF-8", null
                            )
                        }
                    }
                }
                loadUrl("$GRAMMAR_ORIGIN/grammar/index.html")
                webView = this
            }
        },
        onRelease = { it.destroy() }
    )
}
