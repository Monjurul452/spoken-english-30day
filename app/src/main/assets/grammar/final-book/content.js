const bookData = [
    {
        title: "🏠 হোম ও সূচিপত্র (Index)",
        content: `
            <div style="text-align:center; padding: 20px;">
                <h1 style="color:#2E86DE;">স্পোকেন ইংলিশ মাস্টারক্লাস</h1>
                <p style="font-size:1.1rem; color:#555;">দৈনন্দিন জীবনের প্রতিটি মুহূর্তের জন্য ইংরেজি শিখুন</p>
                
                
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:15px; margin-top:30px;">
                    <button class="primary-btn" onclick="loadChapterByIndex(1)" style="background:#FF9F43;">👋 বেসিক কথা</button>
                    <button class="primary-btn" onclick="loadChapterByIndex(16)" style="background:#1dd1a1;">🎓 ছাত্রজীবন</button>
                    <button class="primary-btn" onclick="loadChapterByIndex(19)" style="background:#54a0ff;">💼 অফিস ও ক্যারিয়ার</button>
                    <button class="primary-btn" onclick="loadChapterByIndex(26)" style="background:#5f27cd;">🎉 বন্ধু ও আড্ডা</button>
                    <button class="primary-btn" onclick="loadChapterByIndex(31)" style="background:#ff6b6b;">📱 সোশ্যাল মিডিয়া</button>
                    <button class="primary-btn" onclick="loadChapterByIndex(36)" style="background:#222f3e;">📢 রাজনীতি</button>
                    <button class="primary-btn" onclick="loadChapterByIndex(51)" style="background:#ff9ff3;">❤️ প্রেম ও সম্পর্ক</button>
                    <button class="primary-btn" onclick="loadChapterByIndex(63)" style="background:#8395a7;">📜 প্রবাদ বাক্য</button>
                </div>
                
                <p style="margin-top:20px; font-size:0.9rem; color:#888;">বইটি পড়ার জন্য উপরের বাটনে ক্লিক করুন অথবা মেনু ব্যবহার করুন।</p>
            </div>
        `
    },
    {
        title: "১. কুশল বিনিময় (Greetings)",
        content: `
            <h2>পরিচিতি ও সম্ভাষণ</h2>
            <p>কারো সাথে দেখা হলে বা কথা শুরু করতে এই বাক্যগুলো লাগে।</p>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>শুভ সকাল।</td><td>Good morning.</td></tr>
                <tr><td>কেমন আছেন?</td><td>How are you?</td></tr>
                <tr><td>আমি ভালো আছি।</td><td>I am fine.</td></tr>
                <tr><td>আপনার সাথে দেখা করে ভালো লাগল।</td><td>Nice to meet you.</td></tr>
                <tr><td>অনেক দিন দেখা নেই।</td><td>Long time no see.</td></tr>
                <tr><td>বিদায়।</td><td>Goodbye.</td></tr>
                <tr><td>পরে দেখা হবে।</td><td>See you later.</td></tr>
            </table>
        `
    },
    {
        title: "২. ছোট ছোট বাক্য (Short Phrases)",
        content: `
            <h2>দৈনন্দিন ছোট বাক্য</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>অবশ্যই।</td><td>Of course.</td></tr>
                <tr><td>ঠিক আছে।</td><td>It's okay.</td></tr>
                <tr><td>তাতে কি?</td><td>So what?</td></tr>
                <tr><td>চুপ কর।</td><td>Shut up.</td></tr>
                <tr><td>কেন নয়?</td><td>Why not?</td></tr>
                <tr><td>কি খবর?</td><td>What's up?</td></tr>
                <tr><td>চিন্তা করো না।</td><td>Don't worry.</td></tr>
            </table>
        `
    },
    {
        title: "৩. প্রশ্ন করা শিখুন (Questions)",
        content: `
            <h2>সচরাচর জিজ্ঞাসিত প্রশ্ন</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>তুমি কী করছ?</td><td>What are you doing?</td></tr>
                <tr><td>তুমি কোথায় যাচ্ছ?</td><td>Where are you going?</td></tr>
                <tr><td>কয়টা বাজে?</td><td>What time is it?</td></tr>
                <tr><td>তুমি কি নিশ্চিত?</td><td>Are you sure?</td></tr>
                <tr><td>তুমি কি ইংরেজি বলতে পার?</td><td>Do you speak English?</td></tr>
            </table>
        `
    },
    {
        title: "৪. আদেশ ও অনুরোধ (Commands)",
        content: `
            <h2>কাউকে কিছু করতে বলা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>এখানে এসো।</td><td>Come here.</td></tr>
                <tr><td>দরজাটা খোলো।</td><td>Open the door.</td></tr>
                <tr><td>দয়া করে আমাকে সাহায্য করুন।</td><td>Please help me.</td></tr>
                <tr><td>একটু অপেক্ষা করো।</td><td>Wait a minute.</td></tr>
                <tr><td>আমাকে যেতে দাও।</td><td>Let me go.</td></tr>
            </table>
        `
    },
    {
        title: "৫. আবেগ ও অনুভূতি (Feelings)",
        content: `
            <h2>মনের অবস্থা প্রকাশ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি খুব খুশি।</td><td>I am very happy.</td></tr>
                <tr><td>আমি ক্লান্ত।</td><td>I am exhausted.</td></tr>
                <tr><td>আমার ভয় করছে।</td><td>I am afraid.</td></tr>
                <tr><td>আমি বিরক্ত।</td><td>I am annoyed.</td></tr>
                <tr><td>আমি তোমাকে মিস করছি।</td><td>I miss you.</td></tr>
            </table>
        `
    },
    {
        title: "৬. সম্মতি ও অসম্মতি (Opinion)",
        content: `
            <h2>মতামত প্রকাশ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি একমত।</td><td>I agree.</td></tr>
                <tr><td>আমি একমত নই।</td><td>I don't agree.</td></tr>
                <tr><td>তুমি ঠিক বলেছ।</td><td>You are right.</td></tr>
                <tr><td>এটা অসম্ভব।</td><td>It is impossible.</td></tr>
                <tr><td>আমার কোনো আপত্তি নেই।</td><td>I have no objection.</td></tr>
            </table>
        `
    },
    {
        title: "৭. সময় ও রুটিন (Time & Routine)",
        content: `
            <h2>রোজকার কাজ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি ভোরে ঘুম থেকে উঠি।</td><td>I wake up early in the morning.</td></tr>
                <tr><td>এখন সকাল।</td><td>It is morning.</td></tr>
                <tr><td>দেরি হয়ে যাচ্ছে।</td><td>It is getting late.</td></tr>
                <tr><td>আগামীকাল দেখা হবে।</td><td>See you tomorrow.</td></tr>
            </table>
        `
    },
    {
        title: "৮. কেনাকাটা (Shopping)",
        content: `
            <h2>দোকানে কথাবার্তা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>এটার দাম কত?</td><td>How much is this?</td></tr>
                <tr><td>দাম খুব বেশি।</td><td>It is too expensive.</td></tr>
                <tr><td>দামটা একটু কমান।</td><td>Please reduce the price.</td></tr>
                <tr><td>আমি এটা কিনব।</td><td>I will buy this.</td></tr>
            </table>
        `
    },
    {
        title: "৯. খাবার ও রেস্তোরাঁ (Food)",
        content: `
            <h2>খাবার টেবিলে</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি ক্ষুধার্ত।</td><td>I am hungry.</td></tr>
                <tr><td>খাবারটা সুস্বাদু।</td><td>The food is delicious.</td></tr>
                <tr><td>আমাকে এক গ্লাস পানি দিন।</td><td>Give me a glass of water.</td></tr>
                <tr><td>বিলটা দিন।</td><td>Please give the bill.</td></tr>
            </table>
        `
    },
    {
        title: "১০. ফোন ও যোগাযোগ (Phone)",
        content: `
            <h2>মোবাইলে কথা বলা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>হ্যালো, কে বলছেন?</td><td>Hello, who is speaking?</td></tr>
                <tr><td>আমি কি করিমে সাথে কথা বলতে পারি?</td><td>Can I speak to Karim?</td></tr>
                <tr><td>একটু পরে ফোন করুন।</td><td>Call back later.</td></tr>
                <tr><td>আমি আপনাকে শুনতে পাচ্ছি না।</td><td>I can't hear you.</td></tr>
            </table>
        `
    },
    {
        title: "১১. ভ্রমণ (Travel)",
        content: `
            <h2>রাস্তাঘাট ও ভ্রমণ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>স্টেশনটা কোথায়?</td><td>Where is the station?</td></tr>
                <tr><td>সোজা যান।</td><td>Go straight.</td></tr>
                <tr><td>বামে যান।</td><td>Turn left.</td></tr>
                <tr><td>ভাড়া কত?</td><td>What is the fare?</td></tr>
            </table>
        `
    },
    {
        title: "১২. পরিবার (Family)",
        content: `
            <h2>আত্মীয়-স্বজন</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>তোমার বাবা কেমন আছেন?</td><td>How is your father?</td></tr>
                <tr><td>তোমার কয় ভাইবোন?</td><td>How many siblings do you have?</td></tr>
                <tr><td>বড়দের সম্মান করো।</td><td>Respect your elders.</td></tr>
            </table>
        `
    },
    {
        title: "১৩. শিক্ষা (Education)",
        content: `
            <h2>স্কুল বিষয়ক</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>তুমি কোন ক্লাসে পড়?</td><td>What class do you read in?</td></tr>
                <tr><td>তোমার প্রিয় বিষয় কী?</td><td>What is your favorite subject?</td></tr>
                <tr><td>আমি ইংরেজিতে ভালো।</td><td>I am good at English.</td></tr>
            </table>
        `
    },
    {
        title: "১৪. আবহাওয়া (Weather)",
        content: `
            <h2>আবহাওয়া বার্তা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আজ খুব গরম।</td><td>It is very hot today.</td></tr>
                <tr><td>বৃষ্টি হচ্ছে।</td><td>It is raining.</td></tr>
                <tr><td>আকাশ মেঘলা।</td><td>The sky is cloudy.</td></tr>
            </table>
        `
    },
    {
        title: "১৫. স্বাস্থ্য (Health)",
        content: `
            <h2>শরীর ও স্বাস্থ্য</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমার জ্বর এসেছে।</td><td>I have a fever.</td></tr>
                <tr><td>আমার মাথা ব্যথা করছে।</td><td>I have a headache.</td></tr>
                <tr><td>ধূমপান স্বাস্থ্যের জন্য ক্ষতিকর।</td><td>Smoking is bad for health.</td></tr>
            </table>
        `
    },
    {
        title: "১৬. শ্রেণীকক্ষে (Classroom)",
        content: `
            <h2>শিক্ষক ও ছাত্র</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি কি ভিতরে আসতে পারি?</td><td>May I come in, Sir?</td></tr>
                <tr><td>বোর্ডটি পরিষ্কার করো।</td><td>Clean the board.</td></tr>
                <tr><td>সবাই শান্ত হও।</td><td>Keep quiet everyone.</td></tr>
                <tr><td>আজকের হোমওয়ার্ক কী?</td><td>What is today's homework?</td></tr>
            </table>
                    `
    },
    {
        title: "১৭. পরীক্ষার হল (Exam)",
        content: `
            <h2>পরীক্ষা বিষয়ক</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>পরীক্ষা কেমন হলো?</td><td>How was the exam?</td></tr>
                <tr><td>প্রশ্নপত্র কঠিন ছিল।</td><td>The question paper was hard.</td></tr>
                <tr><td>সময় শেষ।</td><td>Time is up.</td></tr>
                <tr><td>আমি পাস করব।</td><td>I will pass.</td></tr>
            </table>
        `
    },
    {
        title: "১৮. সহপাঠী (Classmates)",
        content: `
            <h2>বন্ধুদের সাথে ক্লাসে</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>কলমটা দে তো।</td><td>Give me the pen.</td></tr>
                <tr><td>টিফিন কখন?</td><td>When is tiffin?</td></tr>
                <tr><td>স্যার আসছে।</td><td>Teacher is coming.</td></tr>
                <tr><td>চল পালাই।</td><td>Let's bunk the class.</td></tr>
            </table>
        `
    },
    {
        title: "১৯. ইন্টারভিউ (Job Interview)",
        content: `
            <h2>চাকরির ইন্টারভিউ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>দয়া করে বসুন।</td><td>Please have a seat.</td></tr>
                <tr><td>আপনার সম্পর্কে বলুন।</td><td>Tell me about yourself.</td></tr>
                <tr><td>কেন আমরা আপনাকে নিব?</td><td>Why should we hire you?</td></tr>
                <tr><td>আপনার সিভি দিন।</td><td>Give me your CV.</td></tr>
            </table>
                    `
    },
    {
        title: "২০. অফিস শুরু (First Day)",
        content: `
            <h2>অফিসে প্রথম দিন</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আজ আমার প্রথম দিন।</td><td>It is my first day.</td></tr>
                <tr><td>বস কোথায়?</td><td>Where is the boss?</td></tr>
                <tr><td>আমার ডেস্ক কোনটি?</td><td>Which is my desk?</td></tr>
            </table>
        `
    },
    {
        title: "২১. বসের সাথে (With Boss)",
        content: `
            <h2>বসের সাথে কথা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>স্যার, আমি কি আসতে পারি?</td><td>May I come in, Sir?</td></tr>
                <tr><td>কাজটি শেষ হয়েছে।</td><td>The work is done.</td></tr>
                <tr><td>আমার ছুটি লাগবে।</td><td>I need leave.</td></tr>
                <tr><td>দেরি করার জন্য দুঃখিত।</td><td>Sorry for being late.</td></tr>
            </table>
        `
    },
    {
        title: "২২. মিটিং (Meeting)",
        content: `
            <h2>মিটিং চলাকালীন</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আসুন শুরু করি।</td><td>Let's get started.</td></tr>
                <tr><td>আপনার মতামত কী?</td><td>What is your opinion?</td></tr>
                <tr><td>আমি একমত।</td><td>I agree.</td></tr>
                <tr><td>মিটিং শেষ।</td><td>Meeting is over.</td></tr>
            </table>
        `
    },
    {
        title: "২৩. অফিস কল (Official Call)",
        content: `
            <h2>অফিসিয়াল ফোন</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>ম্যানেজার কি আছেন?</td><td>Is the manager in?</td></tr>
                <tr><td>উনি মিটিংয়ে আছেন।</td><td>He is in a meeting.</td></tr>
                <tr><td>মেসেজ দিতে পারেন।</td><td>You can leave a message.</td></tr>
            </table>
        `
    },
    {
        title: "২৪. ছুটি (Leave)",
        content: `
            <h2>ছুটির আবেদন</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি আজ অসুস্থ।</td><td>I am sick today.</td></tr>
                <tr><td>আমি অফিসে আসতে পারব না।</td><td>I cannot come to office.</td></tr>
                <tr><td>জরুরি কাজ আছে।</td><td>I have urgent work.</td></tr>
            </table>
        `
    },
    {
        title: "২৫. কলিগ (Colleagues)",
        content: `
            <h2>সহকর্মীদের আড্ডা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>চল কফি খাই।</td><td>Let's have coffee.</td></tr>
                <tr><td>কাজের খুব চাপ।</td><td>Huge work pressure.</td></tr>
                <tr><td>উইকেন্ডে কী প্ল্যান?</td><td>What's the plan for weekend?</td></tr>
            </table>
        `
    },
    {
        title: "২৬. বন্ধুদের আড্ডা (Friends)",
        content: `
            <h2>বন্ধুদের সাথে</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>কিরে, কি অবস্থা?</td><td>Hey, what's up?</td></tr>
                <tr><td>কোথায় ডুব দিলি?</td><td>Where have you been?</td></tr>
                <tr><td>চল কোথাও বসি।</td><td>Let's hang out.</td></tr>
                <tr><td>তুই একটুও বদলাসনি।</td><td>You haven't changed.</td></tr>
            </table>
                    `
    },
    {
        title: "২৭. প্ল্যান করা (Making Plans)",
        content: `
            <h2>ঘুরতে যাওয়া</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আজ রাতে কি করছিস?</td><td>What are you doing tonight?</td></tr>
                <tr><td>চল সিনেমা দেখি।</td><td>Let's watch a movie.</td></tr>
                <tr><td>তুই কি আসবি?</td><td>Are you coming?</td></tr>
                <tr><td>দেরি করিস না।</td><td>Don't be late.</td></tr>
            </table>
        `
    },
    {
        title: "২৮. মজা ও জোকস (Fun)",
        content: `
            <h2>মজা করা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>তুই কি পাগল?</td><td>Are you crazy?</td></tr>
                <tr><td>মজা করা বন্ধ কর।</td><td>Stop kidding.</td></tr>
                <tr><td>আমি মজা করছিলাম।</td><td>I was just joking.</td></tr>
                <tr><td>বোকামি করিস না।</td><td>Don't be silly.</td></tr>
            </table>
        `
    },
    {
        title: "২৯. জন্মদিন (Birthday)",
        content: `
            <h2>জন্মদিনের শুভেচ্ছা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>শুভ জন্মদিন!</td><td>Happy Birthday!</td></tr>
                <tr><td>পার্টি কোথায়?</td><td>Where is the party?</td></tr>
                <tr><td>এই নে তোর গিফট।</td><td>Here is your gift.</td></tr>
                <tr><td>দিনটি এনজয় কর।</td><td>Enjoy the day.</td></tr>
            </table>
        `
    },
    {
        title: "৩০. ঝগড়া (Fight)",
        content: `
            <h2>বন্ধুত্ব ও ঝগড়া</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমার সাথে কথা বলবি না।</td><td>Don't talk to me.</td></tr>
                <tr><td>ভুল বুঝিস না।</td><td>Don't misunderstand.</td></tr>
                <tr><td>আমাকে মাফ করে দে।</td><td>Please forgive me.</td></tr>
                <tr><td>চল ভুলে যাই।</td><td>Let's forget it.</td></tr>
            </table>
        `
    },
    {
        title: "৩১. চ্যাটিং (Chatting)",
        content: `
            <h2>সোশ্যাল মিডিয়া চ্যাট</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>অনলাইনে আছ?</td><td>Are you online?</td></tr>
                <tr><td>ছবি পাঠাও।</td><td>Send me a photo.</td></tr>
                <tr><td>ডিপিটা সুন্দর।</td><td>DP is nice.</td></tr>
                <tr><td>ব্লক করলি কেন?</td><td>Why did you block me?</td></tr>
            </table>
                    `
    },
    {
        title: "৩২. কমেন্ট (Comments)",
        content: `
            <h2>ফেসবুক কমেন্ট</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>অসাধারণ!</td><td>Awesome!</td></tr>
                <tr><td>খুব সুন্দর।</td><td>So beautiful.</td></tr>
                <tr><td>অভিনন্দন!</td><td>Congratulations!</td></tr>
                <tr><td>ইনবক্স চেক করো।</td><td>Check inbox.</td></tr>
            </table>
        `
    },
    {
        title: "৩৩. ইউটিউব (YouTube)",
        content: `
            <h2>ভিডিও দেখা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>সাবস্ক্রাইব করুন।</td><td>Subscribe please.</td></tr>
                <tr><td>শেয়ার করুন।</td><td>Please share.</td></tr>
                <tr><td>ভিডিওটি ভাইরাল হয়েছে।</td><td>Video went viral.</td></tr>
                <tr><td>সাউন্ড বাড়ান।</td><td>Volume up.</td></tr>
            </table>
        `
    },
    {
        title: "৩৪. ইন্টারনেট (Internet)",
        content: `
            <h2>নেটওয়ার্ক সমস্যা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>নেট খুব স্লো।</td><td>Net is very slow.</td></tr>
                <tr><td>ওয়াইফাই পাসওয়ার্ড কী?</td><td>What is WiFi password?</td></tr>
                <tr><td>ডাটা শেষ।</td><td>Data is over.</td></tr>
                <tr><td>বাফারিং হচ্ছে।</td><td>It is buffering.</td></tr>
            </table>
        `
    },
    {
        title: "৩৫. অনলাইন শপিং (Online Shopping)",
        content: `
            <h2>অর্ডার ও ডেলিভারি</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি অর্ডার করেছি।</td><td>I have ordered.</td></tr>
                <tr><td>ডেলিভারি চার্জ কত?</td><td>What is delivery charge?</td></tr>
                <tr><td>কখন পাব?</td><td>When will I get it?</td></tr>
                <tr><td>স্টকে নেই।</td><td>Out of stock.</td></tr>
            </table>
        `
    },
    {
        title: "৩৬. রাজনীতি (Politics Basics)",
        content: `
            <h2>রাজনীতি নিয়ে কথা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>কোন দল সমর্থন করেন?</td><td>Which party do you support?</td></tr>
                <tr><td>রাজনীতি নোংরা খেলা।</td><td>Politics is a dirty game.</td></tr>
                <tr><td>সরকার ভালো করছে।</td><td>Government is doing well.</td></tr>
                <tr><td>দেশের অবস্থা ভালো না।</td><td>Country's situation is not good.</td></tr>
            </table>
        `
    },
    {
        title: "৩৭. নির্বাচন (Election)",
        content: `
            <h2>ভোট ও নির্বাচন</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>সামনে নির্বাচন।</td><td>Election is ahead.</td></tr>
                <tr><td>ভোট দেওয়া আমার অধিকার।</td><td>Voting is my right.</td></tr>
                <tr><td>কে জিতেছে?</td><td>Who won?</td></tr>
                <tr><td>নির্বাচন সুষ্ঠু হয়েছে।</td><td>Election was fair.</td></tr>
            </table>
                    `
    },
    {
        title: "৩৮. মিছিল (Procession)",
        content: `
            <h2>আন্দোলন ও মিটিং</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আজ হরতাল।</td><td>Today is strike.</td></tr>
                <tr><td>রাস্তা বন্ধ।</td><td>Road is blocked.</td></tr>
                <tr><td>স্লোগান দিন।</td><td>Give slogans.</td></tr>
                <tr><td>আমরা বিচার চাই।</td><td>We want justice.</td></tr>
            </table>
        `
    },
    {
        title: "৩৯. সমস্যা (Issues)",
        content: `
            <h2>সামাজিক সমস্যা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>দুর্নীতি বড় সমস্যা।</td><td>Corruption is a big problem.</td></tr>
                <tr><td>জিনিসপত্রের দাম বাড়ছে।</td><td>Prices are rising.</td></tr>
                <tr><td>বেকারত্ব বাড়ছে।</td><td>Unemployment is increasing.</td></tr>
            </table>
        `
    },
    {
        title: "৪০. ভাষণ (Speech)",
        content: `
            <h2>বক্তৃতা দেওয়া</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>ভদ্রমহিলা ও মহোদয়গণ।</td><td>Ladies and gentlemen.</td></tr>
                <tr><td>আমাকে কিছু বলতে দিন।</td><td>Let me say something.</td></tr>
                <tr><td>ধন্যবাদ সবাইকে।</td><td>Thank you all.</td></tr>
                <tr><td>জয় বাংলা।</td><td>Victory to Bengal.</td></tr>
            </table>
        `
    },
    {
        title: "৪১. ব্যাংক (Banking)",
        content: `
            <h2>টাকা পয়সা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>অ্যাকাউন্ট খুলতে চাই।</td><td>Want to open an account.</td></tr>
                <tr><td>টাকা তুলব।</td><td>Will withdraw money.</td></tr>
                <tr><td>এটিএম কোথায়?</td><td>Where is ATM?</td></tr>
                <tr><td>ব্যালেন্স কত?</td><td>What is the balance?</td></tr>
            </table>
        `
    },
    {
        title: "৪২. হাসপাতাল (Hospital)",
        content: `
            <h2>ডাক্তার ও রোগী</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>সমস্যা কী?</td><td>What is the problem?</td></tr>
                <tr><td>জ্বর ও কাশি।</td><td>Fever and cough.</td></tr>
                <tr><td>ওষুধ নিন।</td><td>Take medicine.</td></tr>
                <tr><td>বিশ্রাম নিন।</td><td>Take rest.</td></tr>
            </table>
        `
    },
    {
        title: "৪৩. থানা (Police)",
        content: `
            <h2>পুলিশ ও অভিযোগ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>জিডি করতে চাই।</td><td>Want to file a GD.</td></tr>
                <tr><td>ফোন চুরি হয়েছে।</td><td>Phone stolen.</td></tr>
                <tr><td>পুলিশ ডাকুন।</td><td>Call the police.</td></tr>
                <tr><td>সাহায্য করুন।</td><td>Please help.</td></tr>
            </table>
        `
    },
    {
        title: "৪৪. হোটেল (Hotel)",
        content: `
            <h2>হোটেল বুকিং</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>রুম খালি আছে?</td><td>Any room available?</td></tr>
                <tr><td>ভাড়া কত?</td><td>What is the rent?</td></tr>
                <tr><td>এসি রুম চাই।</td><td>Need AC room.</td></tr>
                <tr><td>চেক আউট কখন?</td><td>When is check out?</td></tr>
            </table>
        `
    },
    {
        title: "৪৫. বাসা ভাড়া (Rent)",
        content: `
            <h2>বাসা খোঁজা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>টু-লেট।</td><td>To-Let.</td></tr>
                <tr><td>বাসা খুঁজছি।</td><td>Looking for a house.</td></tr>
                <tr><td>ভাড়া কত?</td><td>What is the rent?</td></tr>
                <tr><td>কয়টি রুম?</td><td>How many rooms?</td></tr>
            </table>
        `
    },
    {
        title: "৪৬. রান্নাঘর (Kitchen)",
        content: `
            <h2>রান্না বান্না</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>কী রান্না করছ?</td><td>What are you cooking?</td></tr>
                <tr><td>লবণ কম।</td><td>Less salt.</td></tr>
                <tr><td>চা বানাও।</td><td>Make tea.</td></tr>
                <tr><td>আগুন জ্বালাও।</td><td>Light the fire.</td></tr>
            </table>
        `
    },
    {
        title: "৪৭. খেলাধুলা (Sports)",
        content: `
            <h2>খেলার মাঠ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আজ খেলা আছে।</td><td>Match today.</td></tr>
                <tr><td>স্কোর কত?</td><td>What is the score?</td></tr>
                <tr><td>বাংলাদেশ জিতেছে।</td><td>Bangladesh won.</td></tr>
                <tr><td>গোল!</td><td>Goal!</td></tr>
            </table>
        `
    },
    {
        title: "৪৮. শখ (Hobbies)",
        content: `
            <h2>অবসর সময়</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>তোমার শখ কী?</td><td>What is your hobby?</td></tr>
                <tr><td>বই পড়তে ভালোবাসি।</td><td>Love reading books.</td></tr>
                <tr><td>বাগান করা।</td><td>Gardening.</td></tr>
                <tr><td>মুভি দেখি।</td><td>Watch movies.</td></tr>
            </table>
        `
    },
    {
        title: "৪৯. ধর্ম (Religion)",
        content: `
            <h2>প্রার্থনা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আল্লাহ এক।</td><td>Allah is one.</td></tr>
                <tr><td>নামাজ পড়ো।</td><td>Say prayer.</td></tr>
                <tr><td>দোয়া করো।</td><td>Pray for me.</td></tr>
                <tr><td>সত্য বল।</td><td>Speak truth.</td></tr>
            </table>
        `
    },
    {
        title: "৫০. বিয়ে (Wedding)",
        content: `
            <h2>বিয়ের অনুষ্ঠান</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>শুভ বিবাহ।</td><td>Happy Wedding.</td></tr>
                <tr><td>দাওয়াত দিও।</td><td>Invite me.</td></tr>
                <tr><td>খাবার কখন?</td><td>When is food?</td></tr>
                <tr><td>সুখী হও।</td><td>Be happy.</td></tr>
            </table>
        `
    },
    {
        title: "৫১. প্রেম (Love)",
        content: `
            <h2>রোমান্টিক</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>তোমাকে পছন্দ করি।</td><td>I like you.</td></tr>
                <tr><td>তুমি খুব সুন্দর।</td><td>You are beautiful.</td></tr>
                <tr><td>ভালোবাসি।</td><td>I love you.</td></tr>
                <tr><td>বিয়ে করবে?</td><td>Will you marry me?</td></tr>
            </table>
                    `
    },
    {
        title: "৫২. ব্রেকআপ (Breakup)",
        content: `
            <h2>সম্পর্কচ্ছেদ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>সব শেষ।</td><td>It's over.</td></tr>
                <tr><td>ঘৃণা করি।</td><td>I hate you.</td></tr>
                <tr><td>ভুলে যাও।</td><td>Forget me.</td></tr>
                <tr><td>ফোন দিবি না।</td><td>Don't call.</td></tr>
            </table>
        `
    },
    {
        title: "৫৩. সান্ত্বনা (Consolation)",
        content: `
            <h2>পাশে থাকা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>কেঁদো না।</td><td>Don't cry.</td></tr>
                <tr><td>সব ঠিক হবে।</td><td>Everything will be fine.</td></tr>
                <tr><td>ধৈর্য ধরো।</td><td>Have patience.</td></tr>
                <tr><td>শক্ত হও।</td><td>Be strong.</td></tr>
            </table>
        `
    },
    {
        title: "৫৪. উপদেশ (Advice)",
        content: `
            <h2>পরামর্শ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>ধূমপান ছাড়ো।</td><td>Quit smoking.</td></tr>
                <tr><td>সকালে ওঠো।</td><td>Wake up early.</td></tr>
                <tr><td>টাকা জমাও।</td><td>Save money.</td></tr>
                <tr><td>সময়ের মূল্য দাও।</td><td>Value time.</td></tr>
            </table>
        `
    },
    {
        title: "৫৫. প্রশংসা (Compliments)",
        content: `
            <h2>প্রশংসা করা</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>ভালো কাজ।</td><td>Good job.</td></tr>
                <tr><td>অসাধারণ!</td><td>Excellent!</td></tr>
                <tr><td>সুন্দর লাগছে।</td><td>Looking good.</td></tr>
                <tr><td>চালিয়ে যাও।</td><td>Keep it up.</td></tr>
            </table>
        `
    },
    {
        title: "৫৬. অভিযোগ (Complaining)",
        content: `
            <h2>বিরক্তি</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>সন্তুষ্ট নই।</td><td>Not satisfied.</td></tr>
                <tr><td>সার্ভিস খারাপ।</td><td>Bad service.</td></tr>
                <tr><td>কাজ করছে না।</td><td>Not working.</td></tr>
                <tr><td>বিরক্তিকর।</td><td>Annoying.</td></tr>
            </table>
        `
    },
    {
        title: "৫৭. বিস্ময় (Exclamation)",
        content: `
            <h2>অবাক হওয়া</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>হায় আল্লাহ!</td><td>Oh my God!</td></tr>
                <tr><td>কী সুন্দর!</td><td>How beautiful!</td></tr>
                <tr><td>অবিশ্বাস্য!</td><td>Unbelievable!</td></tr>
                <tr><td>চুপ!</td><td>Hush!</td></tr>
            </table>
        `
    },
    {
        title: "৫৮. ক্ষমা (Apology)",
        content: `
            <h2>দুঃখ প্রকাশ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি দুঃখিত।</td><td>I am sorry.</td></tr>
                <tr><td>ক্ষমা করুন।</td><td>Forgive me.</td></tr>
                <tr><td>আমার ভুল।</td><td>My mistake.</td></tr>
                <tr><td>আর হবে না।</td><td>Won't happen again.</td></tr>
            </table>
        `
    },
    {
        title: "৫৯. বিদায় (Farewell)",
        content: `
            <h2>বিদায়ের সময়</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>ভালো থেকো।</td><td>Take care.</td></tr>
                <tr><td>দেখা হবে।</td><td>See you.</td></tr>
                <tr><td>যোগাযোগ রেখো।</td><td>Keep in touch.</td></tr>
                <tr><td>শুভ রাত্রি।</td><td>Good night.</td></tr>
            </table>
        `
    },
    {
        title: "৬০. সাক্ষাৎকার (Interview Q&A)",
        content: `
            <h2>সাধারণ প্রশ্ন</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>শখ কী?</td><td>What is your hobby?</td></tr>
                <tr><td>লক্ষ্য কী?</td><td>What is your aim?</td></tr>
                <tr><td>প্রিয় খাবার?</td><td>Favorite food?</td></tr>
                <tr><td>আদর্শ কে?</td><td>Who is idol?</td></tr>
            </table>
        `
    },
    {
        title: "৬১. বিবিধ ১ (Misc 1)",
        content: `
            <h2>মিশ্র বাক্য</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>মনে নেই।</td><td>Don't remember.</td></tr>
                <tr><td>আলো জ্বালাও।</td><td>Light on.</td></tr>
                <tr><td>জুতা খোলো।</td><td>Take off shoes.</td></tr>
                <tr><td>ব্যাপার না।</td><td>Doesn't matter.</td></tr>
            </table>
        `
    },
    {
        title: "৬২. বিবিধ ২ (Misc 2)",
        content: `
            <h2>মিশ্র বাক্য</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>সাহস কত!</td><td>How dare you!</td></tr>
                <tr><td>লজ্জা করে না?</td><td>No shame?</td></tr>
                <tr><td>প্রতারক।</td><td>Cheater.</td></tr>
                <tr><td>চুপ থাক।</td><td>Keep quiet.</td></tr>
            </table>
        `
    },
    {
        title: "৬৩. প্রবাদ ১ (Proverbs 1)",
        content: `
            <h2>জনপ্রিয় প্রবাদ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>অতি লোভে তাঁতি নষ্ট।</td><td>Grasp all, lose all.</td></tr>
                <tr><td>একতাই বল।</td><td>Unity is strength.</td></tr>
                <tr><td>ইচ্ছা থাকলে উপায় হয়।</td><td>Where there is a will, there is a way.</td></tr>
            </table>
        `
    },
    {
        title: "৬৪. প্রবাদ ২ (Proverbs 2)",
        content: `
            <h2>জনপ্রিয় প্রবাদ</h2>
            <table border="1">
                <tr><th>বাংলা</th><th>English</th></tr>
                <tr><td>মানুষ মাত্রই ভুল।</td><td>To err is human.</td></tr>
                <tr><td>যেমন কর্ম তেমন ফল।</td><td>Tit for tat.</td></tr>
                <tr><td>নাই মামার চেয়ে কানা মামা ভালো।</td><td>Something is better than nothing.</td></tr>
            </table>
        `
    },
    {
        title: "৬৫. লেখক পরিচিতি ও সমাপ্তি", // অথবা ২০ নম্বর অধ্যায়, আপনার ক্রম অনুযায়ী
        content: `
            <h2>ধন্যবাদান্তে</h2>
            <div style="text-align:center;">
                
                <img src="https://raw.githubusercontent.com/economist-bd/Spoken-English-Book/main/images/author.jpg" 
                     alt="Author Image" 
                     style="width:100%; max-width:300px; border-radius:10px; margin: 20px auto; display:block; border: 2px solid #ddd;">

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
            </div>
            
            <p style="text-align:center; margin-top:30px;">
                এই অ্যাপটি ভালো লাগলে বন্ধুদের সাথে শেয়ার করুন!
            </p>
        `
    },
{
 title: '✨ সম্পূরক: গুরুত্বপূর্ণ Proverbs (প্রবাদ)',
 content: `<h2>আরো প্রবাদ ও অর্থ</h2><div class="rule-box">
  <p>Honesty is the best policy. — সততাই সর্বোত্তম নীতি।<br>
  Time and tide wait for none. — সময় ও স্রোত কারো জন্য অপেক্ষা করে না।<br>
  A friend in need is a friend indeed. — বিপদের বন্ধুই প্রকৃত বন্ধু।<br>
  Knowledge is power. — জ্ঞানই শক্তি।<br>
  Where there is a will, there is a way. — ইচ্ছা থাকলে উপায় হয়।<br>
  Slow and steady wins the race. — ধীরে-সুস্থে এগোলেই জয় আসে।</p></div>`
},
{
 title: '✨ সম্পূরক: Final Book অনুশীলনী',
 content: `<h2>✏️ অনুশীলনী (উত্তরসহ)</h2><p>আগে নিজে চেষ্টা করুন, তারপর উত্তর মিলিয়ে নিন।</p><ol><li>“সততাই সর্বোত্তম নীতি” ইংরেজিতে?<br><strong>উত্তর:</strong> Honesty is the best policy.</li><li>“জ্ঞানই শক্তি” ইংরেজিতে?<br><strong>উত্তর:</strong> Knowledge is power.</li><li>“বিপদের বন্ধুই প্রকৃত বন্ধু” ইংরেজিতে?<br><strong>উত্তর:</strong> A friend in need is a friend indeed.</li></ol>`
}
];
