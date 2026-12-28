const bookData = [
    {
        title: "🏠 হোম ও বোর্ড নির্বাচন (Home)",
        content: `
            <div style="text-align:center; padding: 20px; font-family: 'Hind Siliguri', sans-serif;">
                <h1 style="color:#2E86DE;">এইচএসসি প্রশ্নব্যাংক ২০২৫</h1>
                <p style="font-size:1.1rem; color:#555;">সকল বোর্ডের সৃজনশীল ও বহুনির্বাচনি প্রশ্ন</p>
                
                

                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:15px; margin-top:30px;">
                    <button class="primary-btn" onclick="loadChapterByIndex(1)" style="background:#0984e3; border-radius: 10px;">
                        🏛️ ঢাকা বোর্ড
                    </button>
                    
                    <button class="primary-btn" onclick="loadChapterByIndex(4)" style="background:#00b894; border-radius: 10px;">
                        🥭 রাজশাহী বোর্ড
                    </button>
                    
                    <button class="primary-btn" onclick="loadChapterByIndex(7)" style="background:#e17055; border-radius: 10px;">
                        🏺 কুমিল্লা বোর্ড
                    </button>
                    
                    <button class="primary-btn" onclick="loadChapterByIndex(10)" style="background:#6c5ce7; border-radius: 10px;">
                        🌊 চট্টগ্রাম বোর্ড
                    </button>

                    <button class="primary-btn" onclick="loadChapterByIndex(13)" style="background:#d63031; border-radius: 10px;">
                        🌾 অন্যান্য বোর্ড
                    </button>
                    
                    <button class="primary-btn" onclick="loadChapterByIndex(14)" style="background:#fdcb6e; color:#333; border-radius: 10px;">
                        💡 স্পেশাল সাজেশন
                    </button>
                </div>
                
                <p style="margin-top:20px; font-size:0.9rem; color:#888;">বোর্ড নির্বাচন করুন অথবা মেনু থেকে বিষয় খুঁজুন।</p>
            </div>
        `
    },

    // ==========================================
    // 🏛️ ঢাকা বোর্ড (Dhaka Board)
    // ==========================================
    {
        title: "১. ঢাকা বোর্ড: বাংলা ১ম পত্র (CQ)",
        content: `
            <div style="background:#fff; padding:20px; border-radius:10px; border:1px solid #ddd;">
                <h2 style="text-align:center; color:#2d3436;">এইচএসসি পরীক্ষা - ২০২৫</h2>
                <h3 style="text-align:center;">বিষয়: বাংলা ১ম পত্র</h3>
                <p style="text-align:center;"><strong>বোর্ড: ঢাকা | সময়: ২ ঘণ্টা ৩০ মিনিট | পূর্ণমান: ৭০</strong></p>
                <hr>

                <h4 style="background:#eee; padding:5px;">ক-বিভাগ (গদ্য)</h4>
                
                <p><strong>১. উদ্দীপক:</strong><br>
                রহিম সাহেব তার গ্রামের সাধারণ মানুষের উন্নতির জন্য একটি স্কুল প্রতিষ্ঠা করেন। কিন্তু গ্রামের মাতব্বররা তার এই কাজকে ভালো চোখে দেখেননি। তারা বিভিন্নভাবে রহিম সাহেবকে অপমান করতে থাকে। কিন্তু তিনি দমে যাননি।</p>
                
                <p><strong>প্রশ্ন:</strong><br>
                ক. 'অপরিচিতা' গল্পে অনুপমের আসল নাম কী? (১)<br>
                খ. "মানুষের মৃত্যু হলে তবুও মানব থেকে যায়" — ব্যাখ্যা কর। (২)<br>
                গ. উদ্দীপকের রহিম সাহেবের সাথে 'মাসি-পিসি' গল্পের সাদৃশ্য আলোচনা কর। (৩)<br>
                ঘ. "রহিম সাহেবের চেতনার মধ্যেই দেশপ্রেম নিহিত" — উক্তিটি বিশ্লেষণ কর। (৪)</p>

                <hr>
                
                <h4 style="background:#eee; padding:5px;">খ-বিভাগ (কবিতা)</h4>
                <p><strong>২. উদ্দীপক:</strong><br>
                <br>
                (এখানে কবিতার একটি অংশ থাকবে)</p>
                
                <p><strong>প্রশ্ন:</strong><br>
                ক. বিভীষণের প্রতি মেঘনাদ কবিতায় 'রাঘব' কে? (১)<br>
                খ. "এ কাল সমরে, নাহি চাহে প্রাণ" — বলতে কী বোঝানো হয়েছে? (২)</p>
            </div>
        `
    },
    {
        title: "২. ঢাকা বোর্ড: ইংরেজি ১ম পত্র",
        content: `
            <div style="background:#fff; padding:20px; border-radius:10px; border:1px solid #ddd;">
                <h2 style="text-align:center; color:#2d3436;">HSC Examination - 2025</h2>
                <h3 style="text-align:center;">Subject: English 1st Paper</h3>
                <p style="text-align:center;"><strong>Board: Dhaka | Time: 3 Hours | Marks: 100</strong></p>
                <hr>

                <h3>Part I: Reading (60 Marks)</h3>
                
                <p><strong>1. Read the passage and answer the questions A and B.</strong></p>
                <div style="background:#f9f9f9; padding:15px; border-left:4px solid #0984e3; margin-bottom:15px;">
                    "Kuakata, locally known as Sagar Kanya (Daughter of the Sea) is a rare scenic spot located on the southernmost tip of Bangladesh..."
                </div>

                <p><strong>A. Choose the correct answer from the alternatives:</strong> (1x5=5)</p>
                <p>(a) The word 'scenic' refers to — <br> 
                i) ugly ii) charming iii) dull iv) plain</p>
                
                <p>(b) Kuakata is located in — <br>
                i) Khulna ii) Barisal iii) Patuakhali iv) Latachapli</p>

                <p><strong>B. Answer the following questions:</strong> (3x5=15)</p>
                <ul>
                    <li>(a) Why is Kuakata called 'Sagar Kanya'?</li>
                    <li>(b) What makes Kuakata a unique tourist spot?</li>
                    <li>(c) Describe the sunrise and sunset of Kuakata.</li>
                </ul>

                <hr>
                <h3>Part II: Guided Writing (40 Marks)</h3>
                <p><strong>3. Write a paragraph on 'Climate Change' based on the following questions.</strong> (15)</p>
            </div>
        `
    },
    {
        title: "৩. ঢাকা বোর্ড: তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
        content: `
            <div style="background:#fff; padding:20px; border-radius:10px; border:1px solid #ddd;">
                <h2 style="text-align:center; color:#2d3436;">এইচএসসি পরীক্ষা - ২০২৫</h2>
                <h3 style="text-align:center;">বিষয়: আইসিটি (ICT)</h3>
                <p style="text-align:center;"><strong>বোর্ড: ঢাকা | বিষয় কোড: ২৭৫</strong></p>
                <hr>

                <h4 style="background:#eee; padding:5px;">সৃজনশীল প্রশ্ন (যেকোনো ৫টি)</h4>
                
                <p><strong>১. উদ্দীপক:</strong><br>
                মি. 'X' তার অফিসের সব কম্পিউটারকে একটি মূল কম্পিউটারের সাথে যুক্ত করলেন। কিন্তু সমস্যা হলো মূল কম্পিউটার নষ্ট হলে পুরো নেটওয়ার্ক অচল হয়ে যায়। পরে তিনি টপোলজি পরিবর্তন করলেন।</p>
                
                <div style="text-align:center; margin:20px 0;">
                    

[Image of star_topology]

                </div>

                <p><strong>প্রশ্ন:</strong><br>
                ক. ব্যান্ডউইথ কী? (১)<br>
                খ. ক্লাউড কম্পিউটিং সুবিধাজনক কেন? (২)<br>
                গ. উদ্দীপকে উল্লিখিত প্রথম নেটওয়ার্ক টপোলজিটি ব্যাখ্যা কর। (৩)<br>
                ঘ. মি. 'X' এর পরিবর্তিত টপোলজিটি বেশি সুবিধাজনক ছিল কি? বিশ্লেষণ কর। (৪)</p>

                <hr>
                <p><strong>২. উদ্দীপক (C-Programming):</strong><br>
                <code>
                #include &lt;stdio.h&gt;<br>
                main() {<br>
                   int i;<br>
                   for(i=1; i<=10; i++)<br>
                   printf("ICT Exam 2025");<br>
                }
                </code>
                </p>
                <p>গ. উদ্দীপকের প্রোগ্রামটি 'Do-While' লুপ ব্যবহার করে লেখ। (৩)</p>
            </div>
        `
    },

    // ==========================================
    // 🥭 রাজশাহী বোর্ড (Rajshahi Board)
    // ==========================================
    {
        title: "৪. রাজশাহী বোর্ড: বাংলা ১ম পত্র",
        content: `
            <div style="background:#fff; padding:20px;">
                <h2 style="text-align:center;">রাজশাহী বোর্ড - ২০২৫</h2>
                <h3 style="text-align:center;">বাংলা ১ম পত্র</h3>
                <hr>
                
                <p><strong>১. উদ্দীপক:</strong><br>
                "বিদ্রোহী" কবিতার আলোকে উদ্দীপকটি তৈরি করা হয়েছে। (এখানে উদ্দীপক থাকবে)</p>
                
                <p><strong>প্রশ্ন:</strong><br>
                ক. 'সোনার তরী' কবিতায় মাঝির পরনে কী ছিল? (১)<br>
                খ. "এসেছে কি জোয়ার দুয়ারে?" — ব্যাখ্যা কর। (২)<br>
                গ. উদ্দীপকের ভাবার্থের সাথে 'বিদ্রোহী' কবিতার সাদৃশ্য দেখাও। (৩)<br>
                ঘ. উদ্দীপকটি কবির চেতনার খণ্ডাংশ মাত্র — মন্তব্যটি যাচাই কর। (৪)</p>
            </div>
        `
    },
    {
        title: "৫. রাজশাহী বোর্ড: ইংরেজি ২য় পত্র",
        content: `
            <div style="background:#fff; padding:20px;">
                <h2 style="text-align:center;">Rajshahi Board - 2025</h2>
                <h3 style="text-align:center;">English 2nd Paper</h3>
                <hr>
                
                <p><strong>1. Fill in the blanks with suitable prepositions:</strong> (0.5x10=5)</p>
                <p>Trees are very useful (a)___ man. They present us (b)___ oxygen. We cannot live (c)___ oxygen...</p>
                
                <p><strong>2. Complete the sentences with suitable phrases/words:</strong></p>
                <p>(a) He acts ___ he were mad.<br>
                (b) It is raining. We ___ stay at home.</p>
                
                <p><strong>3. Write an application to the Principal for a seat in the college hostel.</strong></p>
            </div>
        `
    },
    {
        title: "৬. রাজশাহী বোর্ড: আইসিটি",
        content: `
            <div style="background:#fff; padding:20px;">
                <h2 style="text-align:center;">রাজশাহী বোর্ড - আইসিটি</h2>
                <hr>
                
                <p><strong>১. উদ্দীপক:</strong><br>
                দৃশ্যকল্প-১: কলেজে ফিঙ্গারপ্রিন্ট দিয়ে হাজিরা নেওয়া হয়।<br>
                দৃশ্যকল্প-২: ল্যাবে জিন প্রকৌশল নিয়ে গবেষণা করা হচ্ছে।</p>
                
                <p><strong>প্রশ্ন:</strong><br>
                ক. ক্রায়োসার্জারি কী? (১)<br>
                খ. ডেটা ট্রান্সমিশন মোড ব্যাখ্যা কর। (২)<br>
                গ. দৃশ্যকল্প-১ এ ব্যবহৃত প্রযুক্তিটি ব্যাখ্যা কর। (৩)<br>
                ঘ. মানবকল্যাণে দৃশ্যকল্প-২ এর প্রযুক্তির ভূমিকা বিশ্লেষণ কর। (৪)</p>
            </div>
        `
    },

    // ==========================================
    // 🏺 কুমিল্লা বোর্ড (Comilla Board)
    // ==========================================
    {
        title: "৭. কুমিল্লা বোর্ড: পদার্থবিজ্ঞান ১ম পত্র",
        content: `
            <div style="background:#fff; padding:20px;">
                <h2 style="text-align:center;">কুমিল্লা বোর্ড - ২০২৫</h2>
                <h3 style="text-align:center;">পদার্থবিজ্ঞান ১ম পত্র</h3>
                <hr>
                
                <p><strong>১. উদ্দীপক:</strong><br>
                একটি ভেক্টর <strong>A = 3i + 2j - k</strong> এবং অপরটি <strong>B = i - 4j + 2k</strong>।</p>
                
                <p><strong>প্রশ্ন:</strong><br>
                ক. নাল ভেক্টর কী? (১)<br>
                খ. সামান্তরিক সূত্রটি ব্যাখ্যা কর। (২)<br>
                গ. উদ্দীপকের ভেক্টর দুটির মধ্যবর্তী কোণ নির্ণয় কর। (৩)<br>
                ঘ. ভেক্টর দুটি পরস্পর লম্ব হবে কি না? গাণিতিকভাবে যাচাই কর। (৪)</p>
            </div>
        `
    },
    {
        title: "৮. কুমিল্লা বোর্ড: রসায়ন ১ম পত্র",
        content: `
            <div style="background:#fff; padding:20px;">
                <h2 style="text-align:center;">কুমিল্লা বোর্ড - ২০২৫</h2>
                <h3 style="text-align:center;">রসায়ন ১ম পত্র</h3>
                <hr>
                
                <p><strong>১. উদ্দীপক:</strong><br>
                মৌল A (পারমাণবিক সংখ্যা ১১) এবং মৌল B (পারমাণবিক সংখ্যা ১৭)।</p>
                
                <p><strong>প্রশ্ন:</strong><br>
                ক. হুন্ডের নীতি কী? (১)<br>
                খ. অবস্থান্তর মৌল বলতে কী বোঝ? (২)<br>
                গ. A ও B মৌল দ্বারা গঠিত যৌগের বন্ধন প্রকৃতি ব্যাখ্যা কর। (৩)<br>
                ঘ. মৌল দুটির আয়নীকরণ শক্তির তুলনা কর। (৪)</p>
            </div>
        `
    },
    {
        title: "৯. কুমিল্লা বোর্ড: জীববিজ্ঞান ১ম পত্র",
        content: `
            <div style="background:#fff; padding:20px;">
                <h2 style="text-align:center;">কুমিল্লা বোর্ড - জীববিজ্ঞান</h2>
                <p><strong>উদ্দীপক:</strong> কোষ বিভাজনের একটি ধাপে ক্রোমোজোমগুলো বিষুবীয় অঞ্চলে বিন্যস্ত থাকে।</p>
                <p>গ. উদ্দীপকের ধাপটি চিহ্নিত চিত্রসহ বর্ণনা কর।</p>
                
                

[Image of cell_division_metaphase]

            </div>
        `
    },

    // ==========================================
    // 🌊 চট্টগ্রাম বোর্ড (Chittagong Board)
    // ==========================================
    {
        title: "১০. চট্টগ্রাম বোর্ড: হিসাববিজ্ঞান ১ম পত্র",
        content: `
            <div style="background:#fff; padding:20px;">
                <h2 style="text-align:center;">চট্টগ্রাম বোর্ড - ২০২৫</h2>
                <h3 style="text-align:center;">হিসাববিজ্ঞান ১ম পত্র</h3>
                <hr>
                <p><strong>১. রেওয়ামিল প্রস্তুতকরণ:</strong><br>
                নিচের খতিয়ান উদ্বৃত্তগুলো হতে রেওয়ামিল প্রস্তুত কর:<br>
                মূলধন - ১,০০,০০০, আসবাবপত্র - ৫০,০০০, ক্রয় - ৩০,০০০...</p>
                <p>গ. শুদ্ধ রেওয়ামিল তৈরি কর।</p>
            </div>
        `
    },
    {
        title: "১১. চট্টগ্রাম বোর্ড: ফিন্যান্স ও ব্যাংকিং",
        content: `
            <div style="background:#fff; padding:20px;">
                <h2 style="text-align:center;">চট্টগ্রাম বোর্ড - ফিন্যান্স</h2>
                <p><strong>প্রশ্ন:</strong> অর্থের সময়মূল্য বলতে কী বোঝ? চক্রবৃদ্ধি সুদের সুবিধা আলোচনা কর।</p>
            </div>
        `
    },
    {
        title: "১২. চট্টগ্রাম বোর্ড: অর্থনীতি ১ম পত্র",
        content: `
            <div style="background:#fff; padding:20px;">
                <h2 style="text-align:center;">চট্টগ্রাম বোর্ড - অর্থনীতি</h2>
                <p><strong>উদ্দীপক:</strong> বাজারে আলুর দাম বাড়লে চাহিদা কমে, আবার দাম কমলে চাহিদা বাড়ে।</p>
                
                

[Image of demand_curve]

                
                <p>গ. উদ্দীপকের আলোকে চাহিদা রেখা অঙ্কন কর।</p>
            </div>
        `
    },

    // ==========================================
    // অন্যান্য বোর্ড ও সাজেশন
    // ==========================================
    {
        title: "১৩. অন্যান্য বোর্ড (সিলেট, যশোর, বরিশাল, দিনাজপুর)",
        content: `
            <div style="text-align:center; padding:20px;">
                <h2>অন্যান্য বোর্ডের প্রশ্নসমূহ</h2>
                <p>সিলেট, যশোর, বরিশাল, দিনাজপুর, মাদ্রাসা ও কারিগরি বোর্ডের প্রশ্নের প্রস্তুতি গাইড সম্পূরক পাঠে দেওয়া হলো।</p>
                
                <div style="text-align:left; margin-top:20px;">
                    <h3>সিলেট বোর্ড:</h3>
                    <ul><li>বাংলা ১ম পত্র (প্রস্তুতি গাইডসহ — সম্পূরক পাঠে দেখুন)</li><li>ইংরেজি ১ম পত্র (প্রস্তুতি গাইডসহ — সম্পূরক পাঠে দেখুন)</li></ul>
                    
                    <h3>যশোর বোর্ড:</h3>
                    <ul><li>তথ্য ও যোগাযোগ প্রযুক্তি (প্রস্তুতি গাইডসহ — সম্পূরক পাঠে দেখুন)</li></ul>
                </div>
            </div>
        `
    },
    {
        title: "১৪. 💡 স্পেশাল সাজেশন (All Boards)",
        content: `
            <div style="background:#fff9c4; padding:20px; border-radius:10px;">
                <h2 style="text-align:center; color:#d35400;">🔥 এইচএসসি ২০২৫ ফাইনাল সাজেশন</h2>
                
                <h3>বাংলা ১ম পত্র (গদ্য):</h3>
                <ul>
                    <li>অপরিচিতা (খুব গুরুত্বপূর্ণ)</li>
                    <li>বায়ান্নর দিনগুলি</li>
                    <li>রেইনকোট</li>
                </ul>

                <h3>ইংরেজি ২য় পত্র (Grammar):</h3>
                <ul>
                    <li>Right form of verbs (Board Questions 2019-2023)</li>
                    <li>Narration (Practice Board Questions)</li>
                    <li>Modifiers</li>
                </ul>

                <h3>আইসিটি:</h3>
                <ul>
                    <li>অধ্যায় ৩: সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস (লজিক গেট মাস্ট)</li>
                    <li>অধ্যায় ৪: HTML (টেবিল ও হাইপারলিংক)</li>
                    <li>অধ্যায় ৫: সি-প্রোগ্রামিং (লুপ ও কন্ডিশন)</li>
                </ul>
            </div>
        `
    },
    {
        title: "১৫. লেখক ও কৃতজ্ঞতা স্বীকার",
        content: `
            <h2>ধন্যবাদান্তে</h2>
            <div style="text-align:center;">
                

[Image of author]

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
                
                <div style="margin-top:20px; padding:10px; background:#f1f1f1; border-radius:5px;">
                    <small>দ্রষ্টব্য: এটি একটি মডেল প্রশ্নব্যাংক। আসল বোর্ড প্রশ্ন পরীক্ষার পর এখানে আপডেট করা হবে।</small>
                </div>
            </div>
        `
    },
    {
        title: "১. কুশল বিনিময় (Greetings & Introduction)",
        content: `
            <h2>পরিচিতি ও সম্ভাষণ</h2>
            <p>কারো সাথে দেখা হলে বা কথা শুরু করতে এই বাক্যগুলো লাগে।</p>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>শুভ সকাল।</td><td>Good morning.</td></tr>
                <tr><td>শুভ বিকেল।</td><td>Good afternoon.</td></tr>
                <tr><td>শুভ সন্ধ্যা।</td><td>Good evening.</td></tr>
                <tr><td>কেমন আছেন?</td><td>How are you?</td></tr>
                <tr><td>আমি ভালো আছি।</td><td>I am fine.</td></tr>
                <tr><td>দিনকাল কেমন যাচ্ছে?</td><td>How is it going?</td></tr>
                <tr><td>আপনার সাথে দেখা করে ভালো লাগল।</td><td>Nice to meet you.</td></tr>
                <tr><td>অনেক দিন দেখা নেই।</td><td>Long time no see.</td></tr>
                <tr><td>বাড়ির সবাই কেমন আছে?</td><td>How is your family?</td></tr>
                <tr><td>সবাই ভালো আছে।</td><td>Everyone is fine.</td></tr>
                <tr><td>আপনার নাম কী?</td><td>What is your name?</td></tr>
                <tr><td>আমার নাম রহিম।</td><td>My name is Rahim.</td></tr>
                <tr><td>আপনি কী করেন?</td><td>What do you do?</td></tr>
                <tr><td>আমি একজন ছাত্র।</td><td>I am a student.</td></tr>
                <tr><td>আপনি কোথা থেকে এসেছেন?</td><td>Where are you from?</td></tr>
                <tr><td>আমি ঢাকা থেকে এসেছি।</td><td>I am from Dhaka.</td></tr>
                <tr><td>আপনার বয়স কত?</td><td>How old are you?</td></tr>
                <tr><td>পরে দেখা হবে।</td><td>See you later.</td></tr>
                <tr><td>বিদায়।</td><td>Goodbye.</td></tr>
                <tr><td>ভালো থাকবেন।</td><td>Take care.</td></tr>
                <tr><td>যোগাযোগ রেখো।</td><td>Keep in touch.</td></tr>
                <tr><td>আবার দেখা হবে।</td><td>See you again.</td></tr>
                <tr><td>শুভ রাত্রি।</td><td>Good night.</td></tr>
                <tr><td>আপনার দিনটি শুভ হোক।</td><td>Have a nice day.</td></tr>
                <tr><td>মাফ করবেন (মনোযোগ আকর্ষণ)।</td><td>Excuse me.</td></tr>
                <tr><td>স্বাগতম।</td><td>Welcome.</td></tr>
                <tr><td>ধন্যবাদ।</td><td>Thank you.</td></tr>
                <tr><td>আপনাকেও ধন্যবাদ।</td><td>Same to you.</td></tr>
                <tr><td>কিছু মনে করবেন না।</td><td>Don't mind.</td></tr>
            </table>
        `
    },
    {
        title: "২. ছোট ছোট গুরুত্বপূর্ণ বাক্য (Short Phrases)",
        content: `
            <h2>দৈনন্দিন ছোট বাক্য</h2>
            <p>এক শব্দে বা দুই শব্দে মনের ভাব প্রকাশ।</p>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>অবশ্যই।</td><td>Of course.</td></tr>
                <tr><td>ঠিক আছে।</td><td>It's okay / All right.</td></tr>
                <tr><td>তাতে কি?</td><td>So what?</td></tr>
                <tr><td>শান্ত হও।</td><td>Calm down.</td></tr>
                <tr><td>চুপ কর।</td><td>Shut up.</td></tr>
                <tr><td>যথেষ্ট হয়েছে।</td><td>It's enough.</td></tr>
                <tr><td>আর কিছু?</td><td>Anything else?</td></tr>
                <tr><td>আর কিছু না।</td><td>Nothing else.</td></tr>
                <tr><td>কেন নয়?</td><td>Why not?</td></tr>
                <tr><td>কি খবর?</td><td>What's up?</td></tr>
                <tr><td>চিন্তা করো না।</td><td>Don't worry.</td></tr>
                <tr><td>তাড়াতাড়ি কর।</td><td>Hurry up.</td></tr>
                <tr><td>সাবধানে।</td><td>Be careful.</td></tr>
                <tr><td>এখনই।</td><td>Right now.</td></tr>
                <tr><td>যাই হোক।</td><td>By the way.</td></tr>
                <tr><td>আসলে।</td><td>Actually.</td></tr>
                <tr><td>চালিয়ে যাও।</td><td>Carry on.</td></tr>
                <tr><td>ওহ ঈশ্বর!</td><td>Oh my God!</td></tr>
                <tr><td>কি আপদ!</td><td>What a nuisance!</td></tr>
                <tr><td>কি লজ্জার কথা!</td><td>What a shame!</td></tr>
                <tr><td>সাবাশ!</td><td>Well done!</td></tr>
                <tr><td>সত্যি?</td><td>Really?</td></tr>
                <tr><td>আমিও।</td><td>Me too.</td></tr>
                <tr><td>একটুও না।</td><td>Not a bit.</td></tr>
                <tr><td>কখনই না।</td><td>Never.</td></tr>
                <tr><td>সম্ভবত।</td><td>Probably.</td></tr>
                <tr><td>এটা সুস্পষ্ট।</td><td>It's obvious.</td></tr>
                <tr><td>আমি অনুমান করছি।</td><td>I guess so.</td></tr>
                <tr><td>এটা চমৎকার।</td><td>That's fantastic.</td></tr>
                <tr><td>বাদ দাও।</td><td>Let it be.</td></tr>
                <tr><td>দূর হয়ে যাও।</td><td>Get lost.</td></tr>
                <tr><td>তৈরি হয়ে নাও।</td><td>Get ready.</td></tr>
                <tr><td>দেরি করো না।</td><td>Don't be late.</td></tr>
                <tr><td>ভুলে যাও।</td><td>Forget it.</td></tr>
            </table>
        `
    },
    {
        title: "৩. প্রশ্ন করা শিখুন (Common Questions)",
        content: `
            <h2>সচরাচর জিজ্ঞাসিত প্রশ্ন</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>এটা কি?</td><td>What is this?</td></tr>
                <tr><td>ওটা কি?</td><td>What is that?</td></tr>
                <tr><td>তুমি কী চাও?</td><td>What do you want?</td></tr>
                <tr><td>তুমি কী করছ?</td><td>What are you doing?</td></tr>
                <tr><td>তুমি কি নিশ্চিত?</td><td>Are you sure?</td></tr>
                <tr><td>তুমি কি তৈরি?</td><td>Are you ready?</td></tr>
                <tr><td>তুমি কি পাগল?</td><td>Are you mad?</td></tr>
                <tr><td>তুমি কি আসছ?</td><td>Are you coming?</td></tr>
                <tr><td>তুমি কি ওটা শুনেছ?</td><td>Did you hear that?</td></tr>
                <tr><td>সব ঠিক আছে তো?</td><td>Is everything okay?</td></tr>
                <tr><td>সমস্যাটা কী?</td><td>What is the problem?</td></tr>
                <tr><td>কয়টা বাজে?</td><td>What time is it?</td></tr>
                <tr><td>আজ কত তারিখ?</td><td>What's the date today?</td></tr>
                <tr><td>আজ কি বার?</td><td>What day is it today?</td></tr>
                <tr><td>বাথরুমটা কোথায়?</td><td>Where is the bathroom?</td></tr>
                <tr><td>তুমি কোথায় যাচ্ছ?</td><td>Where are you going?</td></tr>
                <tr><td>তুমি কোথায় থাক?</td><td>Where do you live?</td></tr>
                <tr><td>কেন জিজ্ঞাসা করছ?</td><td>Why do you ask?</td></tr>
                <tr><td>তুমি কি আমাকে সাহায্য করতে পার?</td><td>Can you help me?</td></tr>
                <tr><td>আমি কি ভিতরে আসতে পারি?</td><td>May I come in?</td></tr>
                <tr><td>আমি কি এটা নিতে পারি?</td><td>Can I take this?</td></tr>
                <tr><td>এটার দাম কত?</td><td>How much is this?</td></tr>
                <tr><td>তোমার কি খিদে পেয়েছে?</td><td>Are you hungry?</td></tr>
                <tr><td>তুমি কি ক্লান্ত?</td><td>Are you tired?</td></tr>
                <tr><td>তুমি কি ইংরেজি বলতে পার?</td><td>Do you speak English?</td></tr>
                <tr><td>তুমি কি আমাকে চেন?</td><td>Do you know me?</td></tr>
                <tr><td>তোমার বাবা কী করেন?</td><td>What does your father do?</td></tr>
                <tr><td>তুমি কখন আসবে?</td><td>When will you come?</td></tr>
                <tr><td>তুমি কেন কাঁদছ?</td><td>Why are you crying?</td></tr>
                <tr><td>তুমি কেন হাসছ?</td><td>Why are you laughing?</td></tr>
            </table>
        `
    },
    {
        title: "৪. আদেশ ও অনুরোধ (Commands & Requests)",
        content: `
            <h2>কাউকে কিছু করতে বলা</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>এখানে এসো।</td><td>Come here.</td></tr>
                <tr><td>ওখানে যাও।</td><td>Go there.</td></tr>
                <tr><td>বসো।</td><td>Sit down.</td></tr>
                <tr><td>দাঁড়াও।</td><td>Stand up.</td></tr>
                <tr><td>চুপ থাকো।</td><td>Keep quiet.</td></tr>
                <tr><td>দরজাটা খোলো।</td><td>Open the door.</td></tr>
                <tr><td>জানালাটা বন্ধ করো।</td><td>Close the window.</td></tr>
                <tr><td>ফ্যানটা চালু করো।</td><td>Switch on the fan.</td></tr>
                <tr><td>লাইটটা নেভাও।</td><td>Switch off the light.</td></tr>
                <tr><td>আমার কথা শোনো।</td><td>Listen to me.</td></tr>
                <tr><td>আমার দিকে তাকাও।</td><td>Look at me.</td></tr>
                <tr><td>এটা করো।</td><td>Do it.</td></tr>
                <tr><td>ওটা করো না।</td><td>Don't do that.</td></tr>
                <tr><td>আমাকে বিরক্ত করো না।</td><td>Don't disturb me.</td></tr>
                <tr><td>আমাকে একা থাকতে দাও।</td><td>Leave me alone.</td></tr>
                <tr><td>দয়া করে আমাকে সাহায্য করুন।</td><td>Please help me.</td></tr>
                <tr><td>দয়া করে আমাকে এক গ্লাস পানি দিন।</td><td>Please give me a glass of water.</td></tr>
                <tr><td>একটু অপেক্ষা করো।</td><td>Wait a minute.</td></tr>
                <tr><td>আমাকে দেখতে দাও।</td><td>Let me see.</td></tr>
                <tr><td>আমাকে যেতে দাও।</td><td>Let me go.</td></tr>
                <tr><td>তৈরি হও।</td><td>Get ready.</td></tr>
                <tr><td>পরিষ্কার করো।</td><td>Clean it.</td></tr>
                <tr><td>চেষ্টা করতে থাকো।</td><td>Keep trying.</td></tr>
                <tr><td>ভিতরে এসো।</td><td>Come in.</td></tr>
                <tr><td>বাইরে যাও।</td><td>Go out.</td></tr>
                <tr><td>মিথ্যা বলো না।</td><td>Don't tell a lie.</td></tr>
                <tr><td>চিৎকার করো না।</td><td>Don't shout.</td></tr>
                <tr><td>নড়াচড়া করো না।</td><td>Don't move.</td></tr>
                <tr><td>আমাকে বিশ্বাস করো।</td><td>Believe me.</td></tr>
                <tr><td>আমার হাত ধরো।</td><td>Hold my hand.</td></tr>
                <tr><td>আমাকে অনুসরণ করো।</td><td>Follow me.</td></tr>
            </table>
        `
    },
    {
        title: "৫. আবেগ ও অনুভূতি (Feelings & Emotions)",
        content: `
            <h2>মনের অবস্থা প্রকাশ</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি খুব খুশি।</td><td>I am very happy.</td></tr>
                <tr><td>আমি দুঃখিত।</td><td>I am sad / sorry.</td></tr>
                <tr><td>আমার ভয় করছে।</td><td>I am afraid.</td></tr>
                <tr><td>আমি চিন্তিত।</td><td>I am worried.</td></tr>
                <tr><td>আমি উত্তেজিত।</td><td>I am excited.</td></tr>
                <tr><td>আমি বিরক্ত।</td><td>I am annoyed.</td></tr>
                <tr><td>আমার ভালো লাগছে না।</td><td>I don't feel good.</td></tr>
                <tr><td>আমার মাথা ব্যথা করছে।</td><td>I have a headache.</td></tr>
                <tr><td>আমি তৃষ্ণার্ত।</td><td>I am thirsty.</td></tr>
                <tr><td>আমার ঘুম পাচ্ছে।</td><td>I feel sleepy.</td></tr>
                <tr><td>আমি ক্লান্ত।</td><td>I am exhausted.</td></tr>
                <tr><td>আমি লজ্জিত।</td><td>I am ashamed.</td></tr>
                <tr><td>আমি তোমার উপর রেগে আছি।</td><td>I am angry with you.</td></tr>
                <tr><td>আমি নার্ভাস বোধ করছি।</td><td>I feel nervous.</td></tr>
                <tr><td>আমি অবাক হলাম।</td><td>I am surprised.</td></tr>
                <tr><td>আমার একা লাগছে।</td><td>I feel lonely.</td></tr>
                <tr><td>এটা বিরক্তিকর।</td><td>It is boring.</td></tr>
                <tr><td>এটা মজাদার।</td><td>It is funny.</td></tr>
                <tr><td>আমি হতাশ।</td><td>I am disappointed.</td></tr>
                <tr><td>আমি বিভ্রান্ত।</td><td>I am confused.</td></tr>
                <tr><td>আমি গর্বিত।</td><td>I am proud.</td></tr>
                <tr><td>আমার জ্বর এসেছে।</td><td>I have a fever.</td></tr>
                <tr><td>আমার ঠান্ডা লেগেছে।</td><td>I have a cold.</td></tr>
                <tr><td>আমি ওটা ঘৃণা করি।</td><td>I hate that.</td></tr>
                <tr><td>আমি এটা পছন্দ করি।</td><td>I like it.</td></tr>
                <tr><td>আমি তোমাকে ভালোবাসি।</td><td>I love you.</td></tr>
                <tr><td>আমি তোমাকে মিস করছি।</td><td>I miss you.</td></tr>
            </table>
        `
    },
    {
        title: "৬. সম্মতি ও অসম্মতি (Agreeing & Disagreeing)",
        content: `
            <h2>মতামত প্রকাশ</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি একমত।</td><td>I agree.</td></tr>
                <tr><td>আমি একমত নই।</td><td>I don't agree.</td></tr>
                <tr><td>আমি মনে করি তাই।</td><td>I think so.</td></tr>
                <tr><td>আমি তা মনে করি না।</td><td>I don't think so.</td></tr>
                <tr><td>তুমি ঠিক বলেছ।</td><td>You are right.</td></tr>
                <tr><td>তুমি ভুল।</td><td>You are wrong.</td></tr>
                <tr><td>এটা সত্য।</td><td>It is true.</td></tr>
                <tr><td>এটা মিথ্যা।</td><td>It is false.</td></tr>
                <tr><td>আমার কোনো আপত্তি নেই।</td><td>I have no objection.</td></tr>
                <tr><td>এটা অসম্ভব।</td><td>It is impossible.</td></tr>
                <tr><td>এটা হতে পারে।</td><td>It can be.</td></tr>
                <tr><td>অবশ্যই না।</td><td>Absolutely not.</td></tr>
                <tr><td>ঠিক বলেছেন।</td><td>Exactly.</td></tr>
                <tr><td>হয়তো।</td><td>Maybe.</td></tr>
                <tr><td>কোনো সন্দেহ নেই।</td><td>No doubt.</td></tr>
                <tr><td>আমি নিশ্চিত নই।</td><td>I am not sure.</td></tr>
                <tr><td>এটা আমার মতামত।</td><td>It is my opinion.</td></tr>
                <tr><td>যতদূর আমি জানি।</td><td>As far as I know.</td></tr>
                <tr><td>আমার দৃষ্টিকোণ থেকে।</td><td>From my point of view.</td></tr>
                <tr><td>আমি কথা দিচ্ছি।</td><td>I promise.</td></tr>
                <tr><td>আমি অস্বীকার করছি।</td><td>I refuse.</td></tr>
                <tr><td>এটা কোনো ব্যাপার না।</td><td>It doesn't matter.</td></tr>
                <tr><td>তুমি কি একমত?</td><td>Do you agree?</td></tr>
            </table>
        `
    },
    {
        title: "৭. রোজকার কাজ ও সময় (Daily Routine & Time)",
        content: `
            <h2>সকাল থেকে রাত</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি ভোরে ঘুম থেকে উঠি।</td><td>I wake up early in the morning.</td></tr>
                <tr><td>আমি দাঁত মাজি।</td><td>I brush my teeth.</td></tr>
                <tr><td>আমি গোসল করি।</td><td>I take a bath.</td></tr>
                <tr><td>আমি নাস্তা করি।</td><td>I have breakfast.</td></tr>
                <tr><td>আমি স্কুলে যাই।</td><td>I go to school.</td></tr>
                <tr><td>আমি অফিসে যাই।</td><td>I go to office.</td></tr>
                <tr><td>আমি দুপুরে খাবার খাই।</td><td>I have lunch.</td></tr>
                <tr><td>আমি বিকালে খেলি।</td><td>I play in the afternoon.</td></tr>
                <tr><td>আমি সন্ধ্যায় পড়ি।</td><td>I study in the evening.</td></tr>
                <tr><td>আমি রাতে টিভি দেখি।</td><td>I watch TV at night.</td></tr>
                <tr><td>আমি ১০টায় ঘুমাতে যাই।</td><td>I go to bed at 10 pm.</td></tr>
                <tr><td>এখন সকাল।</td><td>It is morning.</td></tr>
                <tr><td>এখন অনেক রাত।</td><td>It is late night.</td></tr>
                <tr><td>দেরি হয়ে যাচ্ছে।</td><td>It is getting late.</td></tr>
                <tr><td>আমার সময় নেই।</td><td>I have no time.</td></tr>
                <tr><td>তোমার সময় শেষ।</td><td>Your time is up.</td></tr>
                <tr><td>সময় নষ্ট করো না।</td><td>Don't waste time.</td></tr>
                <tr><td>আগামীকাল দেখা হবে।</td><td>See you tomorrow.</td></tr>
                <tr><td>গতকাল আমি ব্যস্ত ছিলাম।</td><td>I was busy yesterday.</td></tr>
                <tr><td>আজ আমি ফ্রি।</td><td>I am free today.</td></tr>
            </table>
        `
    },
    {
        title: "৮. কেনাকাটা (Shopping)",
        content: `
            <h2>দোকানে কথাবার্তা</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>এটার দাম কত?</td><td>How much is this?</td></tr>
                <tr><td>দাম খুব বেশি।</td><td>Price is too high / Too expensive.</td></tr>
                <tr><td>দামটা একটু কমান।</td><td>Please reduce the price.</td></tr>
                <tr><td>আপনার কাছে কি কলম আছে?</td><td>Do you have pens?</td></tr>
                <tr><td>আমি এটা কিনব।</td><td>I will buy this.</td></tr>
                <tr><td>আমার এটা পছন্দ না।</td><td>I don't like this.</td></tr>
                <tr><td>আমাকে অন্য একটা দেখান।</td><td>Show me another one.</td></tr>
                <tr><td>এটা সস্তা।</td><td>It is cheap.</td></tr>
                <tr><td>আপনার কি ভাংতি হবে?</td><td>Do you have change?</td></tr>
                <tr><td>আমি কার্ডে পেমেন্ট করব।</td><td>I will pay by card.</td></tr>
                <tr><td>আমি নগদ দিব।</td><td>I will pay in cash.</td></tr>
                <tr><td>এই শার্টটা আমাকে মানিয়েছে।</td><td>This shirt suits me.</td></tr>
                <tr><td>এটা খুব ছোট।</td><td>It is too small.</td></tr>
                <tr><td>এটা খুব বড়।</td><td>It is too big.</td></tr>
                <tr><td>এটা কি ভালো মানের?</td><td>Is it good quality?</td></tr>
                <tr><td>আমি শুধু দেখছি।</td><td>I am just looking.</td></tr>
                <tr><td>বিক্রি হয়ে গেছে।</td><td>Sold out.</td></tr>
            </table>
        `
    },
    {
        title: "৯. খাবার ও রেস্তোরাঁ (Food & Dining)",
        content: `
            <h2>খাবার টেবিলে</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি ক্ষুধার্ত।</td><td>I am hungry.</td></tr>
                <tr><td>আমি তৃষ্ণার্ত।</td><td>I am thirsty.</td></tr>
                <tr><td>খাবারটা সুস্বাদু।</td><td>The food is delicious.</td></tr>
                <tr><td>খাবারটা বাসি।</td><td>The food is stale.</td></tr>
                <tr><td>খাবারটা ঝাল।</td><td>The food is spicy.</td></tr>
                <tr><td>আমাকে একটু লবণ দিন।</td><td>Please give me some salt.</td></tr>
                <tr><td>আমাকে এক গ্লাস পানি দিন।</td><td>Give me a glass of water.</td></tr>
                <tr><td>আপনি কি খাবেন?</td><td>What will you eat?</td></tr>
                <tr><td>আমি চা খাব।</td><td>I will take tea.</td></tr>
                <tr><td>আমার পেট ভরে গেছে।</td><td>I am full.</td></tr>
                <tr><td>আর একটু নিন।</td><td>Have some more.</td></tr>
                <tr><td>না, ধন্যবাদ।</td><td>No, thanks.</td></tr>
                <tr><td>বিলটা দিন।</td><td>Please give the bill.</td></tr>
                <tr><td>চলো নাস্তা করি।</td><td>Let's have breakfast.</td></tr>
                <tr><td>খাবার পরিবেশন করো।</td><td>Serve the food.</td></tr>
                <tr><td>আমি ডায়েটে আছি।</td><td>I am on a diet.</td></tr>
            </table>
        `
    },
    {
        title: "১০. ফোন ও যোগাযোগ (Phone Call)",
        content: `
            <h2>মোবাইলে কথা বলা</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>হ্যালো, কে বলছেন?</td><td>Hello, who is speaking?</td></tr>
                <tr><td>আমি রহিম বলছি।</td><td>I am Rahim speaking.</td></tr>
                <tr><td>আমি কি করিমে সাথে কথা বলতে পারি?</td><td>Can I speak to Karim?</td></tr>
                <tr><td>দয়া করে লাইনে থাকুন।</td><td>Please hold the line.</td></tr>
                <tr><td>সে এখন ব্যস্ত।</td><td>He is busy now.</td></tr>
                <tr><td>একটু পরে ফোন করুন।</td><td>Call back later.</td></tr>
                <tr><td>আপনার নম্বরটি বন্ধ ছিল।</td><td>Your number was switched off.</td></tr>
                <tr><td>আমি আপনাকে শুনতে পাচ্ছি না।</td><td>I can't hear you.</td></tr>
                <tr><td>জোরে বলুন।</td><td>Speak aloud.</td></tr>
                <tr><td>আমার ফোনে চার্জ নেই।</td><td>My phone has no charge.</td></tr>
                <tr><td>আমি তোমাকে মেসেজ দিব।</td><td>I will text you.</td></tr>
                <tr><td>ভুল নম্বরে কল করেছেন।</td><td>You dialed the wrong number.</td></tr>
                <tr><td>লাইনটা কেটে গেল।</td><td>The line got disconnected.</td></tr>
                <tr><td>ফোনটা তোলো।</td><td>Pick up the phone.</td></tr>
                <tr><td>ফোনটা রেখো না।</td><td>Don't hang up.</td></tr>
            </table>
        `
    },
    {
        title: "১১. ভ্রমণ ও দিকনির্দেশনা (Travel & Directions)",
        content: `
            <h2>রাস্তাঘাট ও ভ্রমণ</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>স্টেশনটা কোথায়?</td><td>Where is the station?</td></tr>
                <tr><td>এটা কত দূরে?</td><td>How far is it?</td></tr>
                <tr><td>সোজা যান।</td><td>Go straight.</td></tr>
                <tr><td>বামে যান।</td><td>Turn left.</td></tr>
                <tr><td>ডানে যান।</td><td>Turn right.</td></tr>
                <tr><td>আমি হারিয়ে গেছি।</td><td>I am lost.</td></tr>
                <tr><td>ভাড়া কত?</td><td>What is the fare?</td></tr>
                <tr><td>গাড়ি থামান।</td><td>Stop the car.</td></tr>
                <tr><td>জোরে চালান।</td><td>Drive fast.</td></tr>
                <tr><td>আস্তে চালান।</td><td>Drive slowly.</td></tr>
                <tr><td>আমি ট্রাফিক জ্যামে আটকে আছি।</td><td>I am stuck in traffic jam.</td></tr>
                <tr><td>আমার দেরি হবে।</td><td>I will be late.</td></tr>
                <tr><td>বিমানবন্দর কোন দিকে?</td><td>Which way to the airport?</td></tr>
                <tr><td>কাছাকাছি কোনো হোটেল আছে?</td><td>Is there any hotel nearby?</td></tr>
                <tr><td>শুভ যাত্রা।</td><td>Have a safe journey.</td></tr>
            </table>
        `
    },
    {
        title: "১২. পরিবার ও সম্পর্ক (Family & Relationships)",
        content: `
            <h2>আত্মীয়-স্বজন</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>তোমার বাবা কেমন আছেন?</td><td>How is your father?</td></tr>
                <tr><td>আমার মা অসুস্থ।</td><td>My mother is ill.</td></tr>
                <tr><td>তোমার কয় ভাইবোন?</td><td>How many siblings do you have?</td></tr>
                <tr><td>সে আমার বড় ভাই।</td><td>He is my elder brother.</td></tr>
                <tr><td>সে আমার ছোট বোন।</td><td>She is my younger sister.</td></tr>
                <tr><td>আমরা যৌথ পরিবারে থাকি।</td><td>We live in a joint family.</td></tr>
                <tr><td>তোমার বিয়ে কবে?</td><td>When is your marriage?</td></tr>
                <tr><td>সে আমার সেরা বন্ধু।</td><td>He is my best friend.</td></tr>
                <tr><td>বড়দের সম্মান করো।</td><td>Respect your elders.</td></tr>
                <tr><td>ছোটদের স্নেহ করো।</td><td>Love the youngers.</td></tr>
                <tr><td>অতিথি এসেছে।</td><td>Guests have come.</td></tr>
            </table>
        `
    },
    {
        title: "১৩. শিক্ষা ও ছাত্রজীবন (Education)",
        content: `
            <h2>স্কুল-কলেজ বিষয়ক</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>তুমি কোন ক্লাসে পড়?</td><td>What class do you read in?</td></tr>
                <tr><td>আমি দশম শ্রেণিতে পড়ি।</td><td>I read in class 10.</td></tr>
                <tr><td>তোমার স্কুল কখন শুরু হয়?</td><td>When does your school start?</td></tr>
                <tr><td>তোমার প্রিয় বিষয় কী?</td><td>What is your favorite subject?</td></tr>
                <tr><td>আমি গণিতে কাঁচা।</td><td>I am weak in math.</td></tr>
                <tr><td>আমি ইংরেজিতে ভালো।</td><td>I am good at English.</td></tr>
                <tr><td>তোমার হোমওয়ার্ক শেষ করো।</td><td>Finish your homework.</td></tr>
                <tr><td>বইটি খোলো।</td><td>Open the book.</td></tr>
                <tr><td>মনোযোগ দিয়ে পড়ো।</td><td>Read attentively.</td></tr>
                <tr><td>বোর্ডের দিকে তাকাও।</td><td>Look at the board.</td></tr>
                <tr><td>লেখা বন্ধ করো।</td><td>Stop writing.</td></tr>
                <tr><td>শিক্ষক ক্লাসে আছেন।</td><td>The teacher is in the class.</td></tr>
                <tr><td>আমি পরীক্ষায় পাস করেছি।</td><td>I have passed the exam.</td></tr>
                <tr><td>আজ স্কুল বন্ধ।</td><td>School is closed today.</td></tr>
            </table>
        `
    },
    {
        title: "১৪. আবহাওয়া (Weather)",
        content: `
            <h2>আবহাওয়া বার্তা</h2>
            
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আজকের আবহাওয়া কেমন?</td><td>How is the weather today?</td></tr>
                <tr><td>আজ খুব গরম।</td><td>It is very hot today.</td></tr>
                <tr><td>আজ খুব ঠান্ডা।</td><td>It is very cold today.</td></tr>
                <tr><td>বৃষ্টি হচ্ছে।</td><td>It is raining.</td></tr>
                <tr><td>বৃষ্টি হতে পারে।</td><td>It may rain.</td></tr>
                <tr><td>আকাশ মেঘলা।</td><td>The sky is cloudy.</td></tr>
                <tr><td>বাতাস বইছে।</td><td>The wind is blowing.</td></tr>
                <tr><td>রোদ উঠেছে।</td><td>The sun is up / It is sunny.</td></tr>
                <tr><td>বাইরে যেও না।</td><td>Don't go outside.</td></tr>
                <tr><td>ছাতা নাও।</td><td>Take an umbrella.</td></tr>
                <tr><td>ভিজে যেও না।</td><td>Don't get wet.</td></tr>
            </table>
        `
    },
    {
        title: "১৫. লেখক পরিচিতি ও সমাপ্তি",
        content: `
            <h2>কোর্সের সমাপ্তি</h2>
            <p>এই ৫০০টি বাক্য (১৫টি অধ্যায়ে ভাগ করা) নিয়মিত চর্চা করলে আপনার স্পোকেন ইংলিশে আর কোনো সমস্যা থাকবে না।</p>
            
            <div style="text-align:center; margin-top:20px;">
                

[Image of author]

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
            </div>
            
            <p style="text-align:center; margin-top:30px; color:#555;">
                Practice makes a man perfect.
            </p>
        `
    },
    // ... আগের ১৫টি অধ্যায়ের পর থেকে শুরু ...

    {
        title: "১৬. শ্রেণীকক্ষে ছাত্র-শিক্ষক (In the Classroom)",
        content: `
            <h2>শিক্ষক ও ছাত্রের কথোপকথন</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি কি ভিতরে আসতে পারি স্যার?</td><td>May I come in, Sir?</td></tr>
                <tr><td>বোর্ডটি পরিষ্কার করো।</td><td>Clean the board.</td></tr>
                <tr><td>সবাই শান্ত হও।</td><td>Everybody keep quiet.</td></tr>
                <tr><td>তোমার বই বের করো।</td><td>Take out your book.</td></tr>
                <tr><td>আমার একটা প্রশ্ন আছে।</td><td>I have a question.</td></tr>
                <tr><td>আমি এটা বুঝতে পারছি না।</td><td>I don't understand this.</td></tr>
                <tr><td>দয়া করে আবার বলবেন?</td><td>Could you repeat that please?</td></tr>
                <tr><td>আমি কি টয়লেটে যেতে পারি?</td><td>May I go to the washroom?</td></tr>
                <tr><td>আজকের হোমওয়ার্ক কী?</td><td>What is today's homework?</td></tr>
                <tr><td>কাল আমার দেরি হয়েছিল।</td><td>I was late yesterday.</td></tr>
            </table>
        `
    },
    {
        title: "১৭. পরীক্ষার হল ও প্রস্তুতি (Exam Time)",
        content: `
            <h2>পরীক্ষা বিষয়ক</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>পরীক্ষা কেমন হলো?</td><td>How was the exam?</td></tr>
                <tr><td>প্রশ্নপত্র খুব কঠিন ছিল।</td><td>The question paper was very hard.</td></tr>
                <tr><td>আমি ভালো প্রস্তুতি নিয়েছি।</td><td>I have prepared well.</td></tr>
                <tr><td>লেখা বন্ধ করো।</td><td>Stop writing.</td></tr>
                <tr><td>সময় শেষ।</td><td>Time is up.</td></tr>
                <tr><td>খাতা জমা দাও।</td><td>Submit your papers.</td></tr>
                <tr><td>আমি পাস করব।</td><td>I will pass.</td></tr>
                <tr><td>সে ফেল করেছে।</td><td>He has failed.</td></tr>
                <tr><td>ফলাফল কবে দিবে?</td><td>When will the result come out?</td></tr>
                <tr><td>নকল করো না।</td><td>Don't copy.</td></tr>
            </table>
        `
    },
    {
        title: "১৮. সহপাঠীদের সাথে (With Classmates)",
        content: `
            <h2>বন্ধুদের সাথে ক্লাসে</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমাকে একটা কলম দিবি?</td><td>Can you lend me a pen?</td></tr>
                <tr><td>টিফিন পিরিয়ড কখন?</td><td>When is the tiffin period?</td></tr>
                <tr><td>তুই কি নোট করেছিস?</td><td>Did you make notes?</td></tr>
                <tr><td>চল পালাই (স্কুল থেকে)।</td><td>Let's bunk the class.</td></tr>
                <tr><td>স্যার আসছে।</td><td>Teacher is coming.</td></tr>
                <tr><td>আমার পাশে বস।</td><td>Sit beside me.</td></tr>
                <tr><td>তুই কোন গ্রুপে?</td><td>Which group are you in?</td></tr>
                <tr><td>বইটা আমাকে দে।</td><td>Give me the book.</td></tr>
            </table>
        `
    },
    {
        title: "১৯. চাকরির ইন্টারভিউ (Job Interview)",
        content: `
            <h2>ইন্টারভিউ বোর্ডে</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি কি ভিতরে আসতে পারি?</td><td>May I come in?</td></tr>
                <tr><td>দয়া করে বসুন।</td><td>Please have a seat.</td></tr>
                <tr><td>আপনার নিজের সম্পর্কে বলুন।</td><td>Tell me about yourself.</td></tr>
                <tr><td>আপনার সিভি দিন।</td><td>Give me your CV.</td></tr>
                <tr><td>আপনার ভালো দিকগুলো কী?</td><td>What are your strengths?</td></tr>
                <tr><td>কেন আমরা আপনাকে নিয়োগ দিব?</td><td>Why should we hire you?</td></tr>
                <tr><td>আপনার কি কোনো অভিজ্ঞতা আছে?</td><td>Do you have any experience?</td></tr>
                <tr><td>আমি শিখতে আগ্রহী।</td><td>I am willing to learn.</td></tr>
                <tr><td>আমরা আপনাকে জানাব।</td><td>We will let you know.</td></tr>
            </table>
        `
    },
    {
        title: "২০. অফিসে প্রথম দিন (First Day at Office)",
        content: `
            <h2>অফিসে পরিচিতি</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আজ আমার প্রথম দিন।</td><td>It is my first day today.</td></tr>
                <tr><td>আমার বস কোথায়?</td><td>Where is my boss?</td></tr>
                <tr><td>আপনার সাথে কাজ করে ভালো লাগছে।</td><td>Nice working with you.</td></tr>
                <tr><td>আমার ডেস্ক্র কোথায়?</td><td>Where is my desk?</td></tr>
                <tr><td>লাঞ্চ ব্রেক কখন?</td><td>When is the lunch break?</td></tr>
                <tr><td>আমি কি সাহায্য করতে পারি?</td><td>Can I help you?</td></tr>
                <tr><td>মিটিং শুরু হতে যাচ্ছে।</td><td>The meeting is about to start.</td></tr>
            </table>
        `
    },
    {
        title: "২১. বসের সাথে কথোপকথন (Talking to Boss)",
        content: `
            <h2>বসের সাথে</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>স্যার, আমি কি কথা বলতে পারি?</td><td>Sir, can I have a word?</td></tr>
                <tr><td>কাজটি শেষ হয়েছে।</td><td>The work is done.</td></tr>
                <tr><td>আমি রিপোর্ট পাঠিয়ে দিয়েছি।</td><td>I have sent the report.</td></tr>
                <tr><td>আমার দুই দিনের ছুটি লাগবে।</td><td>I need leave for two days.</td></tr>
                <tr><td>দেরি করার জন্য দুঃখিত।</td><td>Sorry for being late.</td></tr>
                <tr><td>আমি ট্রাফিকে আটকে ছিলাম।</td><td>I was stuck in traffic.</td></tr>
                <tr><td>আমি চেষ্টা করব।</td><td>I will try my best.</td></tr>
                <tr><td>এটা আর হবে না।</td><td>It won't happen again.</td></tr>
            </table>
        `
    },
    {
        title: "২২. মিটিং বা সভা (Meeting Phrases)",
        content: `
            <h2>মিটিং চলাকালীন</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আসুন শুরু করি।</td><td>Let's get started.</td></tr>
                <tr><td>আজকের এজেন্ডা কী?</td><td>What is today's agenda?</td></tr>
                <tr><td>আমার একটা পয়েন্ট আছে।</td><td>I have a point.</td></tr>
                <tr><td>আমি আপনার সাথে একমত।</td><td>I agree with you.</td></tr>
                <tr><td>আমি একমত হতে পারছি না।</td><td>I beg to differ.</td></tr>
                <tr><td>পরের বিষয়টিতে যাওয়া যাক।</td><td>Let's move to the next topic.</td></tr>
                <tr><td>সংক্ষেপে বলুন।</td><td>Please be brief.</td></tr>
                <tr><td>আজকের মতো এখানেই শেষ।</td><td>Let's wrap up for today.</td></tr>
            </table>
        `
    },
    {
        title: "২৩. টেলিফোনে অফিসিয়াল কথা (Official Call)",
        content: `
            <h2>অফিসিয়াল ফোন কল</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি কি ম্যানেজারের সাথে কথা বলতে পারি?</td><td>Could I speak to the manager?</td></tr>
                <tr><td>তিনি এখন মিটিংয়ে আছেন।</td><td>He is in a meeting now.</td></tr>
                <tr><td>আমি কি মেসেজ দিতে পারি?</td><td>Can I leave a message?</td></tr>
                <tr><td>দয়া করে তাকে কল ব্যাক করতে বলবেন।</td><td>Please ask him to call back.</td></tr>
                <tr><td>আপনার ইমেইল আইডিটা দিন।</td><td>Please give me your email ID.</td></tr>
                <tr><td>ধন্যবাদ কল করার জন্য।</td><td>Thanks for calling.</td></tr>
            </table>
        `
    },
    {
        title: "২৪. ছুটি ও অসুস্থতা (Leave & Sickness)",
        content: `
            <h2>ছুটির আবেদন</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি আজ অসুস্থ বোধ করছি।</td><td>I am feeling sick today.</td></tr>
                <tr><td>আমি আজ অফিসে আসতে পারব না।</td><td>I cannot come to office today.</td></tr>
                <tr><td>আমার জরুরি কাজ আছে।</td><td>I have an urgent piece of work.</td></tr>
                <tr><td>আমি কি হাফ ডে ছুটি নিতে পারি?</td><td>Can I take a half-day leave?</td></tr>
                <tr><td>আমি সোমবার জয়েন করব।</td><td>I will join on Monday.</td></tr>
            </table>
        `
    },
    {
        title: "২৫. সহকর্মীদের সাথে আড্ডা (Office Gossip)",
        content: `
            <h2>অফিস কলিগদের সাথে</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>চলো কফি খেতে যাই।</td><td>Let's go for a coffee.</td></tr>
                <tr><td>বস আজ খুব রেগে আছেন।</td><td>Boss is very angry today.</td></tr>
                <tr><td>তুমি কি ইমেইলটা দেখেছ?</td><td>Did you see the email?</td></tr>
                <tr><td>উইকেন্ডে কী প্ল্যান?</td><td>What's the plan for weekend?</td></tr>
                <tr><td>আমার কাজের খুব চাপ।</td><td>I have huge work pressure.</td></tr>
                <tr><td>আমি পদত্যাগ করব।</td><td>I will resign.</td></tr>
            </table>
        `
    },
    {
        title: "২৬. বন্ধুদের সাথে দেখা (Meeting Friends)",
        content: `
            <h2>বন্ধুদের আড্ডা</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>কিরে, কি অবস্থা?</td><td>Hey, what's up?</td></tr>
                <tr><td>অনেক দিন পর দেখা।</td><td>Long time no see.</td></tr>
                <tr><td>কোথায় ডুব দিলি?</td><td>Where have you been?</td></tr>
                <tr><td>চল কোথাও বসি।</td><td>Let's sit somewhere.</td></tr>
                <tr><td>কেমন চলছে সব?</td><td>How is everything going?</td></tr>
                <tr><td>তুই একটুও বদলাসনি।</td><td>You haven't changed a bit.</td></tr>
                <tr><td>দেখে ভালো লাগল।</td><td>Good to see you.</td></tr>
            </table>
        `
    },
    {
        title: "২৭. বন্ধুদের সাথে পরিকল্পনা (Making Plans)",
        content: `
            <h2>ঘুরতে যাওয়ার প্ল্যান</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আজ রাতে কি করছিস?</td><td>What are you doing tonight?</td></tr>
                <tr><td>চল সিনেমা দেখতে যাই।</td><td>Let's go for a movie.</td></tr>
                <tr><td>আমি আজ ফ্রি নেই।</td><td>I am not free today.</td></tr>
                <tr><td>তুই কি আসবি?</td><td>Are you coming?</td></tr>
                <tr><td>আমি নিশ্চিত না।</td><td>I am not sure.</td></tr>
                <tr><td>দেরি করিস না।</td><td>Don't be late.</td></tr>
                <tr><td>কোথায় দেখা করব?</td><td>Where shall we meet?</td></tr>
            </table>
        `
    },
    {
        title: "২৮. মজা ও জোকস (Fun & Jokes)",
        content: `
            <h2>মজা করা</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>তুই কি পাগল?</td><td>Are you crazy?</td></tr>
                <tr><td>মজা করা বন্ধ কর।</td><td>Stop kidding.</td></tr>
                <tr><td>সিরিয়াস হ।</td><td>Be serious.</td></tr>
                <tr><td>আমি মজা করছিলাম।</td><td>I was just joking.</td></tr>
                <tr><td>এটা খুব হাসির ছিল।</td><td>That was hilarious.</td></tr>
                <tr><td>বোকামি করিস না।</td><td>Don't be silly.</td></tr>
                <tr><td>বেশি বুঝিস না।</td><td>Don't be over smart.</td></tr>
            </table>
        `
    },
    {
        title: "২৯. জন্মদিনের শুভেচ্ছা (Birthday Wishes)",
        content: `
            <h2>জন্মদিন ও পার্টি</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>শুভ জন্মদিন!</td><td>Happy Birthday!</td></tr>
                <tr><td>অনেক অনেক শুভ কামনা।</td><td>Many many happy returns of the day.</td></tr>
                <tr><td>পার্টি কোথায়?</td><td>Where is the party?</td></tr>
                <tr><td>এই নে তোর উপহার।</td><td>Here is your gift.</td></tr>
                <tr><td>কেকটা খুব মজা।</td><td>The cake is delicious.</td></tr>
                <tr><td>দিনটি উপভোগ কর।</td><td>Enjoy the day.</td></tr>
            </table>
        `
    },
    {
        title: "৩০. ঝগড়া ও মিটমাট (Fight & Makeup)",
        content: `
            <h2>বন্ধুর সাথে মান-অভিমান</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমার সাথে কথা বলবি না।</td><td>Don't talk to me.</td></tr>
                <tr><td>তুই আমাকে ভুল বুঝেছিস।</td><td>You misunderstood me.</td></tr>
                <tr><td>আমি এটা বোঝাতে চাইনি।</td><td>I didn't mean it.</td></tr>
                <tr><td>আমাকে মাফ করে দে।</td><td>Please forgive me.</td></tr>
                <tr><td>চল ভুলে যাই।</td><td>Let's forget it.</td></tr>
                <tr><td>আমরা কি আবার বন্ধু হতে পারি?</td><td>Can we be friends again?</td></tr>
                <tr><td>আমি দুঃখিত।</td><td>I am sorry.</td></tr>
            </table>
        `
    },
    {
        title: "৩১. সোশ্যাল মিডিয়া চ্যাটিং (Chatting)",
        content: `
            <h2>চ্যাটিং করার বাক্য</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>তুমি কি অনলাইনে আছ?</td><td>Are you online?</td></tr>
                <tr><td>আমাকে একটা ছবি পাঠাও।</td><td>Send me a photo.</td></tr>
                <tr><td>তোমার ডিপি (DP) টা সুন্দর।</td><td>Your DP is nice.</td></tr>
                <tr><td>আমার স্ট্যাটাস চেক করো।</td><td>Check my status.</td></tr>
                <tr><td>লিঙ্কটা শেয়ার করো।</td><td>Share the link.</td></tr>
                <tr><td>আমাকে ব্লক করেছ কেন?</td><td>Why did you block me?</td></tr>
                <tr><td>আমাকে গ্রুপে এড করো।</td><td>Add me to the group.</td></tr>
                <tr><td>লল (হাসি)।</td><td>LOL (Laugh out loud).</td></tr>
                <tr><td>টিটিওয়াইএল (পরে কথা হবে)।</td><td>TTYL (Talk to you later).</td></tr>
            </table>
        `
    },
    {
        title: "৩২. কমেন্ট ও মতামত (Comments)",
        content: `
            <h2>ফেসবুক কমেন্ট</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>দারুণ লাগছে!</td><td>Looking gorgeous! / Looking great!</td></tr>
                <tr><td>অসাধারণ ক্লিক।</td><td>Awesome click.</td></tr>
                <tr><td>অভিনন্দন!</td><td>Congratulations!</td></tr>
                <tr><td>খুব সুন্দর।</td><td>So cute / So beautiful.</td></tr>
                <tr><td>একমত।</td><td>Agreed.</td></tr>
                <tr><td>বাজে পোস্ট।</td><td>Bad post.</td></tr>
                <tr><td>রিপ্লাই দাও।</td><td>Please reply.</td></tr>
                <tr><td>ইনবক্স চেক করো।</td><td>Check inbox.</td></tr>
            </table>
        `
    },
    {
        title: "৩৩. ইউটিউব ও ভিডিও (YouTube)",
        content: `
            <h2>ভিডিও দেখা ও বানানো</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>চ্যানেলটি সাবস্ক্রাইব করুন।</td><td>Subscribe to the channel.</td></tr>
                <tr><td>বেল আইকনে ক্লিক করুন।</td><td>Click the bell icon.</td></tr>
                <tr><td>ভিডিওটি লাইক করুন।</td><td>Like the video.</td></tr>
                <tr><td>ভিডিওটি শেয়ার করুন।</td><td>Share the video.</td></tr>
                <tr><td>ভিডিওটি স্কিপ করবেন না।</td><td>Don't skip the video.</td></tr>
                <tr><td>ভিডিওটি ভাইরাল হয়েছে।</td><td>The video went viral.</td></tr>
                <tr><td>সাউন্ড বাড়ান।</td><td>Increase the volume.</td></tr>
            </table>
        `
    },
    {
        title: "৩৪. ইন্টারনেট সমস্যা (Internet Issues)",
        content: `
            <h2>নেটওয়ার্ক ও ওয়াইফাই</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>নেট খুব স্লো।</td><td>The internet is very slow.</td></tr>
                <tr><td>আমার ডাটা শেষ।</td><td>My data is over.</td></tr>
                <tr><td>ওয়াইফাই পাসওয়ার্ড কী?</td><td>What is the WiFi password?</td></tr>
                <tr><td>কানেক্ট হচ্ছে না।</td><td>Not connecting.</td></tr>
                <tr><td>সার্ভার ডাউন।</td><td>Server is down.</td></tr>
                <tr><td>বাফারিং হচ্ছে।</td><td>It is buffering.</td></tr>
            </table>
        `
    },
    {
        title: "৩৫. অনলাইন শপিং (Online Shopping)",
        content: `
            <h2>ই-কমার্স ও অর্ডার</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি এটা অর্ডার করেছি।</td><td>I ordered this.</td></tr>
                <tr><td>ডেলিভারি চার্জ কত?</td><td>What is the delivery charge?</td></tr>
                <tr><td>কখন পৌঁছাবে?</td><td>When will it arrive?</td></tr>
                <tr><td>পণ্যটি ফেরত দিব।</td><td>I will return the product.</td></tr>
                <tr><td>রিভিউ ভালো না।</td><td>Reviews are not good.</td></tr>
                <tr><td>স্টকে নেই।</td><td>Out of stock.</td></tr>
                <tr><td>ক্যাশ অন ডেলিভারি।</td><td>Cash on delivery.</td></tr>
            </table>
        `
    },
    {
        title: "৩৬. রাজনীতি: সাধারণ আলোচনা (Politics Basics)",
        content: `
            <h2>রাজনীতি নিয়ে কথা</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আপনি কোন দল সমর্থন করেন?</td><td>Which party do you support?</td></tr>
                <tr><td>আমি রাজনীতি পছন্দ করি না।</td><td>I don't like politics.</td></tr>
                <tr><td>রাজনীতি একটি নোংরা খেলা।</td><td>Politics is a dirty game.</td></tr>
                <tr><td>দেশের পরিস্থিতি ভালো না।</td><td>The situation of the country is not good.</td></tr>
                <tr><td>সরকার ভালো কাজ করছে।</td><td>The government is doing well.</td></tr>
                <tr><td>বিরোধী দল প্রতিবাদ করছে।</td><td>The opposition is protesting.</td></tr>
                <tr><td>এটা মানুষের অধিকার।</td><td>It is people's right.</td></tr>
            </table>
        `
    },
    {
        title: "৩৭. নির্বাচন ও ভোট (Election & Vote)",
        content: `
            <h2>নির্বাচন নিয়ে বাক্য</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>সামনে নির্বাচন।</td><td>Election is ahead.</td></tr>
                <tr><td>আপনি কাকে ভোট দিবেন?</td><td>Whom will you vote for?</td></tr>
                <tr><td>ভোট দেওয়া আমার অধিকার।</td><td>Voting is my right.</td></tr>
                <tr><td>তিনি নির্বাচনে জিতেছেন।</td><td>He won the election.</td></tr>
                <tr><td>তিনি নির্বাচনে হেরেছেন।</td><td>He lost the election.</td></tr>
                <tr><td>নির্বাচন সুষ্ঠু হয়েছে।</td><td>The election was fair.</td></tr>
                <tr><td>প্রার্থী ভালো মানুষ।</td><td>The candidate is a good man.</td></tr>
            </table>
        `
    },
    {
        title: "৩৮. মিছিল ও মিটিং (Procession & Meeting)",
        content: `
            <h2>রাজনৈতিক কর্মসূচি</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আজ জনসভা আছে।</td><td>There is a public meeting today.</td></tr>
                <tr><td>হরতাল ডাকা হয়েছে।</td><td>Strike has been called.</td></tr>
                <tr><td>রাস্তা বন্ধ।</td><td>The road is blocked.</td></tr>
                <tr><td>স্লোগান দিন।</td><td>Give slogans.</td></tr>
                <tr><td>আমাদের দাবি মানতে হবে।</td><td>Our demands must be met.</td></tr>
                <tr><td>আমরা বিচার চাই।</td><td>We want justice.</td></tr>
                <tr><td>শান্তিপূর্ণ আন্দোলন।</td><td>Peaceful movement.</td></tr>
            </table>
        `
    },
    {
        title: "৩৯. সামাজিক সমস্যা (Social Issues)",
        content: `
            <h2>সমস্যা নিয়ে আলোচনা</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>দুর্নীতি একটি বড় সমস্যা।</td><td>Corruption is a big problem.</td></tr>
                <tr><td>জিনিসপত্রের দাম বাড়ছে।</td><td>Price of goods is increasing.</td></tr>
                <tr><td>বেকারত্ব বাড়ছে।</td><td>Unemployment is increasing.</td></tr>
                <tr><td>আমাদের সচেতন হতে হবে।</td><td>We have to be conscious.</td></tr>
                <tr><td>আইন মেনে চলুন।</td><td>Obey the law.</td></tr>
                <tr><td>ঘুষ নেওয়া অপরাধ।</td><td>Taking bribe is a crime.</td></tr>
                <tr><td>পরিবেশ দূষণ রোধ করুন।</td><td>Stop environmental pollution.</td></tr>
            </table>
        `
    },
    {
        title: "৪০. বক্তৃতা বা ভাষণ (Public Speaking)",
        content: `
            <h2>ভাষণ দেওয়ার বাক্য</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>ভদ্রমহিলা ও মহোদয়গণ।</td><td>Ladies and gentlemen.</td></tr>
                <tr><td>আজ আমি আপনাদের সামনে দাঁড়িয়েছি।</td><td>Today I stand before you.</td></tr>
                <tr><td>আমাকে কিছু বলতে দিন।</td><td>Let me say something.</td></tr>
                <tr><td>আমি মনে করি...</td><td>I think / I believe...</td></tr>
                <tr><td>উপসংহারে আমি বলতে চাই।</td><td>In conclusion, I want to say.</td></tr>
                <tr><td>ধন্যবাদ সবাইকে।</td><td>Thank you everyone.</td></tr>
                <tr><td>জয় বাংলা।</td><td>Victory to Bengal.</td></tr>
            </table>
        `
    },
    {
        title: "৪১. ব্যাংক ও টাকা পয়সা (Banking)",
        content: `
            <h2>ব্যাংকের কাজ</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি একটি অ্যাকাউন্ট খুলতে চাই।</td><td>I want to open an account.</td></tr>
                <tr><td>আমি টাকা তুলতে চাই।</td><td>I want to withdraw money.</td></tr>
                <tr><td>আমি টাকা জমা দিতে চাই।</td><td>I want to deposit money.</td></tr>
                <tr><td>আমার ব্যালেন্স কত?</td><td>What is my balance?</td></tr>
                <tr><td>এটিএম বুথ কোথায়?</td><td>Where is the ATM booth?</td></tr>
                <tr><td>সুদের হার কত?</td><td>What is the interest rate?</td></tr>
                <tr><td>আমার চেক বই দরকার।</td><td>I need a cheque book.</td></tr>
            </table>
        `
    },
    {
        title: "৪২. ডাক্তার ও রোগী (Doctor & Patient)",
        content: `
            <h2>হাসপাতালে</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আপনার সমস্যা কী?</td><td>What is your problem?</td></tr>
                <tr><td>আমার জ্বর এবং কাশি।</td><td>I have fever and cough.</td></tr>
                <tr><td>কতদিন ধরে?</td><td>For how long?</td></tr>
                <tr><td>এই ওষুধটি নিন।</td><td>Take this medicine.</td></tr>
                <tr><td>দিনে তিনবার খাবেন।</td><td>Take it three times a day.</td></tr>
                <tr><td>রক্ত পরীক্ষা করতে হবে।</td><td>Need to do a blood test.</td></tr>
                <tr><td>বিশ্রাম নিন।</td><td>Take rest.</td></tr>
                <tr><td>দ্রুত সুস্থ হয়ে উঠুন।</td><td>Get well soon.</td></tr>
            </table>
        `
    },
    {
        title: "৪৩. থানা ও পুলিশ (Police Station)",
        content: `
            <h2>জিডি ও অভিযোগ</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি একটি জিডি করতে চাই।</td><td>I want to file a GD.</td></tr>
                <tr><td>আমার ফোন চুরি হয়েছে।</td><td>My phone has been stolen.</td></tr>
                <tr><td>চোরকে ধরুন।</td><td>Catch the thief.</td></tr>
                <tr><td>সে আমাকে হুমকি দিয়েছে।</td><td>He threatened me.</td></tr>
                <tr><td>দয়া করে সাহায্য করুন।</td><td>Please help.</td></tr>
                <tr><td>আইন হাতে তুলে নিবেন না।</td><td>Don't take law in your own hands.</td></tr>
                <tr><td>পুলিশ ডাকুন।</td><td>Call the police.</td></tr>
            </table>
        `
    },
    {
        title: "৪৪. হোটেল বুকিং (Hotel Booking)",
        content: `
            <h2>হোটেল রিসেপশনে</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>কোনো রুম খালি আছে?</td><td>Is there any room available?</td></tr>
                <tr><td>আমি একটি রুম বুক করতে চাই।</td><td>I want to book a room.</td></tr>
                <tr><td>ভাড়া কত (এক রাতের জন্য)?</td><td>What is the rate per night?</td></tr>
                <tr><td>এসি রুম আছে?</td><td>Do you have AC room?</td></tr>
                <tr><td>আমার আইডি কার্ড নিন।</td><td>Take my ID card.</td></tr>
                <tr><td>রুম সার্ভিস আছে?</td><td>Is there room service?</td></tr>
                <tr><td>চেক আউট কখন?</td><td>When is check out?</td></tr>
            </table>
        `
    },
    {
        title: "৪৫. বাসা ভাড়া (House Rent)",
        content: `
            <h2>বাসা খোঁজা</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>টু-লেট (ভাড়া হবে)।</td><td>To-Let.</td></tr>
                <tr><td>আমি একটি বাসা খুঁজছি।</td><td>I am looking for a house.</td></tr>
                <tr><td>ভাড়া কত?</td><td>What is the rent?</td></tr>
                <tr><td>পানি ও গ্যাস আছে?</td><td>Is there water and gas?</td></tr>
                <tr><td>কয়টি বেডরুম?</td><td>How many bedrooms?</td></tr>
                <tr><td>অগ্রিম কত দিতে হবে?</td><td>How much is the advance?</td></tr>
                <tr><td>বাসাটি সুন্দর।</td><td>The house is nice.</td></tr>
            </table>
        `
    },
    {
        title: "৪৬. রান্নাঘর (Kitchen)",
        content: `
            <h2>রান্না বিষয়ক</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আজ কী রান্না করছ?</td><td>What are you cooking today?</td></tr>
                <tr><td>লবণ কম হয়েছে।</td><td>Salt is less.</td></tr>
                <tr><td>ঝাল বেশি হয়েছে।</td><td>It is too spicy.</td></tr>
                <tr><td>ভাত সিদ্ধ হয়েছে।</td><td>Rice is boiled.</td></tr>
                <tr><td>সবজি কাটো।</td><td>Cut the vegetables.</td></tr>
                <tr><td>চা বানাও।</td><td>Make tea.</td></tr>
                <tr><td>আগুন জ্বালাও।</td><td>Light the fire.</td></tr>
                <tr><td>থালাবাসন ধুয়ে ফেলো।</td><td>Wash the dishes.</td></tr>
            </table>
        `
    },
    {
        title: "৪৭. খেলাধুলা (Sports)",
        content: `
            <h2>খেলার মাঠে</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আজকে খেলা আছে।</td><td>There is a match today.</td></tr>
                <tr><td>স্কোর কত?</td><td>What is the score?</td></tr>
                <tr><td>কে জিতেছে?</td><td>Who won?</td></tr>
                <tr><td>বাংলাদেশ জিতেছে।</td><td>Bangladesh won.</td></tr>
                <tr><td>ভালো খেলেছ।</td><td>Well played.</td></tr>
                <tr><td>বলটি পাস করো।</td><td>Pass the ball.</td></tr>
                <tr><td>গোল!</td><td>Goal!</td></tr>
                <tr><td>সে আউট হয়ে গেছে।</td><td>He is out.</td></tr>
            </table>
        `
    },
    {
        title: "৪৮. শখ ও অবসর (Hobbies)",
        content: `
            <h2>অবসর সময়</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>তোমার শখ কী?</td><td>What is your hobby?</td></tr>
                <tr><td>আমি বই পড়তে পছন্দ করি।</td><td>I like reading books.</td></tr>
                <tr><td>আমি গান গাইতে ভালোবাসি।</td><td>I love singing.</td></tr>
                <tr><td>আমি বাগান করতে পছন্দ করি।</td><td>I like gardening.</td></tr>
                <tr><td>অবসর সময়ে তুমি কী করো?</td><td>What do you do in free time?</td></tr>
                <tr><td>আমি মুভি দেখি।</td><td>I watch movies.</td></tr>
            </table>
        `
    },
    {
        title: "৪৯. ধর্ম ও প্রার্থনা (Religion)",
        content: `
            <h2>ধর্মীয় বাক্য</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আল্লাহ এক।</td><td>Allah is one.</td></tr>
                <tr><td>নামাজ পড়ো।</td><td>Say your prayer.</td></tr>
                <tr><td>আল্লাহ তোমাকে মঙ্গল করুন।</td><td>May Allah bless you.</td></tr>
                <tr><td>সর্বদা সত্য বল।</td><td>Always speak the truth.</td></tr>
                <tr><td>মসজিদ কোথায়?</td><td>Where is the mosque?</td></tr>
                <tr><td>দোয়া করো।</td><td>Pray for me.</td></tr>
                <tr><td>স্রষ্টার উপর বিশ্বাস রাখো।</td><td>Have faith in Creator.</td></tr>
            </table>
        `
    },
    {
        title: "৫০. বিয়ে ও অনুষ্ঠান (Wedding)",
        content: `
            <h2>বিয়ের অনুষ্ঠান</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>শুভ বিবাহ।</td><td>Happy Wedding.</td></tr>
                <tr><td>বর ও কনেকে সুন্দর লাগছে।</td><td>Groom and bride are looking beautiful.</td></tr>
                <tr><td>বিয়েতে আমাকে দাওয়াত দিও।</td><td>Invite me to the wedding.</td></tr>
                <tr><td>খাবার কখন দিবে?</td><td>When will food be served?</td></tr>
                <tr><td>দাম্পত্য জীবন সুখের হোক।</td><td>Wish you a happy conjugal life.</td></tr>
            </table>
        `
    },
    {
        title: "৫১. প্রেম ও ভালোবাসা (Love & Romance)",
        content: `
            <h2>রোমান্টিক বাক্য</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি তোমাকে পছন্দ করি।</td><td>I like you.</td></tr>
                <tr><td>তুমি খুব সুন্দর।</td><td>You are so beautiful.</td></tr>
                <tr><td>আমি তোমার প্রেমে পড়েছি।</td><td>I fell in love with you.</td></tr>
                <tr><td>তুমি কি আমাকে বিয়ে করবে?</td><td>Will you marry me?</td></tr>
                <tr><td>আমি তোমাকে ছাড়া বাঁচব না।</td><td>I cannot live without you.</td></tr>
                <tr><td>তুমি আমার জীবন।</td><td>You are my life.</td></tr>
            </table>
        `
    },
    {
        title: "৫২. ঝগড়া ও ব্রেকআপ (Breakup)",
        content: `
            <h2>সম্পর্কচ্ছেদ</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>সব শেষ।</td><td>It's all over.</td></tr>
                <tr><td>আমাকে আর ফোন দিবি না।</td><td>Don't call me again.</td></tr>
                <tr><td>আমি তোমাকে ঘৃণা করি।</td><td>I hate you.</td></tr>
                <tr><td>তুমি আমাকে ঠকিয়েছ।</td><td>You cheated on me.</td></tr>
                <tr><td>আমাদের ব্রেকআপ হয়ে গেছে।</td><td>We broke up.</td></tr>
                <tr><td>আমাকে ভুলে যাও।</td><td>Forget me.</td></tr>
            </table>
        `
    },
    {
        title: "৫৩. সান্ত্বনা দেওয়া (Consolation)",
        content: `
            <h2>দুঃসময়ে পাশে থাকা</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>কেঁদো না।</td><td>Don't cry.</td></tr>
                <tr><td>সব ঠিক হয়ে যাবে।</td><td>Everything will be fine.</td></tr>
                <tr><td>ধৈর্য ধরো।</td><td>Have patience.</td></tr>
                <tr><td>আমি তোমার সাথে আছি।</td><td>I am with you.</td></tr>
                <tr><td>হাল ছেড়ো না।</td><td>Don't give up.</td></tr>
                <tr><td>শক্ত হও।</td><td>Be strong.</td></tr>
                <tr><td>যা হওয়ার হয়েছে।</td><td>What is done is done.</td></tr>
            </table>
        `
    },
    {
        title: "৫৪. উপদেশ দেওয়া (Advice)",
        content: `
            <h2>পরামর্শ</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>ধূমপান স্বাস্থ্যের জন্য ক্ষতিকর।</td><td>Smoking is bad for health.</td></tr>
                <tr><td>সকালে ওঠা ভালো।</td><td>It is good to wake up early.</td></tr>
                <tr><td>বাবা-মাকে মান্য করো।</td><td>Obey your parents.</td></tr>
                <tr><td>টাকা সঞ্চয় করো।</td><td>Save money.</td></tr>
                <tr><td>খারাপ সঙ্গ ত্যাগ করো।</td><td>Avoid bad company.</td></tr>
                <tr><td>সময়ের মূল্য দাও।</td><td>Value the time.</td></tr>
            </table>
        `
    },
    {
        title: "৫৫. প্রশংসা করা (Compliments)",
        content: `
            <h2>প্রশংসা বাক্য</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>তুমি খুব ভালো কাজ করেছ।</td><td>You did a great job.</td></tr>
                <tr><td>তোমাকে আজ খুব সুন্দর লাগছে।</td><td>You look amazing today.</td></tr>
                <tr><td>তোমার হাসিটা সুন্দর।</td><td>Your smile is beautiful.</td></tr>
                <tr><td>আমি তোমার জন্য গর্বিত।</td><td>I am proud of you.</td></tr>
                <tr><td>অসাধারণ!</td><td>Excellent / Magnificent!</td></tr>
                <tr><td>চালিয়ে যাও।</td><td>Keep it up.</td></tr>
            </table>
        `
    },
    {
        title: "৫৬. অভিযোগ করা (Complaining)",
        content: `
            <h2>বিরক্তি প্রকাশ</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি সন্তুষ্ট নই।</td><td>I am not satisfied.</td></tr>
                <tr><td>সার্ভিস খুব খারাপ।</td><td>Service is very poor.</td></tr>
                <tr><td>এটা কাজ করছে না।</td><td>It is not working.</td></tr>
                <tr><td>তুমি আমাকে নিরাশ করেছ।</td><td>You disappointed me.</td></tr>
                <tr><td>এটা খুব বিরক্তিকর।</td><td>It is very annoying.</td></tr>
                <tr><td>আমি ম্যানেজারের কাছে নালিশ করব।</td><td>I will complain to the manager.</td></tr>
            </table>
        `
    },
    {
        title: "৫৭. বিস্ময় প্রকাশ (Exclamation)",
        content: `
            <h2>অবাক হওয়া</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>হায় আল্লাহ!</td><td>Oh my God!</td></tr>
                <tr><td>কী সুন্দর!</td><td>How beautiful!</td></tr>
                <tr><td>বিশ্বাসই হয় না!</td><td>Unbelievable!</td></tr>
                <tr><td>কি বাজে বকছ!</td><td>What nonsense!</td></tr>
                <tr><td>চুপ!</td><td>Hush!</td></tr>
                <tr><td>কি দারুণ বুদ্ধি!</td><td>What an idea!</td></tr>
                <tr><td>হুররে! আমরা জিতেছি।</td><td>Hurrah! We won.</td></tr>
            </table>
        `
    },
    {
        title: "৫৮. ক্ষমা চাওয়া (Apology)",
        content: `
            <h2>দুঃখ প্রকাশ</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমি খুবই দুঃখিত।</td><td>I am very sorry.</td></tr>
                <tr><td>আমাকে ক্ষমা করুন।</td><td>Please forgive me.</td></tr>
                <tr><td>এটা আমার ভুল ছিল।</td><td>It was my mistake.</td></tr>
                <tr><td>আমি লজ্জিত।</td><td>I am ashamed.</td></tr>
                <tr><td>আমি আর করব না।</td><td>I won't do it again.</td></tr>
                <tr><td>দেরি হওয়ার জন্য দুঃখিত।</td><td>Sorry for being late.</td></tr>
            </table>
        `
    },
    {
        title: "৫৯. বিদায় জানানো (Farewell)",
        content: `
            <h2>বিদায়ের সময়</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>বিদায় বন্ধু।</td><td>Goodbye friend.</td></tr>
                <tr><td>ভালো থেকো।</td><td>Stay well / Take care.</td></tr>
                <tr><td>আবার দেখা হবে।</td><td>See you again.</td></tr>
                <tr><td>যোগাযোগ রেখো।</td><td>Keep in touch.</td></tr>
                <tr><td>আমাকে এখন যেতে হবে।</td><td>I have to go now.</td></tr>
                <tr><td>শুভ রাত্রি।</td><td>Good night.</td></tr>
            </table>
        `
    },
    {
        title: "৬০. সাক্ষাৎকারের প্রশ্ন (Common Questions)",
        content: `
            <h2>পরিচিত হওয়ার প্রশ্ন</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আপনার শখ কী?</td><td>What is your hobby?</td></tr>
                <tr><td>আপনার জীবনের লক্ষ্য কী?</td><td>What is your aim in life?</td></tr>
                <tr><td>আপনি কী পছন্দ করেন?</td><td>What do you like?</td></tr>
                <tr><td>আপনার আদর্শ কে?</td><td>Who is your idol?</td></tr>
                <tr><td>আপনার প্রিয় খাবার কী?</td><td>What is your favorite food?</td></tr>
            </table>
        `
    },
    {
        title: "৬১. বিবিধ বাক্য - ১ (Miscellaneous 1)",
        content: `
            <h2>মিশ্র বাক্য</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>আমার মনে নেই।</td><td>I don't remember.</td></tr>
                <tr><td>আলোটা জ্বালিয়ে দাও।</td><td>Switch on the light.</td></tr>
                <tr><td>জুতা খুলে প্রবেশ করুন।</td><td>Take off your shoes and enter.</td></tr>
                <tr><td>এটা কোনো ব্যাপার না।</td><td>It doesn't matter.</td></tr>
                <tr><td>বৃষ্টি থামল।</td><td>The rain stopped.</td></tr>
                <tr><td>সে ভালো ইংরেজি বলে।</td><td>He speaks good English.</td></tr>
            </table>
        `
    },
    {
        title: "৬২. বিবিধ বাক্য - ২ (Miscellaneous 2)",
        content: `
            <h2>মিশ্র বাক্য</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>তোমার সাহস কত!</td><td>How dare you!</td></tr>
                <tr><td>লজ্জা করে না?</td><td>Aren't you ashamed?</td></tr>
                <tr><td>তুমি একটা প্রতারক।</td><td>You are a cheater.</td></tr>
                <tr><td>মুখে লাগাম দাও।</td><td>Hold your tongue.</td></tr>
                <tr><td>তোমার কাজ করো।</td><td>Mind your own business.</td></tr>
            </table>
        `
    },
    {
        title: "৬৩. প্রবাদ প্রবচন - ১ (Proverbs 1)",
        content: `
            <h2>জনপ্রিয় প্রবাদ</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>অতি লোভে তাঁতি নষ্ট।</td><td>Grasp all, lose all.</td></tr>
                <tr><td>আয় বুঝে ব্যয় কর।</td><td>Cut your coat according to your cloth.</td></tr>
                <tr><td>ইচ্ছা থাকলে উপায় হয়।</td><td>Where there is a will, there is a way.</td></tr>
                <tr><td>একতাই বল।</td><td>Unity is strength.</td></tr>
                <tr><td>কষ্ট না করলে কেষ্ট মেলে না।</td><td>No pains, no gains.</td></tr>
            </table>
        `
    },
    {
        title: "৬৪. প্রবাদ প্রবচন - ২ (Proverbs 2)",
        content: `
            <h2>জনপ্রিয় প্রবাদ</h2>
            <table border="1" style="width:100%; border-collapse:collapse;">
                <tr style="background:#eee;"><th>বাংলা</th><th>English</th></tr>
                <tr><td>চোর পালালে বুদ্ধি বাড়ে।</td><td>To be wise after the event.</td></tr>
                <tr><td>ঝোপ বুঝে কোপ মার।</td><td>Strike while the iron is hot.</td></tr>
                <tr><td>ঢিলটি মারলে পাটকেলটি খেতে হয়।</td><td>Tit for tat.</td></tr>
                <tr><td>নাই মামার চেয়ে কানা মামা ভালো।</td><td>Something is better than nothing.</td></tr>
                <tr><td>মানুষ মাত্রই ভুল করে।</td><td>To err is human.</td></tr>
            </table>
        `
    },
    {
        title: "৬৫. লেখক পরিচিতি ও শেষ কথা",
        content: `
            <h2>সমাপ্তি</h2>
            <p>অভিনন্দন! আপনি ৬৫টি অধ্যায়ের মাধ্যমে দৈনন্দিন জীবনের প্রায় সব পরিস্থিতির ইংরেজি শিখে ফেলেছেন। এগুলো নিয়মিত চর্চা করুন।</p>
            
            <div style="text-align:center; margin-top:20px;">
                

[Image of author]

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
            </div>
            
            <p style="text-align:center; margin-top:30px; color:#555;">
                Keep Learning, Keep Growing!
            </p>
        `
    },
    {
        title: "১. Sentence বা বাক্য কী?",
        content: `
            <h2>বাক্য গঠনের প্রাথমিক ধারণা</h2>
            <p>কতগুলো শব্দ পাশাপাশি বসে যদি মনের ভাব সম্পূর্ণরুপে প্রকাশ করে, তবে তাকে Sentence বলে।</p>
            
            

[Image of sentence_structure_basics]


            <div class="rule-box">
                <strong>মৌলিক গঠন (Basic Structure):</strong><br>
                Subject (কর্তা) + Verb (ক্রিয়া) + Object/Extension (বাকি অংশ)
            </div>

            <div class="example-box">
                <p>I (Sub) + eat (Verb) + rice (Obj).</p>
                <p>He (Sub) + goes (Verb) + to school (Ext).</p>
            </div>
        `
    },
    {
        title: "২. Subject ও Predicate চেনার উপায়",
        content: `
            <h2>বাক্যের দুটি প্রধান অংশ</h2>
            <ul>
                <li><strong>Subject (উদ্দেশ্য):</strong> যে কাজ করে বা যার সম্পর্কে কিছু বলা হয়। (Rahim, The Cat, Happiness)</li>
                <li><strong>Predicate (বিধেয়):</strong> Subject সম্পর্কে যা বলা হয়। (Verb থেকে বাকি সবটুকু)</li>
            </ul>
            
            <p>Example: <strong>Birds</strong> (Sub) <strong>fly in the sky</strong> (Predicate).</p>
        `
    },
    {
        title: "৩. Object চেনার ম্যাজিক",
        content: `
            <h2>Object (কর্ম) বের করার নিয়ম</h2>
            <p>অনেক ছাত্র Object এবং Extension এর মধ্যে গুলিয়ে ফেলে।</p>
            
            <div class="rule-box">
                Verb কে <strong>'কি' (What)</strong> বা <strong>'কাকে' (Whom)</strong> দিয়ে প্রশ্ন করলে যে উত্তর পাওয়া যায়, তাই Object.
            </div>

            <div class="example-box">
                <p>I play football. (কি খেলি? - ফুটবল। তাই Football হলো Object)</p>
                <p>I go to school. (কি যাই? কাকে যাই? - উত্তর নেই। তাই School এখানে Object না, এটি Extension বা Adverb).</p>
            </div>
        `
    },
    {
        title: "৪. অর্থভেদে বাক্যের ৫ প্রকারভেদ",
        content: `
            <h2>৫ ধরণের বাক্য গঠন</h2>
            <ol>
                <li><strong>Assertive:</strong> সাধারণ বর্ণনা। (He is a student.)</li>
                <li><strong>Interrogative:</strong> প্রশ্ন করা। (Is he a student?)</li>
                <li><strong>Imperative:</strong> আদেশ/অনুরোধ। (Open the book.)</li>
                <li><strong>Optative:</strong> ইচ্ছা/প্রার্থনা। (May you shine.)</li>
                <li><strong>Exclamatory:</strong> আবেগ। (How nice it is!)</li>
            </ol>
        `
    },
    {
        title: "৫. 'Be Verb' দিয়ে বাক্য গঠন",
        content: `
            <h2>Am, Is, Are, Was, Were এর ব্যবহার</h2>
            <p>যখন কোনো 'কাজ' করা বোঝায় না, শুধু কারো পরিচয় বা অবস্থা বোঝায়।</p>
            
            <div class="rule-box">
                Sub + Be Verb + Noun/Adjective
            </div>

            <ul>
                <li>I am a teacher. (পরিচয়)</li>
                <li>She is beautiful. (অবস্থা/গুণ)</li>
                <li>They were tired. (অতীত অবস্থা)</li>
            </ul>
        `
    },
    {
        title: "৬. 'Have Verb' দিয়ে বাক্য গঠন",
        content: `
            <h2>মালিকানা বোঝাতে (Have, Has, Had)</h2>
            <p>কারো কাছে কিছু 'আছে' বা 'ছিল' বোঝাতে।</p>
            
            <div class="rule-box">
                Sub + Have/Has/Had + Object
            </div>

            <ul>
                <li>I have a pen. (আমার একটি কলম আছে)</li>
                <li>He has a car. (তার গাড়ি আছে)</li>
                <li>I had a dream. (আমার একটি স্বপ্ন ছিল)</li>
            </ul>
        `
    },
    {
        title: "৭. Introductory 'There' এর ব্যবহার",
        content: `
            <h2>কোথাও কিছু 'আছে' বোঝাতে</h2>
            <p>যখন বাক্যের শুরুতে কোনো নির্দিষ্ট Subject পাওয়া যায় না, এবং কোনো স্থানে কিছু আছে বা নেই বোঝায়।</p>
            
            <div class="rule-box">
                There is (একবচন) / There are (বহুবচন) + বস্তু + স্থান
            </div>

            <div class="example-box">
                <p>টেবিলে একটি বই আছে - <strong>There is</strong> a book on the table.</p>
                <p>আমাদের গ্রামে একটি স্কুল আছে - <strong>There is</strong> a school in our village.</p>
                <p>পুকুরে অনেক মাছ আছে - <strong>There are</strong> many fishes in the pond.</p>
            </div>
        `
    },
    {
        title: "৮. Introductory 'It' এর ব্যবহার",
        content: `
            <h2>সময়, আবহাওয়া ও দূরত্ব বোঝাতে</h2>
            <p>জড় বস্তুর ক্ষেত্রে বা সময় বোঝাতে Subject হিসেবে 'It' ব্যবহৃত হয়।</p>
            
            <ul>
                <li>এখন সকাল ১০টা - <strong>It is</strong> 10 am now.</li>
                <li>আজ খুব গরম - <strong>It is</strong> very hot today.</li>
                <li>বৃষ্টি হচ্ছে - <strong>It is</strong> raining.</li>
            </ul>
        `
    },
    {
        title: "৯. Modal Verbs দিয়ে বাক্য গঠন",
        content: `
            <h2>Can, Could, Should, Must</h2>
            <p>ক্ষমতা, সম্ভাবনা বা উচিত অর্থে।</p>
            
            <div class="rule-box">
                Sub + Modal + V1 (Main Verb) + Ext.
            </div>

            <ul>
                <li>I <strong>can</strong> do it. (পারি)</li>
                <li>You <strong>should</strong> go. (উচিত)</li>
                <li>We <strong>must</strong> obey laws. (অবশ্যই)</li>
                <li>It <strong>may</strong> rain. (সম্ভাবনা)</li>
            </ul>
        `
    },
    {
        title: "১০. প্রশ্ন তৈরির কৌশল (Wh-Questions)",
        content: `
            <h2>Wh-Word দিয়ে প্রশ্ন গঠন</h2>
            <p>Structure: <strong>Wh-Word + Aux. Verb + Subject + Main Verb?</strong></p>
            
            <div class="example-box">
                <p>Where are you going?</p>
                <p>What does he want?</p>
                <p>Why are you crying?</p>
            </div>
            

[Image of wh_questions]

        `
    },
    {
        title: "১১. Yes/No Question তৈরির কৌশল",
        content: `
            <h2>Auxiliary Verb দিয়ে প্রশ্ন</h2>
            <p>যে প্রশ্নের উত্তর হ্যাঁ বা না দিয়ে দেওয়া যায়।</p>
            
            <div class="rule-box">
                Aux. Verb + Subject + Main Verb + Ext?
            </div>

            <ul>
                <li><strong>Do</strong> you like tea?</li>
                <li><strong>Did</strong> he come?</li>
                <li><strong>Have</strong> you eaten?</li>
            </ul>
        `
    },
    {
        title: "১২. Negative Sentence তৈরির নিয়ম",
        content: `
            <h2>না-বোধক বাক্য</h2>
            <p>সাহায্যকারী ভার্বের পরে 'Not' বসালেই বাক্য নেগেটিভ হয়ে যায়।</p>
            
            <ul>
                <li>I am <strong>not</strong> happy.</li>
                <li>He does <strong>not</strong> (doesn't) know.</li>
                <li>They did <strong>not</strong> play.</li>
            </ul>
            <p>Note: Tense অনুযায়ী Do/Does/Did আনতে হয় যদি অন্য Aux Verb না থাকে।</p>
        `
    },
    {
        title: "১৩. Imperative Sentence (আদেশ/অনুরোধ)",
        content: `
            <h2>Subject ছাড়া বাক্য!</h2>
            <p>এই বাক্যে 'You' উহ্য থাকে এবং সরাসরি Verb দিয়ে শুরু হয়।</p>
            
            <ul>
                <li><strong>Open</strong> the door. (আদেশ)</li>
                <li><strong>Please help</strong> me. (অনুরোধ)</li>
                <li><strong>Don't run</strong> in the sun. (নিষেধ)</li>
                <li><strong>Let us</strong> go out. (প্রস্তাব)</li>
            </ul>
        `
    },
    {
        title: "১৪. বাক্য বড় করার কৌশল - ১ (Adjective)",
        content: `
            <h2>Adjective ব্যবহার করে বাক্য বড় করা</h2>
            <p>Noun এর আগে Adjective বসিয়ে বাক্য সুন্দর ও বড় করা যায়।</p>
            
            <div class="example-box">
                <p>Simple: The girl is walking.</p>
                <p>Better: The <strong>little</strong> girl is walking.</p>
                <p>Best: The <strong>cute little</strong> girl is walking.</p>
            </div>
        `
    },
    {
        title: "১৫. বাক্য বড় করার কৌশল - ২ (Preposition)",
        content: `
            <h2>Prepositional Phrase এর ব্যবহার</h2>
            <p>Preposition দিয়ে স্থানের বা সময়ের বিবরণ যোগ করে বাক্য অসীম পর্যন্ত বড় করা যায়।</p>
            
            <p><strong>Step 1:</strong> I saw a bird.</p>
            <p><strong>Step 2:</strong> I saw a bird <strong>in the tree</strong>.</p>
            <p><strong>Step 3:</strong> I saw a bird in the tree <strong>beside my house</strong>.</p>
            <p><strong>Step 4:</strong> I saw a bird in the tree beside my house <strong>in the morning</strong>.</p>
        `
    },
    {
        title: "১৬. Infinitive (To + Verb) এর ব্যবহার",
        content: `
            <h2>উদ্দেশ্য বোঝাতে 'To'</h2>
            <p>কোনো কাজ 'করতে' বা 'খেতে' (তে বিভক্তি) বোঝালে To + V1 বসে।</p>
            
            <ul>
                <li>আমি ইংরেজি শিখতে চাই - I want <strong>to learn</strong> English.</li>
                <li>সে এখানে কাজ করতে এসেছে - He came here <strong>to work</strong>.</li>
                <li>বাঁচা কঠিন - To live is hard.</li>
            </ul>
        `
    },
    {
        title: "৭. Gerund (Verb+ing) দিয়ে বাক্য গঠন",
        content: `
            <h2>Verb যখন Noun এর কাজ করে</h2>
            <p>কাজের নাম বোঝাতে Verb এর সাথে ing যুক্ত হয়ে Subject বা Object হতে পারে।</p>
            
            <ul>
                <li><strong>Walking</strong> is good for health. (হাঁটা স্বাস্থ্যের জন্য ভালো)</li>
                <li>I like <strong>swimming</strong>. (আমি সাঁতার পছন্দ করি)</li>
            </ul>
        `
    },
    {
        title: "১৮. Participle দিয়ে বাক্য গঠন",
        content: `
            <h2>Present Participle (চলমান অবস্থা)</h2>
            <p>Verb+ing যখন Adjective এর কাজ করে।</p>
            
            <div class="example-box">
                <p>আমি একটি উড়ন্ত পাখি দেখলাম - I saw a <strong>flying</strong> bird.</p>
                <p>ঘুমন্ত কুকুরটিকে ডেকো না - Don't disturb the <strong>sleeping</strong> dog.</p>
            </div>
        `
    },
    {
        title: "১৯. Linking Words (বাক্য জোড়া লাগানো)",
        content: `
            <h2>Connectors এর ব্যবহার</h2>
            <p>দুটি বাক্যকে এক করতে And, But, Or, So ব্যবহার করা হয়।</p>
            
            <ul>
                <li>He is poor <strong>but</strong> honest.</li>
                <li>Study hard <strong>or</strong> you will fail.</li>
                <li>I was ill, <strong>so</strong> I could not come.</li>
            </ul>
        `
    },
    {
        title: "২০. Relative Pronoun (Who, Which, That)",
        content: `
            <h2>দুটি বাক্যের সম্পর্ক তৈরি</h2>
            <p>ব্যক্তির জন্য Who, বস্তুর জন্য Which/That বসে।</p>
            
            <div class="example-box">
                <p>I know the man <strong>who</strong> came here.</p>
                <p>This is the pen <strong>which</strong> I bought.</p>
            </div>
        `
    },
    {
        title: "২১. Conditional Sentences (শর্তযুক্ত বাক্য)",
        content: `
            <h2>If (যদি) এর ব্যবহার</h2>
            <p>১. <strong>1st Conditional:</strong> If + Present + Future.<br>
            (If you come, I will go.)</p>
            
            <p>২. <strong>2nd Conditional:</strong> If + Past Ind. + would/could.<br>
            (If you came, I would go.)</p>
            
            <p>৩. <strong>3rd Conditional:</strong> If + Past Perfect + would have.<br>
            (If you had come, I would have gone.)</p>
        `
    },
    {
        title: "২২. Passive Voice দিয়ে বাক্য গঠন",
        content: `
            <h2>কাজের গুরুত্ব বেশি হলে</h2>
            <p>যখন কে কাজ করেছে তা জরুরি নয়, কাজটিই জরুরি।</p>
            
            <div class="rule-box">
                Obj + Aux + V3 + (by sub)
            </div>
            
            <ul>
                <li>চোরটি ধরা পড়েছে - The thief <strong>was caught</strong>. (কে ধরেছে বলা নেই)</li>
                <li>ইংরেজি সারা বিশ্বে বলা হয় - English <strong>is spoken</strong> all over the world.</li>
            </ul>
        `
    },
    {
        title: "২৩. Causative Verbs (কাউকে দিয়ে করানো)",
        content: `
            <h2>Make, Get, Have, Let</h2>
            <p>নিজে না করে অন্যকে দিয়ে কাজ করানো বোঝাতে।</p>
            
            <ul>
                <li>আমি তাকে দিয়ে গাড়িটি ধুয়ালাম - I <strong>made</strong> him wash the car.</li>
                <li>আমি চুল কাটালাম - I <strong>got</strong> my hair cut.</li>
                <li>আমাকে যেতে দাও - <strong>Let</strong> me go.</li>
            </ul>
        `
    },
    {
        title: "২৪. Simple Sentence (সরল বাক্য)",
        content: `
            <h2>Simple Sentence চেনার উপায়</h2>
            <p>যে বাক্যে মাত্র একটি Subject এবং একটি Finite Verb থাকে।</p>
            
            <p>Example: <strong>Having finished</strong> the work, he went home. (এখানে went একমাত্র মূল ভার্ব)</p>
        `
    },
    {
        title: "২৫. Compound Sentence (যৌগিক বাক্য)",
        content: `
            <h2>Compound Sentence গঠন</h2>
            <p>দুটি স্বাধীন বাক্য And, But, Or দ্বারা যুক্ত থাকে।</p>
            
            <p>Example: He finished the work <strong>and</strong> went home.</p>
        `
    },
    {
        title: "২৬. Complex Sentence (জটিল বাক্য)",
        content: `
            <h2>Complex Sentence গঠন</h2>
            <p>একটি প্রধান বাক্য এবং এক বা একাধিক নির্ভরশীল বাক্য থাকে। (Since, As, When, Though ইত্যাদি থাকে)।</p>
            
            <p>Example: <strong>When</strong> he finished the work, he went home.</p>
            
        `
    },
    {
        title: "২৭. Transformation (বাক্য পরিবর্তন কৌশল)",
        content: `
            <h2>অর্থ ঠিক রেখে গঠন পরিবর্তন</h2>
            <ul>
                <li><strong>Sim:</strong> Being poor, he is honest.</li>
                <li><strong>Com:</strong> He is poor but honest.</li>
                <li><strong>Complex:</strong> Though he is poor, he is honest.</li>
            </ul>
        `
    },
    {
        title: "২৮. Degree of Comparison দিয়ে বাক্য",
        content: `
            <h2>তুলনামূলক বাক্য</h2>
            <ul>
                <li><strong>Positive:</strong> No other boy is as good as Rahim.</li>
                <li><strong>Comparative:</strong> Rahim is better than any other boy.</li>
                <li><strong>Superlative:</strong> Rahim is the best boy.</li>
            </ul>
        `
    },
    {
        title: "২৯. So...that / Too...to",
        content: `
            <h2>এতই যে...</h2>
            <ul>
                <li><strong>Too...to (নেতিবাচক):</strong> He is <strong>too</strong> weak <strong>to</strong> walk. (সে এতই দুর্বল যে হাঁটতে পারে না)</li>
                <li><strong>So...that:</strong> He is <strong>so</strong> weak <strong>that</strong> he cannot walk.</li>
            </ul>
        `
    },
    {
        title: "৩০. Inversion (জোর দেওয়া)",
        content: `
            <h2>Verb যখন Subject এর আগে আসে</h2>
            <p>বাক্যে জোর দেওয়ার জন্য বা নাটকীয়তার জন্য ব্যবহৃত হয়।</p>
            
            <ul>
                <li><strong>Hardly had</strong> I reached the station when the train left.</li>
                <li><strong>Never have</strong> I seen such a tiger.</li>
            </ul>
        `
    },
    {
        title: "৩১. Subjunctive Mood (ইচ্ছা/পরামর্শ)",
        content: `
            <h2>Advanced Grammar</h2>
            <p>গুরুত্বপূর্ণ পরামর্শ বা অবাস্তব কল্পনায় Verb এর বেস ফর্ম বসে।</p>
            
            <ul>
                <li>I suggest that he <strong>go</strong> there. (goes হবে না)</li>
                <li>It is essential that she <strong>be</strong> present.</li>
            </ul>
        `
    },
    {
        title: "৩২. Dangling Modifier (সতর্কতা)",
        content: `
            <h2>বাক্য গঠনের সাধারণ ভুল</h2>
            <p>ভুল: Walking down the road, a tree fell on him. (গাছ হাঁটছিল না!)</p>
            <p>সঠিক: While <strong>he was walking</strong> down the road, a tree fell on him.</p>
        `
    },
    {
        title: "৩৩. Parallelism (সামঞ্জস্য)",
        content: `
            <h2>বাক্যের সৌন্দর্য বৃদ্ধি</h2>
            <p>বাক্যের বিভিন্ন অংশের গঠন একই রকম হওয়া উচিত।</p>
            
            <p>ভুল: She likes cooking, jogging and <strong>to read</strong>.</p>
            <p>সঠিক: She likes cooking, jogging and <strong>reading</strong>. (সবগুলো ing)</p>
        `
    },
    {
        title: "৩৪. As if / As though",
        content: `
            <h2>সে এমন ভাব করে যেন...</h2>
            <p>As if এর আগে Present থাকলে পরে Past হয়। আগে Past থাকলে পরে Past Perfect হয়।</p>
            
            <ul>
                <li>He talks <strong>as if</strong> he <strong>knew</strong> everything.</li>
                <li>He talked <strong>as if</strong> he <strong>had known</strong> everything.</li>
            </ul>
        `
    },
    {
        title: "৩৫. Used to vs Be Used to",
        content: `
            <h2>অভ্যাস বোঝাতে</h2>
            <ul>
                <li><strong>Used to + V1:</strong> অতীতের অভ্যাস। (I used to smoke.)</li>
                <li><strong>Am/is/are used to + V+ing:</strong> বর্তমানে অভ্যস্ত। (I am used to smoking.)</li>
            </ul>
        `
    },
    {
        title: "৩৬. Would rather / Had better",
        content: `
            <h2>বরং ভালো / তবুও</h2>
            <ul>
                <li>I <strong>would rather</strong> die <strong>than</strong> beg. (আমি বরং মরব তবু ভিক্ষা করব না)</li>
                <li>You <strong>had better</strong> go home. (তোমার বরং বাড়ি যাওয়াই ভালো)</li>
            </ul>
        `
    },
    {
        title: "৩৭. Appositive (অতিরিক্ত তথ্য)",
        content: `
            <h2>কমা দিয়ে পরিচয় দেওয়া</h2>
            <p>Noun এর পরে কমা দিয়ে তার সম্পর্কে অতিরিক্ত তথ্য দেওয়া।</p>
            
            <p>Rahim, <strong>the captain of our class</strong>, is a good boy.</p>
        `
    },
    {
        title: "৩৮. Redundancy (অপ্রয়োজনীয় শব্দ বর্জন)",
        content: `
            <h2>স্মার্ট বাক্য গঠন</h2>
            <p>একই অর্থবোধক দুটি শব্দ একসাথে ব্যবহার করা যাবে না।</p>
            
            <ul>
                <li>ভুল: Please <strong>repeat again</strong>.</li>
                <li>সঠিক: Please <strong>repeat</strong>. (Repeat মানেই পুনরায় করা)</li>
                <li>ভুল: <strong>Return back</strong>. -> সঠিক: <strong>Return</strong>.</li>
            </ul>
        `
    },
    {
        title: "৩৯. বাক্য জোড়ার জন্য Advanced Connectors",
        content: `
            <h2>Writing Skill বাড়ানোর জন্য</h2>
            <ul>
                <li><strong>Moreover/Furthermore:</strong> আরও যোগ করতে।</li>
                <li><strong>However/Nevertheless:</strong> বিপরীত কিছু বলতে।</li>
                <li><strong>Therefore/Consequently:</strong> ফলাফল বোঝাতে।</li>
                <li><strong>On the other hand:</strong> অন্যদিকে।</li>
            </ul>
        `
    },
    {
        title: "৪০. লেখক পরিচিতি ও সমাপ্তি",
        content: `
            <h2>Sentence Making কোর্স সমাপ্তি</h2>
            <p>বাক্য গঠন হলো একটি আর্ট। এই ৪০টি অধ্যায় আত্মস্থ করলে আপনি যেকোনো পরিস্থিতিতে সাবলীল ইংরেজি লিখতে ও বলতে পারবেন।</p>
            
            <div style="text-align:center; margin-top:20px;">
                

[Image of author]

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
            </div>
            
            <p style="text-align:center; margin-top:30px; color:#555;">
                Happy Learning!
            </p>
        `
    },
    // ==========================================
    // PART 1: PUNCTUATION (বিরাম চিহ্ন) ১-২০
    // ==========================================
    {
        title: "১. Punctuation পরিচিতি",
        content: `
            <h2>Punctuation বা বিরাম চিহ্ন কী?</h2>
            <p>কথা বলার সময় আমরা মাঝে মাঝে থামি বা গলার স্বর পরিবর্তন করি। লেখার সময় এই থামা বা স্বর পরিবর্তন বোঝানোর জন্য যে চিহ্নগুলো ব্যবহার করা হয়, তাকে Punctuation Marks বলে।</p>
            
            

            <div class="rule-box">
                <strong>কেন জরুরি?</strong><br>
                সঠিক চিহ্ন না দিলে বাক্যের অর্থ বদলে যেতে পারে।<br>
                যেমন: "Let's eat, Grandma!" (চলো খাই, দাদি) বনাম "Let's eat Grandma!" (চলো দাদিকে খাই!)।
            </div>
        `
    },
    {
        title: "২. Full Stop (.) এর ব্যবহার",
        content: `
            <h2>Full Stop (পূর্ণচ্ছেদ)</h2>
            <p>সবচেয়ে বেশি ব্যবহৃত চিহ্ন। এটি একটি দীর্ঘ বিরতি নির্দেশ করে।</p>
            
            <ul>
                <li><strong>বাক্যের শেষে:</strong> Assertive, Imperative ও Optative বাক্যের শেষে। (I go home.)</li>
                <li><strong>সংক্ষিপ্ত শব্দে (Abbreviation):</strong> M.A., B.A., U.S.A. (তবে আধুনিক ইংরেজিতে ডট ছাড়াও লেখা হয়: MA, USA).</li>
            </ul>
        `
    },
    {
        title: "৩. Comma (,) - পর্ব ১",
        content: `
            <h2>Comma (কমা) - স্বল্প বিরতি</h2>
            <p>বাক্যের মধ্যে অল্প থামার জন্য কমা ব্যবহৃত হয়।</p>

            <div class="example-box">
                <strong>তালিকা তৈরি করতে:</strong><br>
                I need a pen, a pencil, a book and a rubber.
                <br>(শেষ শব্দ দুটির মাঝে usually 'and' বসে, কমা বসে না)।
            </div>
        `
    },
    {
        title: "৪. Comma (,) - পর্ব ২",
        content: `
            <h2>Comma এর আরও ব্যবহার</h2>
            <ul>
                <li><strong>Vocative Case (সম্বোধন):</strong> Rahim, come here. (রহিম, এদিকে এসো)</li>
                <li><strong>Tag Question:</strong> He is a student, isn't he?</li>
                <li><strong>Yes/No এর পরে:</strong> Yes, I will go. No, I won't.</li>
                <li><strong>Date (তারিখ):</strong> December 16, 1971.</li>
            </ul>
        `
    },
    {
        title: "৫. Question Mark (?)",
        content: `
            <h2>Question Mark (প্রশ্নবোধক চিহ্ন)</h2>
            <p>যেকোনো প্রশ্ন করলেই বাক্যের শেষে এই চিহ্ন বসে।</p>
            
            <div class="example-box">
                <ul>
                    <li>What is your name?</li>
                    <li>Do you like coffee?</li>
                    <li>Didn't you go there?</li>
                </ul>
            </div>
            <p class="note-box">সতর্কতা: Indirect Question এ প্রশ্নবোধক চিহ্ন হয় না। (He asked me what my name was.)</p>
        `
    },
    {
        title: "৬. Exclamation Mark (!)",
        content: `
            <h2>Exclamation Mark (বিস্ময়সূচক চিহ্ন)</h2>
            <p>মনের আকস্মিক আবেগ (সুখ, দুঃখ, ভয়, ঘৃণা) প্রকাশ করতে ব্যবহৃত হয়।</p>
            
            <ul>
                <li><strong>আনন্দ:</strong> Hurrah! We won.</li>
                <li><strong>দুঃখ:</strong> Alas! He is dead.</li>
                <li><strong>বিস্ময়:</strong> What a beautiful bird it is!</li>
                <li><strong>সতর্কতা:</strong> Watch out! (সাবধান!)</li>
            </ul>
        `
    },
    {
        title: "৭. Colon (:)",
        content: `
            <h2>Colon (কোলন)</h2>
            <p>সেমিকোলনের চেয়ে দীর্ঘ বিরতি। সাধারণত কোনো উদাহরণ বা তালিকা শুরু করার আগে বসে।</p>
            
            <div class="example-box">
                <p><strong>Example:</strong> There are two kinds of voice: Active and Passive.</p>
                <p><strong>Dialogue:</strong> Rahim: How are you?</p>
            </div>
        `
    },
    {
        title: "৮. Semicolon (;)",
        content: `
            <h2>Semicolon (সেমিকোলন)</h2>
            <p>কমার চেয়ে বেশি কিন্তু ফুল স্টপের চেয়ে কম বিরতি। দুটি স্বাধীন বাক্যকে সংযুক্ত করতে (যেখানে but/and নেই) এটি বসে।</p>
            
            <div class="example-box">
                <p>He is honest; he is also hard-working.</p>
                <p>To err is human; to forgive is divine.</p>
            </div>
        `
    },
    {
        title: "৯. Apostrophe (') - মালিকানা",
        content: `
            <h2>Apostrophe (লোপ চিহ্ন)</h2>
            <p>মূলত মালিকানা (Possession) বোঝাতে 's ব্যবহৃত হয়।</p>
            
            <ul>
                <li><strong>Rahim's pen:</strong> রহিমের কলম।</li>
                <li><strong>Boy's school:</strong> (একজন বালকের স্কুল - ভুল)</li>
                <li><strong>Boys' school:</strong> (বালকদের স্কুল - সঠিক। s এর পরে s থাকলে শুধু চিহ্ন বসে)।</li>
            </ul>
        `
    },
    {
        title: "১০. Apostrophe (') - সংকোচন",
        content: `
            <h2>Contraction বা শব্দ সংকোচন</h2>
            <p>দুটি শব্দকে ছোট করে এক করতে ব্যবহৃত হয়।</p>
            
            <table border="1">
                <tr><th>Full Form</th><th>Short Form</th></tr>
                <tr><td>I am</td><td>I'm</td></tr>
                <tr><td>Do not</td><td>Don't</td></tr>
                <tr><td>It is</td><td>It's</td></tr>
                <tr><td>Cannot</td><td>Can't</td></tr>
            </table>
        `
    },
    {
        title: "১১. Hyphen (-)",
        content: `
            <h2>Hyphen (হাইফেন)</h2>
            <p>যৌগিক শব্দ (Compound word) গঠন করতে ছোট দাগ ব্যবহার করা হয়।</p>
            
            <ul>
                <li>Father-in-law</li>
                <li>Mother-in-law</li>
                <li>Co-operation</li>
                <li>Twenty-five</li>
            </ul>
        `
    },
    {
        title: "১২. Dash (—)",
        content: `
            <h2>Dash (ড্যাশ)</h2>
            <p>হাইফেনের চেয়ে লম্বা দাগ। চিন্তার আকস্মিক পরিবর্তন বোঝাতে ব্যবহৃত হয়।</p>
            
            <div class="example-box">
                <p>He lost everything — money, health, friends.</p>
                <p>If I had money — but why think of the past?</p>
            </div>
        `
    },
    {
        title: "১৩. Quotation Marks (' ' বা \" \")",
        content: `
            <h2>Inverted Commas</h2>
            <p>কারো উক্তি হুবহু তুলে ধরতে ব্যবহৃত হয়।</p>
            
            <ul>
                <li>He said, "I am ill."</li>
                <li>"Help me," she cried.</li>
            </ul>
            <p>বই বা গল্পের নাম লেখার সময়ও ব্যবহার করা যায়: Have you read "Hamlet"?</p>
        `
    },
    {
        title: "১৪. Parentheses / Brackets ( )",
        content: `
            <h2>Brackets বা বন্ধনী</h2>
            <p>বাক্যের ভেতরে অতিরিক্ত তথ্য দিতে এটি ব্যবহার করা হয়। যা বাদ দিলেও বাক্যের অর্থ ঠিক থাকে।</p>
            
            <div class="example-box">
                <p>Karim (my best friend) is coming today.</p>
                <p>The output (see table 5) shows growth.</p>
            </div>
        `
    },
    {
        title: "১৫. Capitalization - নিয়ম ১",
        content: `
            <h2>বড় হাতের অক্ষর কোথায় বসে?</h2>
            
            <div class="rule-box">
                ১. প্রতিটি বাক্যের প্রথম অক্ষর। (He is a boy.)<br>
                ২. ইংরেজি কবিতায় প্রতি লাইনের প্রথম অক্ষর।<br>
                ৩. 'I' (আমি) সর্বনামটি বাক্যের যেখানেই বসুক, সর্বদা Capital হয়।
            </div>
        `
    },
    {
        title: "১৬. Capitalization - নিয়ম ২",
        content: `
            <h2>Proper Noun এর ক্ষেত্রে</h2>
            <p>নির্দিষ্ট নাম বোঝালে সর্বদা প্রথম অক্ষর বড় হাতের হয়।</p>
            
            <ul>
                <li><strong>Person:</strong> Rahim, Karim.</li>
                <li><strong>Place:</strong> Dhaka, London, Bangladesh.</li>
                <li><strong>Day/Month:</strong> Sunday, May (ঋতুর নাম small হয়: summer, winter).</li>
            </ul>
        `
    },
    {
        title: "১৭. Capitalization - নিয়ম ৩",
        content: `
            <h2>উপাধি ও সংক্ষিপ্ত রূপ</h2>
            <ul>
                <li><strong>Title:</strong> The President, The Headmaster.</li>
                <li><strong>God:</strong> আল্লাহ বা সৃষ্টিকর্তার নাম এবং তাঁর সর্বনাম (He/Him) বড় হাতের হয়।</li>
                <li><strong>Abbreviation:</strong> USA, UK, MBBS.</li>
            </ul>
        `
    },
    {
        title: "১৮. বিরাম চিহ্নের সাধারণ ভুল",
        content: `
            <h2>Common Mistakes</h2>
            <p>❌ Its a cat. (ভুল - এর অর্থ 'এর একটি বিড়াল')</p>
            <p>✅ It's a cat. (সঠিক - It is a cat)</p>
            <hr>
            <p>❌ The boys bag. (ভুল)</p>
            <p>✅ The boy's bag. (সঠিক)</p>
        `
    },
    {
        title: "১৯. Punctuation Practice",
        content: `
            <h2>নিজে চেষ্টা করুন</h2>
            <p>নিচের বাক্যটি সঠিক করুন:</p>
            <p><em>what is your name my name is rahim</em></p>
            
            <div class="rule-box">
                <strong>Answer:</strong><br>
                "What is your name?"<br>
                "My name is Rahim."
            </div>
        `
    },
    {
        title: "২০. Punctuation অংশ সমাপ্তি",
        content: `
            <h2>Punctuation টিপস</h2>
            <p>জোরে জোরে পড়ার সময় যেখানে থামতে হয়, লেখার সময় সেখানেই বিরাম চিহ্ন বসান।</p>
            <p>এর পরের চ্যাপ্টার থেকে আমরা শিখব ইংরেজির সঠিক উচ্চারণ বা <strong>Pronunciation</strong>.</p>
        `
    },

    // ==========================================
    // PART 2: PRONUNCIATION (উচ্চারণ) ২১-৪০
    // ==========================================

    {
        title: "২১. Pronunciation পরিচিতি",
        content: `
            <h2>ইংরেজি উচ্চারণ কেন কঠিন?</h2>
            <p>কারণ ইংরেজিতে যা লেখা হয়, সবসময় তা উচ্চারণ করা হয় না। যেমন: 'Put' (পুট) কিন্তু 'But' (বাট)।</p>
            
            

            <div class="rule-box">
                <strong>IPA (International Phonetic Alphabet):</strong><br>
                ইংরেজি সঠিক উচ্চারণের জন্য IPA সিম্বল শেখা জরুরি। আমরা এখানে সহজ বাংলায় টেকনিক শিখব।
            </div>
        `
    },
    {
        title: "২২. Syllable (শব্দাংশ)",
        content: `
            <h2>Syllable বা শ্বাসাঘাত</h2>
            <p>একটি শব্দের যতটুকু অংশ একবারে উচ্চারণ করা যায়।</p>
            
            <ul>
                <li><strong>Mono-syllable (১টি):</strong> Pen, Cat, Dog.</li>
                <li><strong>Di-syllable (২টি):</strong> Fa-ther, Sis-ter.</li>
                <li><strong>Tri-syllable (৩টি):</strong> Beau-ti-ful.</li>
                <li><strong>Poly-syllable (বহু):</strong> Ex-am-i-na-tion.</li>
            </ul>
        `
    },
    {
        title: "২৩. Stress (জোর দেওয়া)",
        content: `
            <h2>Word Stress</h2>
            <p>ইংরেজি একটি Rhythm বা ছন্দময় ভাষা। সব শব্দে সমান জোর দেওয়া হয় না।</p>
            
            <div class="example-box">
                <p><strong>Pho</strong>-to-graph (ফোর ওপর জোর)</p>
                <p>Pho-<strong>tog</strong>-ra-pher (টগ এর ওপর জোর)</p>
            </div>
            <p>ভুল জায়গায় জোর দিলে বিদেশীরা আপনার কথা বুঝবে না।</p>
        `
    },
    {
        title: "২৪. Silent Letters (A-D)",
        content: `
            <h2>অনুচ্চারিত বর্ণ</h2>
            <p>কিছু শব্দে লেটার থাকলেও উচ্চারণ হয় না।</p>
            
            <ul>
                <li><strong>B:</strong> Comb (কোম - ব সাইলেন্ট), Bomb (বম), Thumb (থাম)।</li>
                <li><strong>C:</strong> Muscle (মাসল), Scissors (সিজার্স)।</li>
                <li><strong>D:</strong> Wednesday (ওয়েনস-ডে), Handsome (হ্যানসাম)।</li>
            </ul>
        `
    },
    {
        title: "২৫. Silent Letters (E-H)",
        content: `
            <h2>অনুচ্চারিত বর্ণ (E, G, H)</h2>
            
            <ul>
                <li><strong>E (শেষে):</strong> Name (নেইম), Come, Love. (শেষে E থাকলে উচ্চারণ হয় না)।</li>
                <li><strong>G:</strong> Sign (সাইন), Design (ডিজাইন)।</li>
                <li><strong>H:</strong> Hour (আওয়ার), Honest (অনেস্ট), Ghost (গোস্ট)।</li>
            </ul>
        `
    },
    {
        title: "২৬. Silent Letters (K, L, W)",
        content: `
            <h2>K, L এবং W এর সাইলেন্ট রুলস</h2>
            
            <ul>
                <li><strong>K:</strong> Knife (নাইফ), Know (নো), Knee (নী)। (N এর আগে K সাইলেন্ট থাকে)।</li>
                <li><strong>L:</strong> Walk (ওয়াক), Talk (টক), Half (হাফ), Calm (কাম)।</li>
                <li><strong>W:</strong> Write (রাইট), Wrong (রং), Two (টু)।</li>
            </ul>
        `
    },
    {
        title: "২৭. 'P' বনাম 'F' (বাঙালিদের সমস্যা)",
        content: `
            <h2>P এবং F এর সঠিক উচ্চারণ</h2>
            <p>আমরা অনেক সময় P কে F এর মতো বলি। এটা ভুল।</p>
            
            <div class="rule-box">
                <li><strong>P (প):</strong> দুই ঠোঁট বন্ধ করে বাতাস বের করে 'প' বলতে হবে। (Pen, Pot).</li>
                <li><strong>F (ফ):</strong> উপরের দাঁত দিয়ে নিচের ঠোঁট কামড়ে ধরে বাতাস বের করতে হবে। (Fan, Fish).</li>
            </div>
            
        `
    },
    {
        title: "২৮. 'V' বনাম 'B' (খুব গুরুত্বপূর্ণ)",
        content: `
            <h2>V এবং B এর পার্থক্য</h2>
            <p>বেশিরভাগ বাঙালি V কে 'ভ' বলে, যা ভুল।</p>
            
            <table border="1">
                <tr><th>B (ব/ভ)</th><th>V (ভ্ - ভাইব্রেশন)</th></tr>
                <tr><td>দুই ঠোঁট মিলে হবে।</td><td>উপরের দাঁত নিচের ঠোঁট স্পর্শ করবে (F এর মতো), কিন্তু গলায় আওয়াজ হবে।</td></tr>
                <tr><td><strong>Best</strong> (বেস্ট)</td><td><strong>Vest</strong> (ভেস্ট - গাড়ির মতো শব্দ হবে)</td></tr>
                <tr><td><strong>Ban</strong></td><td><strong>Van</strong></td></tr>
            </table>
        `
    },
    {
        title: "২৯. 'S' এবং 'Sh' এর পার্থক্য",
        content: `
            <h2>S (স) vs SH (শ)</h2>
            <p>অনেকে 'Same' কে 'শেইম' বলে ফেলেন।</p>
            
            <ul>
                <li><strong>S (স):</strong> জিহ্বা দাঁতের পেছনে থাকবে। (Sun, Seat, See).</li>
                <li><strong>SH (শ):</strong> ঠোঁট গোল হবে এবং জিহ্বা পেছনে যাবে। (Ship, Sheep, Shoe).</li>
            </ul>
            <p>Practice: She sells sea shells on the sea shore.</p>
        `
    },
    {
        title: "৩০. 'TH' এর উচ্চারণ (The vs Thank)",
        content: `
            <h2>TH এর দুটি উচ্চারণ</h2>
            
            <div class="rule-box">
                জিহ্বার আগা দুই দাঁতের মাঝখানে রেখে বাতাস বের করতে হবে।
            </div>

            <ol>
                <li><strong>The (দ):</strong> গলার ভেতর থেকে আওয়াজ আসবে। (This, That, Mother).</li>
                <li><strong>Thank (থ):</strong> শুধু বাতাস বের হবে। (Think, Three, Month).</li>
            </ol>
            
        `
    },
    {
        title: "৩১. 'Ch' এর ৩টি উচ্চারণ",
        content: `
            <h2>CH এর ভেলকি</h2>
            <ol>
                <li><strong>চ (Chair):</strong> অধিকাংশ সময়। (Chain, Cheese).</li>
                <li><strong>ক (Character):</strong> গ্রিক শব্দ হলে। (Chemist, Technology, Stomach).</li>
                <li><strong>শ (Machine):</strong> ফ্রেঞ্চ শব্দ হলে। (Chef, Champagne).</li>
            </ol>
        `
    },
    {
        title: "৩২. Vowel Sounds (Short vs Long)",
        content: `
            <h2>টান হবে নাকি হবে না?</h2>
            
            <ul>
                <li><strong>Short I:</strong> Sit (সিট - বসা). দ্রুত বলতে হবে।</li>
                <li><strong>Long I:</strong> Seat (সীইট - আসন). টেনে বলতে হবে।</li>
            </ul>
            <p>একইভাবে: Ship (জাহাজ) vs Sheep (ভেড়া)।</p>
            <p>Full (ভরা) vs Fool (বোকা)।</p>
        `
    },
    {
        title: "৩৩. Schwa (ə) - অলস সাউন্ড",
        content: `
            <h2>The Schwa Sound (ə)</h2>
            <p>ইংরেজির সবচেয়ে বেশি ব্যবহৃত সাউন্ড। এটি একটি অস্পষ্ট 'আ' বা 'অ' এর মতো।</p>
            
            <div class="example-box">
                <p>About (উচ্চারণ: 'অ'বাউট - পুরা 'আ' না)</p>
                <p>Banana (উচ্চারণ: ব'ন্যানা)</p>
                <p>Computer (কম্পিউট'অ')</p>
            </div>
            <p>স্ট্রেস থাকে না এমন জায়গায় এই সাউন্ড হয়।</p>
        `
    },
    {
        title: "৩৪. 'R' এর উচ্চারণ (ব্রিটিশ vs আমেরিকান)",
        content: `
            <h2>Car নাকি Caa?</h2>
            
            <ul>
                <li><strong>American:</strong> R এর উচ্চারণ স্পষ্ট করে। (Car, River).</li>
                <li><strong>British:</strong> R যদি শব্দের শেষে থাকে, তবে উচ্চারণ হয় না। (Car -> কা:, Father -> ফাদা:).</li>
            </ul>
            <p>আমাদের দেশে সাধারণত ব্রিটিশ স্টাইল ফলো করা হয়, তবে এখন মিক্সড চলছে।</p>
        `
    },
    {
        title: "৩৫. 'ED' যুক্ত শব্দের উচ্চারণ",
        content: `
            <h2>Past Form (ED) এর ৩টি সাউন্ড</h2>
            
            <ol>
                <li><strong>'ইড' (id):</strong> যদি শব্দের শেষে T বা D থাকে। (Wanted, Needed).</li>
                <li><strong>'ট' (t):</strong> যদি শেষে P, K, S, SH, CH, F থাকে। (Worked -> ওয়ার্কট, Helped -> হেল্পট).</li>
                <li><strong>'ড' (d):</strong> বাকি সব ক্ষেত্রে। (Played -> প্লেড, Loved -> লাভড).</li>
            </ol>
        `
    },
    {
        title: "৩৬. Tongue Twisters - লেভেল ১",
        content: `
            <h2>জিহ্বার ব্যায়াম</h2>
            <p>দ্রুত এবং স্পষ্ট কথা বলার জন্য এগুলো প্র্যাকটিস করুন।</p>
            
            <div class="example-box">
                <p>1. Red lorry, yellow lorry.</p>
                <p>2. I scream, you scream, we all scream for ice cream.</p>
                <p>3. Four fine fresh fish for you.</p>
            </div>
        `
    },
    {
        title: "৩৭. Tongue Twisters - লেভেল ২",
        content: `
            <h2>চ্যালেঞ্জিং প্র্যাকটিস</h2>
            <p>এটি P এবং F এর জন্য সেরা:</p>
            <p><em>"Peter Piper picked a peck of pickled peppers."</em></p>
            
            <p>এটি S এবং SH এর জন্য:</p>
            <p><em>"She sells sea shells by the sea shore."</em></p>
        `
    },
    {
        title: "৩৮. Intonation (কথার সুর)",
        content: `
            <h2>Intonation কী?</h2>
            <p>কথার সময় গলার স্বর ওঠানামা করা। রোবটের মতো এক সুরে কথা বলা যাবে না।</p>
            
            <ul>
                <li><strong>Rising:</strong> প্রশ্ন করলে স্বর ওপরে ওঠে। (Do you like it? ↗️)</li>
                <li><strong>Falling:</strong> সাধারণ বাক্যে স্বর নিচে নামে। (Yes, I do. ↘️)</li>
            </ul>
        `
    },
    {
        title: "৩৯. Linking Words (সংযুক্ত কথা)",
        content: `
            <h2>Connected Speech</h2>
            <p>নেটিভ স্পিকাররা শব্দ আলাদা করে বলে না, একটার সাথে আরেকটা লাগিয়ে দেয়।</p>
            
            <div class="example-box">
                <p>Read it -> <strong>Rea-dit</strong> (রি-ডিট)</p>
                <p>Stop it -> <strong>Sto-pit</strong> (স্ট-পিট)</p>
                <p>Good morning -> <strong>G'morning</strong></p>
            </div>
        `
    },
    {
        title: "৪০. লেখক পরিচিতি ও সমাপ্তি",
        content: `
            <h2>কোর্সের সমাপ্তি</h2>
            <p>Punctuation এবং Pronunciation নিয়ে এই দীর্ঘ যাত্রায় সাথে থাকার জন্য ধন্যবাদ। শুদ্ধ উচ্চারণ একদিনে আসে না, এটি অভ্যাসের ব্যাপার। প্রতিদিন আয়নার সামনে দাঁড়িয়ে ইংরেজি বলার প্র্যাকটিস করুন।</p>
            
            <div style="text-align:center; margin-top:20px;">
                

[Image of author]

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
            </div>
            
            <p style="text-align:center; margin-top:30px; color:#555;">
                Speak Confidently!
            </p>
        `
    },
    {
        title: "১. Article বা পদাশ্রিত নির্দেশক কী?",
        content: `
            <h2>Articles পরিচিতি</h2>
            <p>যে শব্দগুলো Noun এর আগে বসে সেই Noun টি নির্দিষ্ট নাকি অনির্দিষ্ট তা নির্দেশ করে, তাকে Article বলে।</p>
            <p>ইংরেজি ভাষায় Article মূলত তিনটি: <strong>A, An, The</strong>.</p>
            
            

            <div class="rule-box">
                <strong>Article ২ প্রকার:</strong>
                <ul>
                    <li><strong>1. Indefinite Article:</strong> A, An (অনির্দিষ্ট করে বোঝায়)।</li>
                    <li><strong>2. Definite Article:</strong> The (নির্দিষ্ট করে বোঝায়)।</li>
                </ul>
            </div>
        `
    },
    {
        title: "২. A এবং An এর সাধারণ ব্যবহার",
        content: `
            <h2>Vowel ও Consonant এর নিয়ম</h2>
            <p>সাধারণত শব্দের প্রথম অক্ষর Vowel হলে An বসে এবং Consonant হলে A বসে।</p>
            
            <table border="1">
                <tr><th>Vowels (A, E, I, O, U)</th><th>Consonants (B, C, D...)</th></tr>
                <tr><td><strong>An</strong> apple</td><td><strong>A</strong> ball</td></tr>
                <tr><td><strong>An</strong> egg</td><td><strong>A</strong> cat</td></tr>
                <tr><td><strong>An</strong> umbrella</td><td><strong>A</strong> pen</td></tr>
            </table>
        `
    },
    {
        title: "৩. Sound বা উচ্চারণের নিয়ম (সবচেয়ে জরুরি)",
        content: `
            <h2>অক্ষর নয়, উচ্চারণই আসল!</h2>
            <p>Article বসানোর সময় শব্দের প্রথম অক্ষরটি কী তা দেখার চেয়ে, তার **উচ্চারণ** কেমন সেটাই বেশি গুরুত্বপূর্ণ।</p>
            
            <div class="rule-box">
                <strong>স্বর্ণসূত্র:</strong> শব্দের শুরুতে যদি 'অ' বা 'আ' এর মতো সাউন্ড আসে তবে An বসে। আর যদি ব্যঞ্জনবর্ণের মতো সাউন্ড আসে তবে A বসে।
            </div>
            

[Image of vowel_sound_chart]

        `
    },
    {
        title: "৪. 'U' এর উচ্চারণ 'Yu' হলে",
        content: `
            <h2>ব্যতিক্রম ১: University</h2>
            <p>শব্দের শুরুতে Vowel (U বা E) থাকা সত্ত্বেও যদি তার উচ্চারণ 'ইউ' (Yu) এর মতো হয়, তবে An না বসে <strong>A</strong> বসে।</p>
            
            <div class="example-box">
                <ul>
                    <li><strong>A</strong> University (উচ্চারণ: ইউ-নিভার্সিটি)</li>
                    <li><strong>A</strong> European (উচ্চারণ: ইউ-রোপিয়ান)</li>
                    <li><strong>A</strong> Union</li>
                    <li><strong>A</strong> Unique idea</li>
                </ul>
            </div>
        `
    },
    {
        title: "৫. 'H' এর উচ্চারণ 'O' হলে",
        content: `
            <h2>ব্যতিক্রম ২: Silent 'H'</h2>
            <p>শব্দের শুরুতে Consonant (H) থাকা সত্ত্বেও যদি H-এর উচ্চারণ না হয়ে পরের Vowel এর উচ্চারণ হয়, তবে <strong>An</strong> বসে।</p>
            
            <div class="example-box">
                <ul>
                    <li><strong>An</strong> Honest man (উচ্চারণ: অনেস্ট - H উহ্য)</li>
                    <li><strong>An</strong> Hour (উচ্চারণ: আওয়ার)</li>
                    <li><strong>An</strong> Heir (উচ্চারণ: এয়ার - উত্তরাধিকারী)</li>
                </ul>
            </div>
            <p>কিন্তু: <strong>A</strong> Horse (এখানে হ উচ্চারিত হয়েছে)।</p>
        `
    },
    {
        title: "৬. 'O' এর উচ্চারণ 'Wa' হলে",
        content: `
            <h2>ব্যতিক্রম ৩: One Taka Note</h2>
            <p>'O' একটি Vowel, কিন্তু এর উচ্চারণ যদি 'ওয়া' (Wa) এর মতো হয়, তবে তার আগে <strong>A</strong> বসে।</p>
            
            <div class="rule-box">
                সহজ কথা: একমাত্র 'One' যুক্ত শব্দের আগেই এই নিয়ম খাটে।
            </div>

            <div class="example-box">
                <ul>
                    <li><strong>A</strong> one taka note.</li>
                    <li><strong>A</strong> one-eyed man.</li>
                </ul>
            </div>
        `
    },
    {
        title: "৭. Abbreviation (সংক্ষিপ্ত শব্দ)",
        content: `
            <h2>সংক্ষিপ্ত পদবীর আগে কী বসবে?</h2>
            <p>প্রথম অক্ষরটি উচ্চারণ করতে গিয়ে যদি Vowel সাউন্ড আসে তবে An, আর Consonant সাউন্ড আসলে A.</p>
            
            <ul>
                <li><strong>M.B.B.S</strong> -> উচ্চারণ 'em' (এ-ম) -> <strong>An</strong> M.B.B.S.</li>
                <li><strong>M.A.</strong> -> উচ্চারণ 'em' (এ-ম) -> <strong>An</strong> M.A.</li>
                <li><strong>B.A.</strong> -> উচ্চারণ 'bi' (ব-ই) -> <strong>A</strong> B.A.</li>
                <li><strong>F.R.C.S</strong> -> উচ্চারণ 'ef' (এ-ফ) -> <strong>An</strong> F.R.C.S.</li>
            </ul>
        `
    },
    {
        title: "৮. পেশা বা পরিচয়ের আগে",
        content: `
            <h2>Occupation এর আগে</h2>
            <p>কারো পেশা বা পরিচয় বোঝাতে Singular Common Noun এর আগে A বা An বসে।</p>
            
            <div class="example-box">
                <ul>
                    <li>He is <strong>an</strong> engineer.</li>
                    <li>My father is <strong>a</strong> teacher.</li>
                    <li>She is <strong>a</strong> doctor.</li>
                </ul>
            </div>
        `
    },
    {
        title: "৯. একক বা সংখ্যা বোঝাতে A/An",
        content: `
            <h2>Unit and Numbers</h2>
            <p>ডজন, শত, হাজার ইত্যাদি সংখ্যার আগে এবং 'প্রতি' (per) অর্থে A বসে।</p>
            
            <ul>
                <li>He bought <strong>a</strong> dozen eggs.</li>
                <li>I earn 500 taka <strong>a</strong> day. (দিনে প্রতি)</li>
                <li>Here are <strong>a</strong> hundred pens.</li>
            </ul>
        `
    },
    {
        title: "১০. কিছু বিশেষ Phrase এ A/An",
        content: `
            <h2>Fixed Phrases</h2>
            <p>এই শব্দগুচ্ছগুলোতে সব সময় A বসে। এগুলো মুখস্থ রাখতে হবে।</p>
            
            <div class="rule-box">
                In <strong>a</strong> hurry (তাড়াহুড়োয়), Tell <strong>a</strong> lie (মিথ্যা বলা), <br>
                Make <strong>a</strong> noise (গোলমাল করা), <strong>A</strong> lot of (প্রচুর)।
            </div>
        `
    },
    {
        title: "১১. Definite Article 'The' এর ব্যবহার শুরু",
        content: `
            <h2>'The' কখন বসে?</h2>
            <p>কোনো ব্যক্তি বা বস্তুকে নির্দিষ্ট করে (Specific) বোঝাতে The বসে।</p>
            
            

            <div class="example-box">
                <p><strong>General:</strong> I need a pen. (যেকোনো একটি কলম)</p>
                <p><strong>Specific:</strong> I need <strong>the</strong> red pen. (নির্দিষ্ট লাল কলমটি)</p>
            </div>
        `
    },
    {
        title: "১২. দ্বিতীয়বার উল্লেখ করলে",
        content: `
            <h2>Second Mention Rule</h2>
            <p>কোনো অনির্দিষ্ট জিনিসের কথা প্রথমবার বললে A/An বসে, কিন্তু একই জিনিসের কথা দ্বিতীয়বার বললে সেটি নির্দিষ্ট হয়ে যায়, তাই The বসে।</p>
            
            <p>Example:<br>
            I saw <strong>a</strong> bird. <strong>The</strong> bird was yellow.<br>
            (প্রথমবার যেকোনো একটি পাখি, পরের বার ওই পাখিটিই নির্দিষ্ট)</p>
        `
    },
    {
        title: "১৩. প্রকৃতিতে যা একটিই আছে",
        content: `
            <h2>Unique Things</h2>
            <p>পৃথিবী, আকাশ, চন্দ্র, সূর্য - যা প্রকৃতিতে অদ্বিতীয় (একটিই আছে), তার আগে The বসে।</p>
            
            <ul>
                <li><strong>The</strong> sun rises in the east.</li>
                <li>Look at <strong>the</strong> moon.</li>
                <li><strong>The</strong> earth is round.</li>
                <li><strong>The</strong> sky is blue.</li>
            </ul>
            
        `
    },
    {
        title: "১৪. ধর্মগ্রন্থ ও পত্রিকার নাম",
        content: `
            <h2>Holy Books & Newspapers</h2>
            
            <div class="rule-box">
                ধর্মগ্রন্থ এবং সংবাদপত্রের নামের আগে সর্বদা The বসে।
            </div>

            <ul>
                <li><strong>The</strong> Holy Quran.</li>
                <li><strong>The</strong> Bible.</li>
                <li><strong>The</strong> Daily Star.</li>
                <li><strong>The</strong> Prothom Alo.</li>
            </ul>
        `
    },
    {
        title: "১৫. নদী, সাগর ও মহাসাগর",
        content: `
            <h2>Water Bodies</h2>
            <p>নদী, সাগর, মহাসাগর, উপসাগরের নামের আগে The বসে।</p>
            
            <ul>
                <li><strong>The</strong> Padma is a big river.</li>
                <li><strong>The</strong> Pacific Ocean (প্রশান্ত মহাসাগর).</li>
                <li><strong>The</strong> Bay of Bengal (বঙ্গোপসাগর).</li>
            </ul>
            <p>Note: কিন্তু কোনো একটি পুকুর বা লেকের (Lake) নামের আগে সাধারণত The বসে না। (Lake Baikal).</p>
        `
    },
    {
        title: "১৬. পর্বতমালা vs পর্বতশৃঙ্গ (Confusing)",
        content: `
            <h2>Mountain Ranges vs Peaks</h2>
            <p>এটা খুব ভালো করে মনে রাখতে হবে:</p>
            
            <div class="rule-box">
                <ul>
                    <li><strong>পর্বতমালা (অনেকগুলো পাহাড়):</strong> The বসে। (The Himalayas, The Alps).</li>
                    <li><strong>একটি পাহাড় বা শৃঙ্গ:</strong> The বসে না। (Mount Everest, Tajingdong).</li>
                </ul>
            </div>
            
        `
    },
    {
        title: "১৭. দ্বীপপুঞ্জ vs একটি দ্বীপ",
        content: `
            <h2>Islands</h2>
            <p>পাহাড়ের মতোই একই নিয়ম:</p>
            <ul>
                <li><strong>দ্বীপপুঞ্জ (Group of Islands):</strong> The Andamans, The Philippines.</li>
                <li><strong>একটি মাত্র দ্বীপ:</strong> Java, Ceylon, Sandwip (The বসে না).</li>
            </ul>
        `
    },
    {
        title: "১৮. জাতি বোঝাতে (Nation)",
        content: `
            <h2>Nation vs Language</h2>
            <p>জাতির নামের আগে The বসে, কিন্তু ভাষার নামের আগে The বসে না।</p>
            
            <div class="example-box">
                <p><strong>The</strong> English are industrious. (ইংরেজ জাতি)</p>
                <p>He speaks English. (ভাষা - No Article)</p>
                <p><strong>The</strong> Rich (ধনীরা), <strong>The</strong> Poor (দরিদ্ররা)।</p>
            </div>
        `
    },
    {
        title: "১৯. Superlative Degree",
        content: `
            <h2>সবচেয়ে ভালো/বড় বোঝাতে</h2>
            <p>Superlative Degree (est বা most युक्त শব্দ) এর আগে সর্বদা The বসে।</p>
            
            <ul>
                <li>He is <strong>the</strong> best boy in the class.</li>
                <li>Use <strong>the</strong> most beautiful flower.</li>
                <li>It is <strong>the</strong> tallest building.</li>
            </ul>
        `
    },
    {
        title: "২০. বাদ্যযন্ত্র (Musical Instruments)",
        content: `
            <h2>বাজানো vs কেনা</h2>
            <p>বাদ্যযন্ত্র বাজানো বোঝালে তার আগে The বসে। কিন্তু কেনা বা সাধারণ বস্তু হিসেবে বোঝালে A/An বসে।</p>
            
            <ul>
                <li>He plays <strong>the</strong> piano. (বাজাচ্ছে)</li>
                <li>I bought <strong>a</strong> piano. (কিনেছি - বস্তু)</li>
            </ul>
        `
    },
    {
        title: "২১. তারিখ ও দিক (Date & Direction)",
        content: `
            <h2>তারিখ ও দিক</h2>
            <ul>
                <li><strong>তারিখ:</strong> The 10th of December / The 21st February.</li>
                <li><strong>দিক:</strong> The North, The South, The East, The West.</li>
            </ul>
        `
    },
    {
        title: "২২. Omission of Article (কোথায় বসে না?)",
        content: `
            <h2>Zero Article: Proper Noun</h2>
            <p>কোনো নির্দিষ্ট মানুষের নাম বা স্থানের নামের (শহর/দেশ) আগে সাধারণত Article বসে না।</p>
            
            <ul>
                <li>❌ The Rahim is a good boy.</li>
                <li>✅ Rahim is a good boy.</li>
                <li>❌ He lives in the Dhaka.</li>
                <li>✅ He lives in Dhaka.</li>
            </ul>
            <p>ব্যতিক্রম: দেশের নামে যদি United, Republic থাকে (The USA, The UK)।</p>
        `
    },
    {
        title: "২৩. খাবারের নামের আগে (Meals)",
        content: `
            <h2>Breakfast, Lunch, Dinner</h2>
            <p>সাধারণত খাবারের সময়ের আগে Article বসে না।</p>
            
            <ul>
                <li>We have breakfast at 8 am.</li>
                <li>Dinner is ready.</li>
            </ul>
            <p>তবে নির্দিষ্ট করে বোঝালে বা খাবারের আগে Adjective থাকলে বসে: <strong>A</strong> good dinner.</p>
        `
    },
    {
        title: "২৪. স্কুল, কলেজ, মসজিদ, বিছানা",
        content: `
            <h2>Primary Purpose vs Visit</h2>
            <p>এটা খুব মজার নিয়ম।</p>
            <div class="rule-box">
                যে কাজের জন্য তৈরি সেখানে গেলে The বসে না। অন্য কাজে গেলে The বসে।
            </div>
            
            <ul>
                <li>Student goes to school. (পড়তে - No article)</li>
                <li>Father goes to <strong>the</strong> school. (দেখা করতে - Article বসবে)</li>
                <li>He is in bed. (ঘুমাচ্ছে)</li>
                <li>The cat is on <strong>the</strong> bed. (বিছানার ওপর বসে আছে)</li>
            </ul>
        `
    },
    {
        title: "২৫. রোগ ও খেলার নাম",
        content: `
            <h2>Diseases & Sports</h2>
            <p>সাধারণত রোগ এবং খেলার নামের আগে Article বসে না।</p>
            
            <ul>
                <li>He died of cholera. (The cholera হবে না)</li>
                <li>We play cricket. (The cricket হবে না)</li>
            </ul>
            <p>ব্যতিক্রম: <strong>The</strong> Mumps, <strong>The</strong> Gout (কিছু বিশেষ রোগ)।</p>
        `
    },
    {
        title: "২৬. Abstract & Material Noun",
        content: `
            <h2>গুণবাচক ও বস্তুবাচক শব্দ</h2>
            <p>এদের আগে সাধারণত The বসে না।</p>
            
            <ul>
                <li>Gold is precious. (The Gold হবে না)</li>
                <li>Honesty is the best policy.</li>
            </ul>
            <p>তবে নির্দিষ্ট জায়গার বোঝালে The বসে: <strong>The</strong> gold of Saudi Arabia is pure.</p>
        `
    },
    {
        title: "২৭. আল্লাহ বা সৃষ্টিকর্তার নাম",
        content: `
            <h2>Name of Creator</h2>
            <p>Allah বা God শব্দের আগে কোনো Article বসে না।</p>
            
            <ul>
                <li>Allah is kind.</li>
                <li>God loves us all.</li>
            </ul>
        `
    },
    {
        title: "২৮. Few এবং Little এর ম্যাজিক",
        content: `
            <h2>A few vs Few</h2>
            
            <table border="1">
                <tr><th>শব্দ</th><th>অর্থ</th></tr>
                <tr><td><strong>Few</strong></td><td>নেই বললেই চলে (নেতিবাচক)।</td></tr>
                <tr><td><strong>A few</strong></td><td>অল্প কিছু আছে (ইতিবাচক)।</td></tr>
                <tr><td><strong>Little</strong></td><td>নেই বললেই চলে।</td></tr>
                <tr><td><strong>A little</strong></td><td>সামান্য পরিমাণ আছে।</td></tr>
            </table>
            
            <p>I have <strong>a few</strong> friends. (কিছু বন্ধু আছে)।</p>
        `
    },
    {
        title: "২৯. Repetition of Article",
        content: `
            <h2>Article এর পুনরাবৃত্তি</h2>
            <p>Article কতবার ব্যবহার হচ্ছে তার ওপর ভিত্তি করে মানুষ বা বস্তুর সংখ্যা বোঝা যায়।</p>
            
            <div class="example-box">
                <p>1. <strong>The</strong> Headmaster and Secretary came.<br>
                (যিনি হেডমাস্টার তিনিই সেক্রেটারি - ১ জন)</p>
                
                <p>2. <strong>The</strong> Headmaster and <strong>the</strong> Secretary came.<br>
                (হেডমাস্টার এবং সেক্রেটারি আলাদা ব্যক্তি - ২ জন)</p>
            </div>
        `
    },
    {
        title: "৩০. লেখক পরিচিতি ও সমাপ্তি",
        content: `
            <h2>Article কোর্স সমাপ্তি</h2>
            <p>অভিনন্দন! আপনি Article এর ৩০টি গুরুত্বপূর্ণ অধ্যায় শেষ করেছেন। এখন থেকে A, An, The ব্যবহারে আপনি হবেন মাস্টার।</p>
            
            <div style="text-align:center; margin-top:20px;">
                

[Image of author]

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
            </div>
            
            <p style="text-align:center; margin-top:30px; color:#555;">
                Practice makes a man perfect.
            </p>
        `
    },
    {
        title: "১. Preposition পরিচিতি",
        content: `
            <h2>Preposition কাকে বলে?</h2>
            <p>Pre অর্থ 'পূর্বে' এবং Position অর্থ 'অবস্থান'। যে শব্দ Noun বা Pronoun এর পূর্বে বসে বাক্যের অন্য শব্দের সাথে সম্পর্ক স্থাপন করে, তাকে Preposition বলে।</p>
            
            

            <div class="rule-box">
                <strong>উদাহরণ:</strong><br>
                The book is <strong>on</strong> the table.<br>
                (এখানে 'on' শব্দটি book এবং table এর মধ্যে সম্পর্ক তৈরি করেছে।)
            </div>
        `
    },
    {
        title: "২. Preposition এর প্রকারভেদ",
        content: `
            <h2>প্রধান ৬ প্রকার Preposition</h2>
            <ol>
                <li><strong>Simple:</strong> একটি শব্দ। (at, by, for, from, in, on, to, up).</li>
                <li><strong>Double:</strong> দুটি Preposition মিলে হয়। (in + to = into, with + in = within).</li>
                <li><strong>Compound:</strong> Noun/Adj/Adv এর আগে a বা be যুক্ত হয়ে হয়। (Across, Behind).</li>
                <li><strong>Phrase:</strong> শব্দগুচ্ছ। (In front of, Because of).</li>
                <li><strong>Participle:</strong> ing যুক্ত শব্দ। (Regarding, Considering).</li>
                <li><strong>Disguised:</strong> ছদ্মবেশে থাকে। (It is 10 o'clock - এখানে o' = of).</li>
            </ol>
        `
    },
    {
        title: "৩. AT এর ব্যবহার (নির্দিষ্ট স্থান/সময়)",
        content: `
            <h2>AT কোথায় বসে?</h2>
            
            <div class="rule-box">
                ১. নির্দিষ্ট ছোট স্থান বা গ্রামের আগে।<br>
                ২. নির্দিষ্ট সময়ের আগে (ঘড়ির সময়)।<br>
                ৩. কোনো কিছুর দিকে তাকালে বা লক্ষ্য করলে।
            </div>

            <div class="example-box">
                <ul>
                    <li>He lives <strong>at</strong> Mirpur. (ছোট স্থান)</li>
                    <li>I will come <strong>at</strong> 5 p.m. (ঘড়ির সময়)</li>
                    <li>Look <strong>at</strong> the bird. (তাকানো)</li>
                    <li>Rice sells <strong>at</strong> 50 taka. (দাম বোঝাতে)</li>
                </ul>
            </div>
        `
    },
    {
        title: "৪. IN এর ব্যবহার (বড় স্থান/সময়)",
        content: `
            <h2>IN কোথায় বসে?</h2>
            
            <div class="rule-box">
                ১. বড় শহর, দেশ বা মহাদেশের আগে।<br>
                ২. মাস, বছর বা ঋতুর নামের আগে।<br>
                ৩. কোনো কিছুর ভেতরে স্থিতিশীল অবস্থায় থাকলে।
            </div>

            <div class="example-box">
                <ul>
                    <li>He lives <strong>in</strong> Dhaka. (বড় শহর)</li>
                    <li>He was born <strong>in</strong> 1995. (সাল)</li>
                    <li>The students are <strong>in</strong> the room. (ভেতরে)</li>
                </ul>
            </div>
            
        `
    },
    {
        title: "৫. ON এর ব্যবহার (স্পর্শ/দিন)",
        content: `
            <h2>ON কোথায় বসে?</h2>
            
            <div class="rule-box">
                ১. কোনো কিছুর ওপরে স্পর্শ করে থাকলে।<br>
                ২. বারের নাম বা নির্দিষ্ট তারিখের আগে।<br>
                ৩. কোনো বিষয়ের ওপর নির্ভর করলে।
            </div>

            <div class="example-box">
                <ul>
                    <li>The pen is <strong>on</strong> the table. (ছুঁয়ে আছে)</li>
                    <li>He will come <strong>on</strong> Sunday. (বার)</li>
                    <li>My birthday is <strong>on</strong> 25th May. (তারিখ)</li>
                    <li>The cow lives <strong>on</strong> grass. (নির্ভর করা)</li>
                </ul>
            </div>
        `
    },
    {
        title: "৬. TO vs TOWARDS (দিক)",
        content: `
            <h2>To এবং Towards এর পার্থক্য</h2>
            
            <table border="1">
                <tr><th>To (নির্দিষ্ট গন্তব্য)</th><th>Towards (বরাবর/দিকে)</th></tr>
                <tr><td>I go <strong>to</strong> school.<br>(স্কুলই আমার গন্তব্য)</td><td>He is going <strong>towards</strong> the school.<br>(সে স্কুলের দিকে যাচ্ছে, কিন্তু স্কুলেই যাবে এমন না)</td></tr>
            </table>

            <div class="note-box">
                Note: কারো কাছে গেলে 'to' বসে। (Go to him).
            </div>
        `
    },
    {
        title: "৭. FOR (জন্য/ধরে)",
        content: `
            <h2>FOR এর ব্যবহার</h2>
            <p>সাধারণত 'জন্য' বা 'কারণ' বোঝাতে For বসে।</p>

            <div class="example-box">
                <ul>
                    <li>I bought a pen <strong>for</strong> you. (তোমার জন্য)</li>
                    <li>He has been reading <strong>for</strong> 2 hours. (সময়ের ব্যাপ্তি - Period of time)</li>
                    <li>He was punished <strong>for</strong> stealing. (কারণ)</li>
                </ul>
            </div>
        `
    },
    {
        title: "৮. FROM (হতে/থেকে)",
        content: `
            <h2>FROM এর ব্যবহার</h2>
            <p>কোনো স্থান, সময় বা উৎস থেকে কিছু আসা বা শুরু হওয়া বোঝাতে।</p>

            <div class="example-box">
                <ul>
                    <li>He came <strong>from</strong> London. (স্থান থেকে)</li>
                    <li>The apples fell <strong>from</strong> the tree. (গাছ থেকে)</li>
                    <li>I will start work <strong>from</strong> tomorrow. (সময় থেকে)</li>
                    <li>Paper is made <strong>from</strong> wood. (উপাদান থেকে তৈরি ও রূপ পরিবর্তন)</li>
                </ul>
            </div>
        `
    },
    {
        title: "৯. OF vs OFF",
        content: `
            <h2>Of (এর) এবং Off (বিচ্ছিন্ন)</h2>
            
            <h3>1. Of (র/এর - মালিকানা বা সম্পর্ক):</h3>
            <p>This is the car <strong>of</strong> Karim. (করিমের গাড়ি)</p>
            <p>People <strong>of</strong> Bangladesh. (বাংলাদেশের মানুষ)</p>

            <h3>2. Off (দূরে/বন্ধ/বিচ্ছিন্ন):</h3>
            <p>Switch <strong>off</strong> the fan. (বন্ধ করা)</p>
            <p>He fell <strong>off</strong> the horse. (ঘোড়া থেকে পড়ে বিচ্ছিন্ন হওয়া)</p>
        `
    },
    {
        title: "১০. BY (পাশে/দ্বারা)",
        content: `
            <h2>BY এর ব্যবহার</h2>
            
            <div class="rule-box">
                ১. পাশে বোঝাতে (Beside)।<br>
                ২. কোনো ব্যক্তির দ্বারা কাজ সম্পন্ন হলে (Passive Voice)।<br>
                ৩. যানবাহনে ভ্রমণ করলে।
            </div>

            <div class="example-box">
                <ul>
                    <li>Sit <strong>by</strong> me. (আমার পাশে বসো)</li>
                    <li>The snake was killed <strong>by</strong> him. (তার দ্বারা)</li>
                    <li>He went there <strong>by</strong> bus. (বাসে করে)</li>
                </ul>
            </div>
        `
    },
    {
        title: "১১. WITH vs WITHOUT",
        content: `
            <h2>With (সাথে/দিয়ে)</h2>
            <ul>
                <li>কারো সাথে: I went <strong>with</strong> him.</li>
                <li>বস্তু দিয়ে কাজ করলে: He killed the snake <strong>with</strong> a stick.</li>
            </ul>

            <h2>Without (ছাড়া/ব্যতীত)</h2>
            <ul>
                <li>We cannot live <strong>without</strong> water.</li>
                <li>He came <strong>without</strong> an umbrella.</li>
            </ul>
        `
    },
    {
        title: "১২. IN, INTO, INSIDE (পার্থক্য)",
        content: `
            <h2>ভেতরে বোঝাতে পার্থক্য</h2>
            
            

            <ul>
                <li><strong>In:</strong> আগে থেকেই ভেতরে স্থিতিশীল।<br>
                He is <strong>in</strong> the room.</li>
                
                <li><strong>Into:</strong> বাইরে থেকে গতি নিয়ে ভেতরে ঢোকা।<br>
                The teacher entered <strong>into</strong> the class. (গতিশীল)</li>
                
                <li><strong>Inside:</strong> কোনো কিছুর একদম ভেতরে বা অভ্যন্তরে।<br>
                Whatever is <strong>inside</strong> the box is mystery.</li>
            </ul>
        `
    },
    {
        title: "১৩. ON, ABOVE, OVER (ওপরে)",
        content: `
            <h2>ওপরে বোঝাতে পার্থক্য</h2>
            
            

            <div class="rule-box">
                <ol>
                    <li><strong>On:</strong> ঠিক ওপরে এবং স্পর্শ করে আছে। (The book is on the table)</li>
                    <li><strong>Above:</strong> ওপরে কিন্তু স্পর্শ নেই (স্থির)। (The fan is above my head)</li>
                    <li><strong>Over:</strong> ওপরে কিন্তু গতিশীল বা আড়াআড়ি। (The bird flew over the river)</li>
                </ol>
            </div>
        `
    },
    {
        title: "১৪. UNDER, BELOW, BENEATH (নিচে)",
        content: `
            <h2>নিচে বোঝাতে পার্থক্য</h2>
            <ul>
                <li><strong>Under:</strong> ঠিক নিচে বা কোনো কিছুর তলায়।<br>
                The cat is <strong>under</strong> the table.</li>
                
                <li><strong>Below:</strong> কোনো লেভেল বা মানের নিচে।<br>
                He got <strong>below</strong> 80 marks. Please write <strong>below</strong> this line.</li>
                
                <li><strong>Beneath:</strong> মাটির নিচে বা আড়ালে (কাব্যিক)।<br>
                The root is <strong>beneath</strong> the soil.</li>
            </ul>
        `
    },
    {
        title: "১৫. BETWEEN vs AMONG",
        content: `
            <h2>দুই নাকি অনেক?</h2>
            
            <div class="rule-box">
                <strong>Between:</strong> দুইয়ের মধ্যে বোঝাতে।<br>
                <strong>Among:</strong> দুইয়ের বেশির (অনেকের) মধ্যে বোঝাতে।
            </div>

            

            <div class="example-box">
                <p>Divide the mango <strong>between</strong> two brothers. (দুই ভাই)</p>
                <p>Divide the mangoes <strong>among</strong> the students. (অনেক ছাত্র)</p>
            </div>
        `
    },
    {
        title: "১৬. BESIDE vs BESIDES",
        content: `
            <h2>মাত্র একটি 's' এর পার্থক্য!</h2>
            
            <h3>1. Beside (পাশে):</h3>
            <p>Sat <strong>beside</strong> me. (সে আমার পাশে বসল)</p>

            <h3>2. Besides (তাছাড়াও/ব্যতীত):</h3>
            <p><strong>Besides</strong> English, he knows French.<br>
            (ইংরেজি ছাড়াও সে ফ্রেঞ্চ জানে।)</p>
            
            <div class="note-box">সতর্কতা: Besides মানে 'সাথে আরও', আর Beside মানে 'পাশে'।</div>
        `
    },
    {
        title: "১৭. SINCE vs FOR (সময়ের হিসাব)",
        content: `
            <h2>Perfect Continuous Tense এ ব্যবহার</h2>
            
            <div class="rule-box">
                <strong>Since (Point of Time):</strong> হতে বা থেকে (নির্দিষ্ট শুরু)।<br>
                <strong>For (Period of Time):</strong> ধরে বা যাবৎ (সময়ের ব্যাপ্তি)।
            </div>

            <div class="example-box">
                <p>সকাল থেকে বৃষ্টি হচ্ছে - It has been raining <strong>since</strong> morning.</p>
                <p>দুই ঘণ্টা ধরে বৃষ্টি হচ্ছে - It has been raining <strong>for</strong> 2 hours.</p>
            </div>
        `
    },
    {
        title: "১৮. THROUGH, ACROSS, ALONG",
        content: `
            <h2>চলাচল বোঝাতে</h2>
            
            

            <ul>
                <li><strong>Through:</strong> কোনো কিছুর ভেতর দিয়ে ভেদ করে যাওয়া (3D)।<br>
                He walked <strong>through</strong> the forest/tunnel.</li>
                
                <li><strong>Across:</strong> আড়াআড়ি ভাবে পার হওয়া (2D)।<br>
                He swam <strong>across</strong> the river.</li>
                
                <li><strong>Along:</strong> বরাবর বা সমান্তরালে হাঁটা।<br>
                He walked <strong>along</strong> the road.</li>
            </ul>
        `
    },
    {
        title: "১৯. BEFORE vs AFTER",
        content: `
            <h2>আগে এবং পরে</h2>
            
            <h3>Before (পূর্বে/সামনে):</h3>
            <ul>
                <li>I came <strong>before</strong> lunch. (সময়ের আগে)</li>
                <li>He stood <strong>before</strong> me. (আমার সামনে)</li>
            </ul>

            <h3>After (পরে):</h3>
            <ul>
                <li>He came <strong>after</strong> me. (আমার পরে)</li>
                <li>Run <strong>after</strong> the thief. (পিছু নেওয়া)</li>
            </ul>
        `
    },
    {
        title: "২০. ABOUT (সম্পর্কে/প্রায়)",
        content: `
            <h2>About এর ব্যবহার</h2>
            <ul>
                <li><strong>সম্পর্কে:</strong> I know <strong>about</strong> him. (তার বিষয়ে)</li>
                <li><strong>প্রায় (কাছাকাছি):</strong> It is <strong>about</strong> 5 o'clock. (প্রায় ৫টা)</li>
                <li><strong>চারপাশে:</strong> He looked <strong>about</strong> the room.</li>
            </ul>
        `
    },
    {
        title: "২১. UP vs DOWN",
        content: `
            <h2>ওপরে এবং নিচে (গতিশীল)</h2>
            
            <ul>
                <li><strong>Up:</strong> নিচের দিক থেকে ওপরের দিকে।<br>
                Climb <strong>up</strong> the tree. (গাছে ওঠো)</li>
                
                <li><strong>Down:</strong> ওপর থেকে নিচের দিকে।<br>
                Get <strong>down</strong> from the bus. (বাস থেকে নামো)</li>
            </ul>
            
        `
    },
    {
        title: "২২. Preposition of Time (চার্ট)",
        content: `
            <h2>এক নজরে সময়ের Preposition</h2>
            <p>এই পিরামিড চার্টটি মনে রাখুন:</p>
            
            

            <table border="1">
                <tr><th>IN (সবচেয়ে বড়)</th><th>ON (মাঝারি)</th><th>AT (সবচেয়ে ছোট)</th></tr>
                <tr><td>Year (1990)</td><td>Day (Sunday)</td><td>Hour (5 pm)</td></tr>
                <tr><td>Month (May)</td><td>Date (1st May)</td><td>Noon/Night</td></tr>
                <tr><td>Season (Winter)</td><td>Eid Day</td><td>Dawn/Dusk</td></tr>
            </table>
        `
    },
    {
        title: "২৩. Appropriate Preposition (A-D)",
        content: `
            <h2>গুরুত্বপূর্ণ মুখস্থ বিদ্যা - ১</h2>
            <p>কিছু শব্দের পর নির্দিষ্ট Preposition বসে। এগুলো নিয়মের বাইরে।</p>
            
            <div class="example-box">
                <ul>
                    <li><strong>Abide by</strong> (মেনে চলা) - You must abide by the rules.</li>
                    <li><strong>Absent from</strong> (অনুপস্থিত) - He was absent from school.</li>
                    <li><strong>Afraid of</strong> (ভীত) - He is afraid of snakes.</li>
                    <li><strong>Believe in</strong> (বিশ্বাস করা) - I believe in Allah.</li>
                    <li><strong>Blind to</strong> (দোষের প্রতি অন্ধ) - He is blind to his son's fault.</li>
                    <li><strong>Die of</strong> (রোগে মরা) - He died of cholera.</li>
                </ul>
            </div>
        `
    },
    {
        title: "২৪. Appropriate Preposition (E-W)",
        content: `
            <h2>গুরুত্বপূর্ণ মুখস্থ বিদ্যা - ২</h2>
            
            <div class="example-box">
                <ul>
                    <li><strong>Fond of</strong> (প্রিয়/আসক্ত) - He is fond of sweets.</li>
                    <li><strong>Good at</strong> (দক্ষ) - He is good at English.</li>
                    <li><strong>Hankering after</strong> (লোভ করা) - Don't hanker after money.</li>
                    <li><strong>Jealous of</strong> (ঈর্ষান্বিত) - She is jealous of my success.</li>
                    <li><strong>Look after</strong> (দেখাশোনা করা) - Look after your parents.</li>
                    <li><strong>Prefer to</strong> (অধিক পছন্দ) - I prefer tea to coffee.</li>
                    <li><strong>Suffer from</strong> (ভোগা) - Suffering from fever.</li>
                </ul>
            </div>
        `
    },
    {
        title: "২৫. লেখক পরিচিতি ও সমাপ্তি",
        content: `
            <h2>Preposition কোর্স সমাপ্তি</h2>
            <p>Preposition এর জগত অনেক বিশাল। তবে এই নিয়মগুলো জানলে দৈনন্দিন জীবনে আর আটকাবেন না। Appropriate Preposition গুলো বেশি বেশি প্র্যাকটিস করুন।</p>
            
            <div style="text-align:center; margin-top:20px;">
                

[Image of author]

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
            </div>
            
            <p style="text-align:center; margin-top:30px; color:#555;">
                শেখার কোনো শেষ নেই।
            </p>
        `
    },
    {
        title: "১. Narration বা উক্তি পরিচিতি",
        content: `
            <h2>Narration কী?</h2>
            <p>বক্তার কথা অন্যের নিকট বর্ণনা করাকেই Narration বা উক্তি বলে।</p>
            
            

            <div class="rule-box">
                <strong>Narration ২ প্রকার:</strong>
                <ul>
                    <li><strong>1. Direct Speech (প্রত্যক্ষ উক্তি):</strong> বক্তার কথা হুবহু তার নিজের ভাষায় বলা।<br>
                    Example: He said, "I am ill."</li>
                    
                    <li><strong>2. Indirect Speech (পরোক্ষ উক্তি):</strong> বক্তার কথা অন্যের ভাষায় পরিবর্তন করে বলা।<br>
                    Example: He said that he was ill.</li>
                </ul>
            </div>
        `
    },
    {
        title: "২. Narration এর দুটি অংশ",
        content: `
            <h2>Reporting Verb & Reported Speech</h2>
            <p>Narration পরিবর্তনের জন্য এই দুটি অংশ চিনে রাখা খুব জরুরি।</p>
            
            <div class="example-box">
                <p><strong>He said to me, "I eat rice."</strong></p>
            </div>

            <ul>
                <li><strong>Reporting Verb:</strong> ইনভার্টেড কমার বাইরের অংশ। (He said to me)</li>
                <li><strong>Reported Speech:</strong> ইনভার্টেড কমার ভেতরের অংশ। ("I eat rice")</li>
            </ul>
            
            
        `
    },
    {
        title: "৩. ন্যারেশন পরিবর্তনের মৌলিক নিয়ম",
        content: `
            <h2>মূল ৫টি পরিবর্তন</h2>
            <p>Direct থেকে Indirect করার সময় ৫টি জায়গায় পরিবর্তন করতে হয়:</p>
            
            <ol>
                <li>Reporting Verb এর পরিবর্তন (Said to -> Told/Asked etc.)</li>
                <li>Inverted Comma উঠে গিয়ে Conjunction বসানো (That/If/To)।</li>
                <li>Person বা ব্যক্তি পরিবর্তন।</li>
                <li>Tense বা কাল পরিবর্তন।</li>
                <li>Time & Place (নৈকট্যবাচক শব্দ) পরিবর্তন।</li>
            </ol>
        `
    },
    {
        title: "৪. Person বা ব্যক্তি পরিবর্তন (গুরুত্বপূর্ণ)",
        content: `
            <h2>Person পরিবর্তনের নিয়ম (SON Formula)</h2>
            <p>Reported Speech এর Person গুলো নিচের নিয়মে বদলাবে:</p>
            
            <div class="rule-box">
                <ul>
                    <li><strong>1st Person (I, We):</strong> Reporting Verb এর <strong>Subject</strong> অনুযায়ী বদলায়।</li>
                    <li><strong>2nd Person (You):</strong> Reporting Verb এর <strong>Object</strong> অনুযায়ী বদলায়।</li>
                    <li><strong>3rd Person (He, She):</strong> কোনো পরিবর্তন হয় না।</li>
                </ul>
            </div>

            <div class="example-box">
                <p><strong>D:</strong> He said to me, "<strong>I</strong> like <strong>your</strong> pen."</p>
                <p><strong>I:</strong> He told me that <strong>he</strong> liked <strong>my</strong> pen.</p>
            </div>
        `
    },
    {
        title: "৫. Tense পরিবর্তনের নিয়ম (চার্ট)",
        content: `
            <h2>Tense পরিবর্তনের তালিকা</h2>
            <p>Reporting Verb যদি Past Tense হয়, তবে ভেতরের Tense এভাবে বদলাবে:</p>
            
            <table border="1">
                <tr><th>Direct</th><th>Indirect</th></tr>
                <tr><td>Present Indefinite</td><td>Past Indefinite</td></tr>
                <tr><td>Present Continuous</td><td>Past Continuous</td></tr>
                <tr><td>Present Perfect</td><td>Past Perfect</td></tr>
                <tr><td>Past Indefinite</td><td>Past Perfect (খুবই জরুরি)</td></tr>
                <tr><td>Past Continuous</td><td>Past Perfect Cont.</td></tr>
            </table>
            
            
        `
    },
    {
        title: "৬. শব্দ বা সময় পরিবর্তন (Time & Place)",
        content: `
            <h2>নৈকট্যবাচক শব্দ পরিবর্তন</h2>
            <p>Direct Speech এ কাছের শব্দ থাকলে Indirect এ দূরের শব্দ হয়।</p>
            
            <div class="example-box">
                <ul>
                    <li>Now → Then</li>
                    <li>Here → There</li>
                    <li>Today → That day</li>
                    <li>Tomorrow → The next day</li>
                    <li>Yesterday → The previous day</li>
                    <li>This → That</li>
                    <li>Come → Go (কিছু ক্ষেত্রে)</li>
                </ul>
            </div>
        `
    },
    {
        title: "৭. Assertive Sentence (বিবৃতিমূলক)",
        content: `
            <h2>Assertive Sentence এর নিয়ম</h2>
            <ul>
                <li>Reporting Verb: <strong>said to</strong> এর পরিবর্তে <strong>told</strong> বসে।</li>
                <li>Comma: উঠে গিয়ে <strong>that</strong> বসে।</li>
            </ul>

            <div class="rule-box">
                Sub + told + Obj + that + Sub + Verb + Obj
            </div>

            <h3>Examples:</h3>
            <p><strong>D:</strong> Rahim said to me, "I play football."<br>
            <strong>I:</strong> Rahim told me that he played football.</p>
        `
    },
    {
        title: "৮. Assertive - Universal Truth",
        content: `
            <h2>চিরন্তন সত্য (Universal Truth)</h2>
            <p>Reported Speech টি যদি চিরন্তন সত্য বা অভ্যাসগত কর্ম হয়, তবে Tense এর কোনো পরিবর্তন হয় না। শুধু Person বদলাতে পারে।</p>

            <div class="example-box">
                <p><strong>D:</strong> Father said, "The earth moves round the sun."</p>
                <p><strong>I:</strong> Father said that the earth moves round the sun. (Moved হবে না)</p>
                
                <p><strong>D:</strong> He said, "Honesty is the best policy."</p>
                <p><strong>I:</strong> He said that honesty is the best policy.</p>
            </div>
        `
    },
    {
        title: "৯. Interrogative (Auxiliary Verb)",
        content: `
            <h2>প্রশ্নবোধক বাক্য (সাহায্যকারী ভার্ব দিয়ে শুরু)</h2>
            <p>যদি প্রশ্নটি Am, is, are, do, did, have ইত্যাদি দিয়ে শুরু হয়।</p>

            <div class="rule-box">
                <ol>
                    <li>Said to → <strong>Asked</strong></li>
                    <li>Comma → <strong>If</strong> / <strong>Whether</strong></li>
                    <li>বাকি অংশ Assertive (Subject আগে, Verb পরে) হয়ে যায়।</li>
                </ol>
            </div>

            <p><strong>D:</strong> He said to me, "Are you ill?"<br>
            <strong>I:</strong> He asked me <strong>if</strong> I was ill.</p>
        `
    },
    {
        title: "১০. Interrogative (Wh-Words)",
        content: `
            <h2>Wh-Question এর নিয়ম</h2>
            <p>যদি প্রশ্নটি What, Where, Who, When, How দিয়ে শুরু হয়, তবে <strong>If বসে না</strong>। ঐ Wh-word টিই বসে যায়।</p>

            <div class="example-box">
                <p><strong>D:</strong> He said to me, "What is your name?"</p>
                <p><strong>I:</strong> He asked me <strong>what</strong> my name was.</p>
                
                <p><strong>D:</strong> Father said, "Where are you going?"</p>
                <p><strong>I:</strong> Father asked me <strong>where</strong> I was going.</p>
            </div>
        `
    },
    {
        title: "১১. Imperative Sentence (আদেশ/উপদেশ)",
        content: `
            <h2>আদেশ, উপদেশ, অনুরোধ</h2>
            <p>বাক্যের ভাব অনুযায়ী Reporting Verb বদলায়:</p>
            <ul>
                <li>আদেশ → <strong>Ordered</strong></li>
                <li>উপদেশ → <strong>Advised</strong></li>
                <li>অনুরোধ → <strong>Requested</strong></li>
                <li>কিছু না বুঝলে → <strong>Told</strong></li>
                <li>Comma উঠে → <strong>To</strong> বসে।</li>
            </ul>

            <p><strong>D:</strong> Father said to me, "Do not run in the sun."<br>
            <strong>I:</strong> Father <strong>advised</strong> me <strong>not to</strong> run in the sun.</p>
        `
    },
    {
        title: "১২. Imperative with 'Let' (প্রস্তাব)",
        content: `
            <h2>Let's / Let us থাকলে (প্রস্তাব)</h2>
            <p>যদি Let us থাকে, তবে তা দ্বারা প্রস্তাব বোঝায়।</p>

            <div class="rule-box">
                <li>Said to → <strong>Proposed to / Suggested</strong></li>
                <li>Comma → <strong>That</strong></li>
                <li>Sub + <strong>should</strong> + Verb</li>
            </div>

            <p><strong>D:</strong> He said to me, "Let us go out."<br>
            <strong>I:</strong> He proposed to me that <strong>we should</strong> go out.</p>
        `
    },
    {
        title: "১৩. Imperative with 'Let' (অন্যান্য)",
        content: `
            <h2>Let me / Let him থাকলে</h2>
            <p>যদি Let এর পর Us না থাকে (যেমন: me, him, her), তবে প্রস্তাব বোঝায় না। অনুমতি বা অনুরোধ বোঝায়।</p>

            <div class="rule-box">
                <li>Said to → <strong>Requested / Told</strong></li>
                <li>Comma → <strong>That</strong></li>
                <li>Sub + <strong>might / might be allowed to</strong> + Verb</li>
            </div>

            <p><strong>D:</strong> He said, "Let me come in."<br>
            <strong>I:</strong> He requested that he <strong>might</strong> come in.</p>
        `
    },
    {
        title: "১৪. Optative Sentence (ইচ্ছা/প্রার্থনা)",
        content: `
            <h2>Optative Sentence এর নিয়ম</h2>
            <p>May আল্লাহ তোমার মঙ্গল করুন - এমন বাক্যে:</p>

            <ul>
                <li>Said to → <strong>Wished / Prayed</strong></li>
                <li>Comma → <strong>That</strong></li>
                <li>Structure: Sub + <strong>might</strong> + Verb</li>
            </ul>

            <p><strong>D:</strong> Mother said to me, "May you be happy."<br>
            <strong>I:</strong> Mother <strong>wished</strong> that I <strong>might</strong> be happy.</p>
        `
    },
    {
        title: "১৫. Exclamatory Sentence (আনন্দ/দুঃখ)",
        content: `
            <h2>Exclamatory Sentence এর নিয়ম</h2>
            <p>আবেগ অনুযায়ী Reporting Verb বদলায়:</p>
            <ul>
                <li>আনন্দ (Hurrah) → <strong>Exclaimed with joy</strong></li>
                <li>দুঃখ (Alas) → <strong>Exclaimed with sorrow</strong></li>
                <li>Comma → <strong>That</strong></li>
            </ul>

            <p><strong>D:</strong> He said, "Hurrah! We have won."<br>
            <strong>I:</strong> He <strong>exclaimed with joy that</strong> they had won.</p>
        `
    },
    {
        title: "১৬. Exclamatory (What/How)",
        content: `
            <h2>What বা How দিয়ে শুরু হলে</h2>
            <p>What/How উঠে গিয়ে Adjective এর আগে <strong>Very</strong> বা Noun এর আগে <strong>Great</strong> বসে।</p>

            <div class="example-box">
                <p><strong>D:</strong> He said, "What a fool I am!"</p>
                <p><strong>I:</strong> He exclaimed with sorrow that he was a <strong>great</strong> fool.</p>
                
                <p><strong>D:</strong> She said, "How beautiful the bird is!"</p>
                <p><strong>I:</strong> She exclaimed with joy that the bird was <strong>very</strong> beautiful.</p>
            </div>
        `
    },
    {
        title: "১৭. Vocative Case (সম্বোধন)",
        content: `
            <h2>কাউকে নাম ধরে ডাকলে</h2>
            <p>Direct Speech এ যদি কাউকে সম্বোধন করা হয় (যেমন: Friends, Brother), তবে Addressing as ব্যবহার করতে হয়।</p>

            <div class="rule-box">
                <strong>Addressing as + (শব্দ) + Sub + Verb...</strong>
            </div>

            <p><strong>D:</strong> "Friends, listen to me," he said.<br>
            <strong>I:</strong> <strong>Addressing them as friends,</strong> he told them to listen to him.</p>
        `
    },
    {
        title: "১৮. Sir / Madam / Good Morning",
        content: `
            <h2>Sir বা সম্মানসূচক শব্দ</h2>
            <ul>
                <li><strong>Sir:</strong> থাকলে <strong>Respectfully</strong> ব্যবহার করতে হয়।</li>
                <li><strong>Good Morning/Evening:</strong> থাকলে <strong>Wished</strong> বসে।</li>
                <li><strong>Good Bye:</strong> থাকলে <strong>Bade</strong> বসে।</li>
            </ul>

            <p><strong>D:</strong> The boy said to the teacher, "Sir, lend me a pen."<br>
            <strong>I:</strong> The boy requested the teacher <strong>respectfully</strong> to lend him a pen.</p>
        `
    },
    {
        title: "১৯. Must এর বিশেষ পরিবর্তন",
        content: `
            <h2>Must থাকলে কী হয়?</h2>
            <ul>
                <li>সাধারণ অর্থে Must থাকলে → <strong>Had to</strong> হয়।</li>
                <li>চিরকালীন বাধ্যবাধকতা (Universal Obligation) বোঝালে Must অপরিবর্তিত থাকে।</li>
            </ul>

            <div class="example-box">
                <p><strong>D:</strong> He said, "I must write a letter."<br>
                <strong>I:</strong> He said that he <strong>had to</strong> write a letter.</p>
                
                <p><strong>D:</strong> Teacher said, "Man must die."<br>
                <strong>I:</strong> Teacher said that man <strong>must</strong> die. (পরিবর্তন হবে না)</p>
            </div>
        `
    },
    {
        title: "২০. Passage Narration: ভূমিকা",
        content: `
            <h2>Passage Narration কী?</h2>
            <p>যখন বিচ্ছিন্ন বাক্যের বদলে পুরো একটি অনুচ্ছেদ বা কথোপকথন দেওয়া থাকে। এটি করার জন্য পুরো প্যাসেজটি আগে পড়ে বক্তা (Speaker) এবং শ্রোতা (Listener) নির্ণয় করতে হয়।</p>
            
            
            
            <p>একই বক্তা পর পর একাধিক কথা বললে:<br>
            <strong>added that / further added that / also asked</strong> ব্যবহার করতে হয়।</p>
        `
    },
    {
        title: "২১. Passage Rule: Yes / No",
        content: `
            <h2>Yes বা No থাকলে</h2>
            <ul>
                <li><strong>Yes:</strong> Replied in the affirmative.</li>
                <li><strong>No:</strong> Replied in the negative.</li>
            </ul>

            <p><strong>D:</strong> "Have you done it?" said Rina. "No," said Mina.<br>
            <strong>I:</strong> Rina asked Mina if she had done it. Mina <strong>replied in the negative</strong>.</p>
        `
    },
    {
        title: "২২. Passage Rule: Thank You",
        content: `
            <h2>Thank you / By Allah</h2>
            <ul>
                <li><strong>Thank you:</strong> Sub + thanked + Obj.</li>
                <li><strong>By Allah/God:</strong> Swearing by Allah.</li>
            </ul>

            <div class="example-box">
                <p><strong>D:</strong> He said to me, "Thank you."<br>
                <strong>I:</strong> He <strong>thanked</strong> me.</p>
                
                <p><strong>D:</strong> "By Allah, I will not leave you," he said.<br>
                <strong>I:</strong> <strong>Swearing by Allah,</strong> he said that he would not leave me.</p>
            </div>
        `
    },
    {
        title: "২৩. ব্যতিক্রমী নিয়ম (Exceptions)",
        content: `
            <h2>কিছু ব্যতিক্রম</h2>
            <p>১. Reporting Verb Present/Future Tense হলে ভেতরের Tense বদলায় না।</p>
            <p><strong>D:</strong> He says, "I am ill."<br>
            <strong>I:</strong> He says that he is ill. (was হবে না)</p>

            <p>২. Unreal Past (It is time, wish) থাকলে Tense বদলায় না।<br>
            <strong>D:</strong> He said, "I wish I were a bird."<br>
            <strong>I:</strong> He said that he wished he were a bird.</p>
        `
    },
    {
        title: "২৪. Practice Exercise (অনুশীলন)",
        content: `
            <h2>নিজে চেষ্টা করুন</h2>
            <ol>
                <li>He said to me, "Do you know me?"</li>
                <li>Mother said, "May you live long."</li>
                <li>"What a nice flower it is!" he said.</li>
                <li>He said, "Let us play football."</li>
            </ol>

            <div class="rule-box">
                <h3>Answers:</h3>
                <ol>
                    <li>He asked me if I knew him.</li>
                    <li>Mother wished that I might live long.</li>
                    <li>He exclaimed with joy that it was a very nice flower.</li>
                    <li>He proposed that we should play football.</li>
                </ol>
            </div>
        `
    },
    {
        title: "২৫. লেখক পরিচিতি ও সমাপ্তি",
        content: `
            <h2>Narration কোর্স সমাপ্তি</h2>
            <p>অভিনন্দন! আপনি ইংরেজি গ্রামারের অন্যতম কঠিন টপিকটি শেষ করেছেন। Passage Narration বেশি বেশি প্র্যাকটিস করলে এটি পানির মতো সহজ হয়ে যাবে।</p>
            
            <div style="text-align:center; margin-top:20px;">
                

[Image of author]

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
            </div>
            
            <p style="text-align:center; margin-top:30px; color:#555;">
                শিক্ষাই জাতির মেরুদণ্ড।
            </p>
        `
    },
    {
        title: "১. Voice বা বাচ্য পরিচিতি",
        content: `
            <h2>Voice কাকে বলে?</h2>
            <p>Voice বা বাচ্য হলো Verb এর গঠন, যার মাধ্যমে বোঝা যায় Subject (কর্তা) কাজটি নিজে করছে নাকি কাজটি তার ওপর এসে পড়ছে।</p>
            
            

            <div class="rule-box">
                <strong>Voice ২ প্রকার:</strong>
                <ul>
                    <li><strong>1. Active Voice:</strong> কর্তা নিজে কাজ করে। (I eat rice.)</li>
                    <li><strong>2. Passive Voice:</strong> কাজ কর্তার দ্বারা করা হয়। (Rice is eaten by me.)</li>
                </ul>
            </div>
        `
    },
    {
        title: "২. Active থেকে Passive করার মূল নিয়ম",
        content: `
            <h2>মৌলিক ৫টি নিয়ম</h2>
            <p>Active থেকে Passive করতে হলে এই ৫টি ধাপ মানতেই হবে:</p>
            
            <div class="rule-box">
                <ol>
                    <li>Active এর <strong>Object</strong> টি Passive এর <strong>Subject</strong> হবে।</li>
                    <li>Tense ও Person অনুযায়ী <strong>Auxiliary Verb</strong> বসবে।</li>
                    <li>মূল Verb এর <strong>Past Participle (V3)</strong> হবে।</li>
                    <li>Preposition বসবে (সাধারণত <strong>by</strong>)।</li>
                    <li>Active এর <strong>Subject</strong> টি Passive এর <strong>Object</strong> হবে।</li>
                </ol>
            </div>
            
        `
    },
    {
        title: "৩. Subject ও Object পরিবর্তন",
        content: `
            <h2>Pronoun পরিবর্তনের তালিকা</h2>
            <p>Subject যখন Object হয়, তখন তার রূপ বদলে যায়। এই চার্টটি মুখস্থ রাখা জরুরি।</p>
            
            <table border="1">
                <tr><th>Subject (Active)</th><th>Object (Passive)</th></tr>
                <tr><td>I (আমি)</td><td>Me (আমাকে)</td></tr>
                <tr><td>We (আমরা)</td><td>Us (আমাদেরকে)</td></tr>
                <tr><td>You</td><td>You</td></tr>
                <tr><td>He</td><td>Him</td></tr>
                <tr><td>She</td><td>Her</td></tr>
                <tr><td>They</td><td>Them</td></tr>
                <tr><td>It / Rahim</td><td>It / Rahim (নামের পরিবর্তন হয় না)</td></tr>
            </table>
        `
    },
    {
        title: "৪. Present Indefinite Tense",
        content: `
            <h2>Present Indefinite এর Voice Change</h2>
            
            <div class="rule-box">
                <strong>Structure:</strong><br>
                Obj(Sub) + am/is/are + V3 + by + Sub(Obj)
            </div>

            <h3>Examples:</h3>
            <ul>
                <li><strong>Active:</strong> I eat rice.</li>
                <li><strong>Passive:</strong> Rice <strong>is eaten</strong> by me.</li>
            </ul>
            <ul>
                <li><strong>Active:</strong> He plays football.</li>
                <li><strong>Passive:</strong> Football <strong>is played</strong> by him.</li>
            </ul>
        `
    },
    {
        title: "৫. Present Continuous Tense",
        content: `
            <h2>Present Continuous এর Voice Change</h2>
            <p>Continuous মানেই Passive এ 'being' যুক্ত হবে।</p>

            <div class="rule-box">
                <strong>Structure:</strong><br>
                Obj(Sub) + am being / is being / are being + V3 + by + Sub(Obj)
            </div>

            <div class="example-box">
                <p><strong>A:</strong> I am writing a letter.<br>
                <strong>P:</strong> A letter <strong>is being written</strong> by me.</p>
                
                <p><strong>A:</strong> They are building a house.<br>
                <strong>P:</strong> A house <strong>is being built</strong> by them.</p>
            </div>
        `
    },
    {
        title: "৬. Present Perfect Tense",
        content: `
            <h2>Present Perfect এর Voice Change</h2>
            <p>Perfect টেন্সে 'been' যুক্ত হয়।</p>

            <div class="rule-box">
                <strong>Structure:</strong><br>
                Obj(Sub) + have been / has been + V3 + by + Sub(Obj)
            </div>

            <div class="example-box">
                <p><strong>A:</strong> He has done the work.<br>
                <strong>P:</strong> The work <strong>has been done</strong> by him.</p>
            </div>
            <div class="note-box">Note: 3rd Person Singular হলে 'has' বসে, বাকি সব ক্ষেত্রে 'have'.</div>
        `
    },
    {
        title: "৭. Past Indefinite Tense",
        content: `
            <h2>Past Indefinite এর Voice Change</h2>
            
            <div class="rule-box">
                <strong>Structure:</strong><br>
                Obj(Sub) + was / were + V3 + by + Sub(Obj)
            </div>

            <h3>Examples:</h3>
            <ul>
                <li><strong>A:</strong> I saw a bird.</li>
                <li><strong>P:</strong> A bird <strong>was seen</strong> by me.</li>
            </ul>
            <ul>
                <li><strong>A:</strong> She broke the glass.</li>
                <li><strong>P:</strong> The glass <strong>was broken</strong> by her.</li>
            </ul>
        `
    },
    {
        title: "৮. Past Continuous Tense",
        content: `
            <h2>Past Continuous এর Voice Change</h2>
            
            <div class="rule-box">
                <strong>Structure:</strong><br>
                Obj(Sub) + was being / were being + V3 + by + Sub(Obj)
            </div>

            <div class="example-box">
                <p><strong>A:</strong> He was reading a book.<br>
                <strong>P:</strong> A book <strong>was being read</strong> by him.</p>
            </div>
        `
    },
    {
        title: "৯. Past Perfect Tense",
        content: `
            <h2>Past Perfect এর Voice Change</h2>
            
            <div class="rule-box">
                <strong>Structure:</strong><br>
                Obj(Sub) + had been + V3 + by + Sub(Obj)
            </div>

            <div class="example-box">
                <p><strong>A:</strong> We had dug the canal.<br>
                <strong>P:</strong> The canal <strong>had been dug</strong> by us.</p>
            </div>
            <p>Note: এখানে সবার সাথেই 'had been' বসে।</p>
        `
    },
    {
        title: "১০. Future Indefinite Tense",
        content: `
            <h2>Future Indefinite এর Voice Change</h2>
            
            <div class="rule-box">
                <strong>Structure:</strong><br>
                Obj(Sub) + shall be / will be + V3 + by + Sub(Obj)
            </div>

            <h3>Examples:</h3>
            <ul>
                <li><strong>A:</strong> I will help you.</li>
                <li><strong>P:</strong> You <strong>will be helped</strong> by me.</li>
            </ul>
            <ul>
                <li><strong>A:</strong> She will buy a car.</li>
                <li><strong>P:</strong> A car <strong>will be bought</strong> by her.</li>
            </ul>
        `
    },
    {
        title: "১১. Future Continuous Tense",
        content: `
            <h2>Future Continuous এর Voice Change</h2>
            <p>এর ব্যবহার কম, তবুও জেনে রাখা ভালো।</p>
            
            <div class="rule-box">
                <strong>Structure:</strong><br>
                will be being / shall be being + V3 + by + Sub(Obj)
            </div>

            <p><strong>A:</strong> He will be doing the sum.<br>
            <strong>P:</strong> The sum <strong>will be being done</strong> by him.</p>
        `
    },
    {
        title: "১২. Future Perfect Tense",
        content: `
            <h2>Future Perfect এর Voice Change</h2>
            
            <div class="rule-box">
                <strong>Structure:</strong><br>
                will have been / shall have been + V3 + by + Sub(Obj)
            </div>

            <div class="example-box">
                <p><strong>A:</strong> I will have finished the job.<br>
                <strong>P:</strong> The job <strong>will have been finished</strong> by me.</p>
            </div>
        `
    },
    {
        title: "১৩. Modal Auxiliary Verb",
        content: `
            <h2>Modals (Can, Could, Should, Must)</h2>
            <p>Modal Verb থাকলে 'be' যোগ করতে হয়।</p>
            
            <div class="rule-box">
                <strong>Structure:</strong><br>
                Modal + be + V3
            </div>

            <ul>
                <li><strong>A:</strong> You can do it.<br><strong>P:</strong> It <strong>can be done</strong> by you.</li>
                <li><strong>A:</strong> We should respect elders.<br><strong>P:</strong> Elders <strong>should be respected</strong> by us.</li>
                <li><strong>A:</strong> You must write it.<br><strong>P:</strong> It <strong>must be written</strong> by you.</li>
            </ul>
        `
    },
    {
        title: "১৪. Imperative Sentence (আদেশ)",
        content: `
            <h2>আদেশমূলক বাক্যের Voice Change</h2>
            <p>বাক্য মূল Verb দিয়ে শুরু হলে 'Let' ব্যবহার করতে হয়।</p>
            
            <div class="rule-box">
                <strong>Structure:</strong><br>
                Let + Object + be + V3
            </div>

            <div class="example-box">
                <p><strong>A:</strong> Do the work.<br>
                <strong>P:</strong> <strong>Let</strong> the work <strong>be done</strong>.</p>
                
                <p><strong>A:</strong> Open the door.<br>
                <strong>P:</strong> Let the door be opened.</p>
            </div>
        `
    },
    {
        title: "১৫. Imperative Sentence (নিষেধ ও অনুরোধ)",
        content: `
            <h2>নিষেধ (Do not):</h2>
            <p><strong>A:</strong> Do not play football.<br>
            <strong>P:</strong> <strong>Let not</strong> football be played.</p>

            <h2>অনুরোধ (Please):</h2>
            <p>Please থাকলে 'You are requested to' বসে।</p>
            <p><strong>A:</strong> Please help me.<br>
            <strong>P:</strong> <strong>You are requested to</strong> help me.</p>
        `
    },
    {
        title: "১৬. Interrogative Sentence (Auxiliary)",
        content: `
            <h2>প্রশ্নবোধক বাক্যের Voice Change (Do/Did/Have)</h2>
            <p>প্রথমে বাক্যটিকে মনে মনে Assertive করে নিতে হয়, তারপর Passive করে আবার প্রশ্নবোধক করতে হয়।</p>
            
            <div class="example-box">
                <p><strong>A:</strong> Do you eat rice?<br>
                <strong>P:</strong> <strong>Is</strong> rice eaten by you?</p>
                
                <p><strong>A:</strong> Did he play football?<br>
                <strong>P:</strong> <strong>Was</strong> football played by him?</p>
            </div>
        `
    },
    {
        title: "১৭. Interrogative Sentence (Wh-Word)",
        content: `
            <h2>Wh-Question এর নিয়ম</h2>
            
            <div class="rule-box">
                <strong>Who</strong> থাকলে <strong>By whom</strong> বসে।<br>
                <strong>Whom</strong> থাকলে <strong>Who</strong> বসে।<br>
                বাকি সব (What, When, Where) অপরিবর্তিত থাকে।
            </div>

            <ul>
                <li><strong>A:</strong> Who broke the glass?<br>
                <strong>P:</strong> <strong>By whom</strong> was the glass broken?</li>
                
                <li><strong>A:</strong> What do you want?<br>
                <strong>P:</strong> What is wanted by you?</li>
            </ul>
        `
    },
    {
        title: "১৮. Double Object (দুটি কর্ম)",
        content: `
            <h2>দুটি Object থাকলে কী করব?</h2>
            <p>বাক্যে দুটি Object (ব্যক্তি ও বস্তু) থাকলে যেকোনো একটিকে Subject করা যায়। তবে ব্যক্তিবাচক Object কে Subject করা ভালো।</p>
            
            <p><strong>A:</strong> He gave me a pen.</p>
            
            <div class="example-box">
                <p><strong>Method 1:</strong> I was given a pen by him. (Better)</p>
                <p><strong>Method 2:</strong> A pen was given me by him.</p>
            </div>
        `
    },
    {
        title: "১৯. Reflexive Object (Myself, Himself)",
        content: `
            <h2>Reflexive Pronoun এর নিয়ম</h2>
            <p>Myself, Yourself, Himself থাকলে Subject পরিবর্তন হয় না।</p>
            
            <div class="rule-box">
                Structure: Sub + Aux + V3 + by + Reflexive Obj
            </div>

            <ul>
                <li><strong>A:</strong> He killed himself.<br>
                <strong>P:</strong> He was killed by himself.</li>
                
                <li><strong>A:</strong> She fans herself.<br>
                <strong>P:</strong> She is fanned by herself.</li>
            </ul>
        `
    },
    {
        title: "২০. Factitive Object",
        content: `
            <h2>Factitive Object কী?</h2>
            <p>কিছু Verb (Make, Appoint, Elect, Select) এর পর Object থাকা সত্ত্বেও অর্থ পূর্ণ হয় না, অতিরিক্ত শব্দ লাগে। তাকে Factitive Object বলে।</p>
            
            <p><strong>A:</strong> We made him captain. (এখানে Captain হলো Factitive Object)</p>
            
            <div class="note-box">
                Passive করার সময় মূল Object (Him -> He) কে Subject করতে হয়। Factitive Object (Captain) জায়গাতেই থাকে।
            </div>
            
            <p><strong>P:</strong> He was made captain by us.</p>
        `
    },
    {
        title: "২১. Quasi-Passive Voice",
        content: `
            <h2>Quasi-Passive (আধা-প্যাসিভ)</h2>
            <p>যে বাক্য দেখতে Active কিন্তু অর্থ Passive এর মতো।</p>
            
            <div class="example-box">
                <p><strong>A:</strong> Rice sells cheap. (চাল সস্তা বিক্রি হয়)<br>
                <strong>P:</strong> Rice is sold cheap.</p>
                
                <p><strong>A:</strong> Honey tastes sweet.<br>
                <strong>P:</strong> Honey is sweet <strong>when it is tasted</strong>.</p>
            </div>
        `
    },
    {
        title: "২২. Preposition 'By' ছাড়া অন্য কিছু",
        content: `
            <h2>সব সময় 'By' বসে না</h2>
            <p>কিছু নির্দিষ্ট Verb এর পর By এর পরিবর্তে অন্য Preposition বসে।</p>
            
            <ul>
                <li><strong>Know -> to:</strong> I know him. -> He is known <strong>to</strong> me.</li>
                <li><strong>Satisfy -> with:</strong> The work satisfied me. -> I was satisfied <strong>with</strong> the work.</li>
                <li><strong>Annoy -> at/with:</strong> He annoyed me. -> I was annoyed <strong>with</strong> him.</li>
                <li><strong>Contain -> in:</strong> The box contains pens. -> Pens are contained <strong>in</strong> the box.</li>
            </ul>
        `
    },
    {
        title: "২৩. Infinitive (To + Verb)",
        content: `
            <h2>Infinitive যুক্ত বাক্যের Voice</h2>
            <p>To + Verb থাকলে Passive এ <strong>To be + V3</strong> হয়।</p>
            
            <div class="example-box">
                <p><strong>A:</strong> I have to do it.<br>
                <strong>P:</strong> It has <strong>to be done</strong> by me.</p>
                
                <p><strong>A:</strong> He is going to open a shop.<br>
                <strong>P:</strong> A shop is going <strong>to be opened</strong> by him.</p>
            </div>
        `
    },
    {
        title: "২৪. ব্যতিক্রম ও টিপস (Advanced)",
        content: `
            <h2>কিছু ব্যতিক্রম নিয়ম</h2>
            
            <h3>Complex Sentence:</h3>
            <p><strong>A:</strong> I know that he did the work.<br>
            <strong>P:</strong> It is known to me that the work was done by him.</p>

            <h3>Intransitive Verb এর Passive হয় না:</h3>
            <p>Go, Sleep, Die, Come ইত্যাদি Verb এর সাধারণ Passive হয় না।</p>
            <p>Active: He goes to school. (এর Passive হবে না)</p>
            
            
        `
    },
    {
        title: "২৫. লেখক পরিচিতি ও সমাপ্তি",
        content: `
            <h2>Voice Change কোর্স সমাপ্তি</h2>
            <p>শুভেচ্ছা! আপনি Voice Change এর সম্পূর্ণ কোর্স শেষ করেছেন। এখন প্রচুর অনুশীলন করুন।</p>
            
            <div style="text-align:center;">
                

[Image of author]

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
            </div>
            
            <p style="text-align:center; margin-top:30px;">
                শিখতে থাকুন, এগিয়ে যান!
            </p>
        `
    },
    {
        title: "১. Parts of Speech পরিচিতি",
        content: `
            <h2>Parts of Speech কাকে বলে?</h2>
            <p>বাক্যে ব্যবহৃত প্রতিটি অর্থবোধক শব্দকে একেকটি Parts of Speech বা 'পদ' বলে।</p>
            <p>সহজ কথায়, একটি বাক্যের বিভিন্ন অংশই হলো Parts of Speech.</p>
            
            

[Image of parts_of_speech_tree]


            <div class="rule-box">
                <strong>প্রধান ৮ প্রকার:</strong>
                <ol>
                    <li>Noun (বিশেষ্য)</li>
                    <li>Pronoun (সর্বনাম)</li>
                    <li>Adjective (নাম বিশেষণ)</li>
                    <li>Verb (ক্রিয়া)</li>
                    <li>Adverb (ক্রিয়া বিশেষণ)</li>
                    <li>Preposition (পদান্বয়ী অব্যয়)</li>
                    <li>Conjunction (সংযোজক অব্যয়)</li>
                    <li>Interjection (আবেগসূচক অব্যয়)</li>
                </ol>
            </div>
        `
    },
    {
        title: "২. Noun (বিশেষ্য) - বিস্তারিত",
        content: `
            <h2>Noun কাকে বলে?</h2>
            <p>যেকোনো কিছুর নামকেই Noun বলে। এই পৃথিবীতে যা কিছু দেখা যায় বা অনুভব করা যায় এবং যার নাম আছে, তাই Noun।</p>
            
            <div class="example-box">
                <ul>
                    <li><strong>ব্যক্তির নাম:</strong> Rahim, Karim, John.</li>
                    <li><strong>বস্তুর নাম:</strong> Pen, Book, Table.</li>
                    <li><strong>জায়গার নাম:</strong> Dhaka, London.</li>
                    <li><strong>গুণের নাম:</strong> Kindness, Honesty.</li>
                </ul>
            </div>
            
        `
    },
    {
        title: "৩. Noun এর প্রকারভেদ (Classification)",
        content: `
            <h2>Noun প্রধানত ৫ প্রকার:</h2>
            <p>কংক্রিট বা ইন্দ্রিয়গ্রাহ্য এবং অ্যাবস্ট্রাক্ট বা গুণবাচক দিক থেকে Noun কে ভাগ করা হয়।</p>
            
            <ul>
                <li>1. Proper Noun (নামবাচক বিশেষ্য)</li>
                <li>2. Common Noun (জাতিবাচক বিশেষ্য)</li>
                <li>3. Collective Noun (সমষ্টিবাচক বিশেষ্য)</li>
                <li>4. Material Noun (বস্তুবাচক বিশেষ্য)</li>
                <li>5. Abstract Noun (গুণবাচক বিশেষ্য)</li>
            </ul>
            
        `
    },
    {
        title: "৪. Proper Noun (নির্দিষ্ট নাম)",
        content: `
            <h2>Proper Noun কী?</h2>
            <p>যে Noun দ্বারা কোনো নির্দিষ্ট ব্যক্তি, বস্তু বা স্থানের নাম বোঝায়।</p>
            
            <div class="rule-box">
                <strong>নিয়ম:</strong> Proper Noun এর প্রথম অক্ষর সর্বদা Capital Letter (বড় হাতের) হয়।
            </div>

            <div class="example-box">
                <ul>
                    <li><strong>Dhaka</strong> is a big city. (ঢাকা একটি নির্দিষ্ট শহরের নাম)</li>
                    <li><strong>The Padma</strong> is a big river. (পদ্মা একটি নির্দিষ্ট নদীর নাম)</li>
                    <li><strong>Rahim</strong> is a good boy.</li>
                </ul>
            </div>
        `
    },
    {
        title: "৫. Common Noun (সাধারণ নাম)",
        content: `
            <h2>Common Noun কী?</h2>
            <p>যে Noun দ্বারা কোনো নির্দিষ্ট ব্যক্তি বা বস্তুকে না বুঝিয়ে সেই জাতীয় সকলকে বোঝায়।</p>
            
            <table border="1">
                <tr><th>Proper Noun</th><th>Common Noun</th></tr>
                <tr><td>Rahim (একজন নির্দিষ্ট ব্যক্তি)</td><td>Man (সমস্ত মানুষ জাতি)</td></tr>
                <tr><td>Padma (একটি নদী)</td><td>River (সকল নদী)</td></tr>
                <tr><td>Dhaka</td><td>City</td></tr>
            </table>
            
        `
    },
    {
        title: "৬. Collective Noun (সমষ্টি)",
        content: `
            <h2>Collective Noun কী?</h2>
            <p>যে শব্দ দ্বারা সমজাতীয় কতগুলো ব্যক্তি বা বস্তুকে পৃথকভাবে না বুঝিয়ে তাদের সমষ্টি বা দলকে বোঝায়।</p>
            
            <div class="example-box">
                <ul>
                    <li><strong>Army:</strong> সৈন্যদের সমষ্টি।</li>
                    <li><strong>Class:</strong> ছাত্রদের সমষ্টি।</li>
                    <li><strong>Team:</strong> খেলোয়াড়দের সমষ্টি।</li>
                    <li><strong>Family:</strong> সদস্যদের সমষ্টি।</li>
                </ul>
            </div>
            <p>বাক্য: The <strong>Team</strong> is playing well.</p>
        `
    },
    {
        title: "৭. Material Noun (বস্তু)",
        content: `
            <h2>Material Noun কী?</h2>
            <p>যে সব দ্রব্য গণনা করা যায় না কিন্তু ওজন বা পরিমাপ করা যায়।</p>
            
            <div class="example-box">
                <ul>
                    <li>Water (পানি) - গোনা যায় না।</li>
                    <li>Gold (স্বর্ণ) - ওজন করা হয়।</li>
                    <li>Rice (চাল), Milk (দুধ), Iron (লোহা)।</li>
                </ul>
            </div>
            <p class="note-box">Material Noun এর আগে সাধারণত Article (a, an, the) বসে না।</p>
        `
    },
    {
        title: "৮. Abstract Noun (গুণবাচক)",
        content: `
            <h2>Abstract Noun কী?</h2>
            <p>যে Noun দ্বারা কোনো ব্যক্তি বা বস্তুর দোষ, গুণ, অবস্থা বা কাজের নাম বোঝায়। এগুলো ধরা বা ছোঁয়া যায় না, শুধু অনুভব করা যায়।</p>
            
            <div class="example-box">
                <ul>
                    <li><strong>Kindness</strong> (দয়া)</li>
                    <li><strong>Honesty</strong> (সততা)</li>
                    <li><strong>Happiness</strong> (সুখ)</li>
                    <li><strong>Freedom</strong> (স্বাধীনতা)</li>
                </ul>
            </div>
        `
    },
    {
        title: "৯. Countable & Uncountable Noun",
        content: `
            <h2>গণনার ভিত্তিতে Noun ২ প্রকার</h2>
            
            <h3>1. Countable Noun:</h3>
            <p>যা গণনা করা যায়। যেমন: Pen, Book, Boy, Star.</p>
            
            <h3>2. Uncountable Noun:</h3>
            <p>যা গণনা করা যায় না। যেমন: Water, Oil, Sugar, Honesty, Money (টাকা গোনা যায় কিন্তু Money শব্দটি Uncountable).</p>
            
            
        `
    },
    {
        title: "১০. Pronoun (সর্বনাম) - বিস্তারিত",
        content: `
            <h2>Pronoun কাকে বলে?</h2>
            <p>Pro অর্থ 'পরিবর্তে' আর Noun অর্থ 'বিশেষ্য'। অর্থাৎ Noun এর পরিবর্তে যে শব্দ বসে তাকে Pronoun বলে।</p>
            
            <div class="example-box">
                <p><strong>Karim</strong> is a student. <strong>He</strong> goes to school.</p>
                <p>এখানে 'Karim' হলো Noun এবং 'He' হলো Pronoun.</p>
            </div>
            
            <h3>Pronoun ৮ প্রকার:</h3>
            <p>Personal, Demonstrative, Interrogative, Relative, Indefinite, Distributive, Reflexive, Reciprocal.</p>
        `
    },
    {
        title: "১১. Personal Pronoun (ব্যক্তিবাচক)",
        content: `
            <h2>Personal Pronoun</h2>
            <p>কোনো ব্যক্তি বা বস্তুর পরিবর্তে যে Pronoun বসে।</p>
            
            <table border="1">
                <tr><th>Subjective</th><th>Objective</th><th>Possessive</th></tr>
                <tr><td>I (আমি)</td><td>Me (আমাকে)</td><td>My (আমার)</td></tr>
                <tr><td>We (আমরা)</td><td>Us</td><td>Our</td></tr>
                <tr><td>You (তুমি)</td><td>You</td><td>Your</td></tr>
                <tr><td>He (সে)</td><td>Him</td><td>His</td></tr>
                <tr><td>They (তারা)</td><td>Them</td><td>Their</td></tr>
            </table>
        `
    },
    {
        title: "১২. Demonstrative & Interrogative Pronoun",
        content: `
            <h2>Demonstrative Pronoun (নির্দেশক)</h2>
            <p>কাছের বা দূরের কোনো কিছু নির্দেশ করতে ব্যবহৃত হয়।</p>
            <ul>
                <li><strong>This</strong> is my pen. (কাছে)</li>
                <li><strong>That</strong> is your house. (দূরে)</li>
            </ul>

            <h2>Interrogative Pronoun (প্রশ্নবোধক)</h2>
            <p>প্রশ্ন করার জন্য ব্যবহৃত হয়।</p>
            <ul>
                <li><strong>Who</strong> are you?</li>
                <li><strong>What</strong> do you want?</li>
            </ul>
        `
    },
    {
        title: "১৩. Adjective (দোষ-গুণ) - বিস্তারিত",
        content: `
            <h2>Adjective কাকে বলে?</h2>
            <p>যে শব্দ Noun বা Pronoun এর দোষ, গুণ, অবস্থা, সংখ্যা বা পরিমাণ প্রকাশ করে।</p>
            
            <div class="example-box">
                <ul>
                    <li><strong>গুণ:</strong> Good, Bad, Beautiful.</li>
                    <li><strong>অবস্থা:</strong> Rich, Poor, Ill.</li>
                    <li><strong>সংখ্যা:</strong> One, Two, Many.</li>
                    <li><strong>পরিমাণ:</strong> Much, Little.</li>
                </ul>
            </div>
            
        `
    },
    {
        title: "১৪. Adjective এর প্রকারভেদ",
        content: `
            <h2>প্রধান ৪ প্রকার Adjective:</h2>
            <ol>
                <li><strong>Adjective of Quality:</strong> গুণ বোঝায় (Nice, Good).</li>
                <li><strong>Adjective of Quantity:</strong> পরিমাণ বোঝায় (Much, Some).</li>
                <li><strong>Adjective of Number:</strong> সংখ্যা বোঝায় (Five, First).</li>
                <li><strong>Pronominal Adjective:</strong> Pronoun যখন Adjective এর কাজ করে (This, My).</li>
            </ol>
        `
    },
    {
        title: "১৫. Degrees of Comparison",
        content: `
            <h2>Degree ৩ প্রকার</h2>
            <p>Adjective এর তুলনাকে Degree বলে।</p>
            
            <table border="1">
                <tr><th>Positive</th><th>Comparative</th><th>Superlative</th></tr>
                <tr><td>Good (ভালো)</td><td>Better (আরও ভালো)</td><td>Best (সবচেয়ে ভালো)</td></tr>
                <tr><td>Big</td><td>Bigger</td><td>Biggest</td></tr>
                <tr><td>Beautiful</td><td>More Beautiful</td><td>Most Beautiful</td></tr>
            </table>
        `
    },
    {
        title: "১৬. Verb (ক্রিয়া) - বাক্যের প্রাণ",
        content: `
            <h2>Verb কাকে বলে?</h2>
            <p>যে শব্দ দ্বারা কোনো কিছু করা, হওয়া বা থাকা বোঝায় তাকে Verb বলে। Verb ছাড়া বাক্য গঠিত হতে পারে না।</p>
            
            <div class="example-box">
                <p>I <strong>play</strong> football. (কাজ করা)</p>
                <p>He <strong>is</strong> a doctor. (হওয়া)</p>
                <p>I <strong>have</strong> a pen. (থাকা)</p>
            </div>
            
        `
    },
    {
        title: "১৭. Finite & Non-finite Verb",
        content: `
            <h2>1. Finite Verb (সমাপিকা ক্রিয়া)</h2>
            <p>যে Verb দ্বারা বাক্যের অর্থ সম্পূর্ণ হয় এবং Subject ও Tense অনুযায়ী রূপ পরিবর্তন করে।</p>
            <p>উদাহরণ: I <strong>go</strong> to school.</p>

            <h2>2. Non-finite Verb (অসমাপিকা ক্রিয়া)</h2>
            <p>যে Verb দ্বারা বাক্যের অর্থ সম্পূর্ণ হয় না।</p>
            <p>উদাহরণ: I like to <strong>play</strong>. (খেলা করতে - কাজ শেষ হয়নি)</p>
        `
    },
    {
        title: "১৮. Transitive & Intransitive Verb",
        content: `
            <h2>1. Transitive Verb (সকর্মক ক্রিয়া)</h2>
            <p>যে Verb এর Object বা কর্ম থাকে। (কি বা কাকে দিয়ে প্রশ্ন করলে উত্তর পাওয়া যায়)</p>
            <p>উদাহরণ: He reads a <strong>book</strong>. (সে কি পড়ে? বই)</p>

            <h2>2. Intransitive Verb (অকর্মক ক্রিয়া)</h2>
            <p>যে Verb এর কোনো Object থাকে না।</p>
            <p>উদাহরণ: He sleeps. (সে ঘুমায় - এখানে কোনো অবজেক্ট নেই)</p>
        `
    },
    {
        title: "১৯. Auxiliary Verb (সাহায্যকারী ক্রিয়া)",
        content: `
            <h2>Auxiliary বা Helping Verb</h2>
            <p>যে Verb মূল Verb কে Tense বা Mood গঠনে সাহায্য করে।</p>
            
            <div class="rule-box">
                <strong>Principal Auxiliaries:</strong> Am, is, are, was, were, have, has, had, do, does, did.<br>
                <strong>Modal Auxiliaries:</strong> Can, could, may, might, shall, should, will, would, must.
            </div>
            
            <p>Example: I <strong>am</strong> playing. (এখানে 'am' সাহায্য করছে)</p>
        `
    },
    {
        title: "২০. Adverb (ক্রিয়া বিশেষণ)",
        content: `
            <h2>Adverb কাকে বলে?</h2>
            <p>যে শব্দ Verb, Adjective বা অন্য কোনো Adverb কে মডিফাই করে (অর্থাৎ কেমন, কোথায়, কখন ইত্যাদি বোঝায়)।</p>
            
            <div class="example-box">
                <p><strong>Slowly:</strong> He walks slowly. (সে ধীরে হাঁটে - কেমনভাবে?)</p>
                <p><strong>Very:</strong> She is very beautiful. (সে খুব সুন্দর - কতটা?)</p>
                <p><strong>Now:</strong> He will come now. (সে এখন আসবে - কখন?)</p>
            </div>
            
        `
    },
    {
        title: "২১. Preposition (পদান্বয়ী অব্যয়)",
        content: `
            <h2>Preposition এর কাজ কী?</h2>
            <p>Pre (পূর্বে) + Position (অবস্থান)। যে শব্দ Noun বা Pronoun এর আগে বসে বাক্যের অন্য শব্দের সাথে সম্পর্ক স্থাপন করে।</p>
            
            <div class="example-box">
                <p>The book is <strong>on</strong> the table.</p>
                <p>The cat is <strong>under</strong> the chair.</p>
                <p>He is going <strong>to</strong> school.</p>
            </div>
            
        `
    },
    {
        title: "২২. কিছু গুরুত্বপূর্ণ Preposition",
        content: `
            <h2>ব্যবহার বিধি:</h2>
            <ul>
                <li><strong>In:</strong> বড় স্থানের আগে বা কোনো কিছুর ভেতরে বোঝালে। (In Dhaka, In the box)</li>
                <li><strong>At:</strong> ছোট স্থানের আগে। (At Mirpur)</li>
                <li><strong>On:</strong> কোনো কিছুর ওপর ছুঁয়ে থাকলে। (On the table)</li>
                <li><strong>By:</strong> পাশে বা দ্বারা। (Sat by me)</li>
                <li><strong>Between:</strong> দুইয়ের মধ্যে। (Between two boys)</li>
                <li><strong>Among:</strong> অনেকের মধ্যে। (Among the students)</li>
            </ul>
        `
    },
    {
        title: "২৩. Conjunction (সংযোজক)",
        content: `
            <h2>Conjunction কাকে বলে?</h2>
            <p>যে শব্দ দুটি শব্দ বা বাক্যকে যুক্ত করে।</p>
            
            <div class="rule-box">
                <strong>Common Conjunctions:</strong> And, But, Or, Because, So.
            </div>
            
            <div class="example-box">
                <p>Rahim <strong>and</strong> Karim are brothers.</p>
                <p>He is poor <strong>but</strong> honest.</p>
                <p>Do <strong>or</strong> die.</p>
            </div>
        `
    },
    {
        title: "২৪. Interjection (আবেগসূচক)",
        content: `
            <h2>Interjection কী?</h2>
            <p>যে শব্দ দ্বারা মনের আকস্মিক আবেগ (সুখ, দুঃখ, বিস্ময়) প্রকাশ পায়।</p>
            <p>এর পরে সাধারণত বিস্ময়সূচক চিহ্ন (!) বসে।</p>
            
            <div class="example-box">
                <ul>
                    <li><strong>Hurrah!</strong> We have won the game. (আনন্দ)</li>
                    <li><strong>Alas!</strong> I am undone. (দুঃখ)</li>
                    <li><strong>Wow!</strong> What a beautiful bird. (বিস্ময়)</li>
                    <li><strong>Hush!</strong> The baby is sleeping. (সতর্কতা)</li>
                </ul>
            </div>
        `
    },
    {
        title: "২৫. লেখক পরিচিতি ও সমাপ্তি",
        content: `
            <h2>Parts of Speech এর কোর্স সমাপ্তি</h2>
            <p>অভিনন্দন! আপনি ইংরেজি গ্রামারের সবচেয়ে গুরুত্বপূর্ণ অংশটি শেষ করেছেন। নিয়মিত অনুশীলন করলে আপনি এতে আরও দক্ষ হবেন।</p>
            
            <div style="text-align:center; margin-top:20px;">
                

[Image of author]

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
            </div>
            
            <p style="text-align:center; margin-top:30px; color:#555;">
                শিখতে থাকুন, এগিয়ে যান!
            </p>
        `
    },
    {
        title: "১. Alphabet (বর্ণমালা)",
        content: `
            <h2>Alphabet বা বর্ণমালা কাকে বলে?</h2>
            <p>ইংরেজিতে A থেকে Z পর্যন্ত মোট ২৬টি বর্ণ আছে। এই সবগুলোকে একসাথে Alphabet বা বর্ণমালা বলে।</p>
            
            

[Image of alphabet_chart]


            <div class="rule-box">
                <strong>📝 দুই ধরণের বর্ণ আছে:</strong>
                <ul>
                    <li><strong>Vowel (স্বরবর্ণ):</strong> A, E, I, O, U (মোট ৫টি)</li>
                    <li><strong>Consonant (ব্যঞ্জনবর্ণ):</strong> বাকি ২১টি (B, C, D...)</li>
                </ul>
            </div>
            
            <p><strong>Example:</strong><br>
            Apple (অ্যাপল) - এখানে 'A' এবং 'e' হলো Vowel.</p>
        `
    },
    {
        title: "২. Word (শব্দ)",
        content: `
            <h2>Word বা শব্দ কী?</h2>
            <p>কতগুলো Letter বা বর্ণ পাশাপাশি বসে যদি কোনো অর্থ প্রকাশ করে, তবে তাকে Word বলে।</p>
            
            <div class="example-box">
                <p><strong>সঠিক:</strong> Pen (কলম) -> এটি একটি Word.</p>
                <p><strong>ভুল:</strong> Epn -> এর কোনো অর্থ নেই, তাই এটি Word নয়।</p>
            </div>
            
            
        `
    },
    {
        title: "৩. Sentence (বাক্য)",
        content: `
            <h2>Sentence বা বাক্য</h2>
            <p>কতগুলো শব্দ পাশাপাশি বসে মনের ভাব প্রকাশ করলে তাকে Sentence বলে।</p>
            
            <div class="rule-box">
                <p>গঠন: <strong>Subject + Verb + Object</strong></p>
            </div>
            
            <div class="example-box">
                <p>🇺🇸 I eat rice.<br>🇧🇩 আমি ভাত খাই।</p>
                <p>🇺🇸 She plays football.<br>🇧🇩 সে ফুটবল খেলে।</p>
            </div>
        `
    },
    {
        title: "৪. Parts of Speech (পদ প্রকরণ)",
        content: `
            <h2>Parts of Speech পরিচিতি</h2>
            <p>Sentence এ ব্যবহৃত প্রতিটি শব্দকে এক একটি Parts of Speech বলে। এটি ৮ প্রকার।</p>
            
            

[Image of parts_of_speech_tree]


            <ul>
                <li>1. Noun (বিশেষ্য)</li>
                <li>2. Pronoun (সর্বনাম)</li>
                <li>3. Adjective (নাম বিশেষণ)</li>
                <li>4. Verb (ক্রিয়া)</li>
                <li>5. Adverb (ক্রিয়া বিশেষণ)</li>
                <li>6. Preposition (পদান্বয়ী অব্যয়)</li>
                <li>7. Conjunction (সংযোজক অব্যয়)</li>
                <li>8. Interjection (আবেগসূচক অব্যয়)</li>
            </ul>
        `
    },
    {
        title: "৫. Noun (বিশেষ্য)",
        content: `
            <h2>Noun কাকে বলে?</h2>
            <p>কোনো কিছুর নামকেই Noun বলে। সেটা হতে পারে ব্যক্তির নাম, জায়গার নাম বা বস্তুর নাম।</p>
            
            <div class="example-box">
                <ul>
                    <li><strong>নাম:</strong> Rahim, Karim</li>
                    <li><strong>জায়গা:</strong> Dhaka, London</li>
                    <li><strong>বস্তু:</strong> Chair, Table, Pen</li>
                </ul>
            </div>
            
        `
    },
    {
        title: "৬. Pronoun (সর্বনাম)",
        content: `
            <h2>Pronoun বা সর্বনাম</h2>
            <p>Noun এর পরিবর্তে যে শব্দ বসে তাকে Pronoun বলে।</p>
            
            <div class="example-box">
                <p>Rahim is a good boy. <strong>He</strong> goes to school.</p>
                <p>এখানে 'Rahim' এর বদলে 'He' বসেছে। তাই He হলো Pronoun.</p>
            </div>
            
            <p><strong>Common Pronouns:</strong> I, We, You, He, She, They, It.</p>
        `
    },
    {
        title: "৭. Adjective (দোষ-গুণ)",
        content: `
            <h2>Adjective কাকে বলে?</h2>
            <p>যে শব্দ দিয়ে Noun বা Pronoun এর দোষ, গুণ, অবস্থা, সংখ্যা বা পরিমাণ বোঝায়।</p>
            
            <div class="example-box">
                <ul>
                    <li>Good (ভালো) - He is a <strong>good</strong> boy.</li>
                    <li>Red (লাল) - It is a <strong>red</strong> flower.</li>
                    <li>Fat (মোটা) - The cat is <strong>fat</strong>.</li>
                </ul>
            </div>
        `
    },
    {
        title: "৮. Verb (ক্রিয়া)",
        content: `
            <h2>Verb বা কাজ</h2>
            <p>যে শব্দ দিয়ে কোনো কাজ করা বোঝায় তাকে Verb বলে। ইংলিশ গ্রামারে Verb কে বাক্যের প্রাণ বলা হয়।</p>
            
            <div class="example-box">
                <ul>
                    <li>Play (খেলা করা)</li>
                    <li>Eat (খাওয়া)</li>
                    <li>Read (পড়া)</li>
                    <li>Sleep ( ঘুমানো)</li>
                </ul>
            </div>
            

[Image of action_verbs]

        `
    },
    {
        title: "৯. Adverb (ক্রিয়া বিশেষণ)",
        content: `
            <h2>Adverb কী?</h2>
            <p>যে শব্দ Verb কে মডিফাই করে, অর্থাৎ কাজটি 'কেমনভাবে' বা 'কখন' হচ্ছে তা বলে দেয়।</p>
            
            <div class="example-box">
                <p>He runs <strong>slowly</strong>. (সে ধীরে দৌড়ায়)</p>
                <p>She sings <strong>sweetly</strong>. (সে মিষ্টি করে গায়)</p>
            </div>
            <p>টিপস: বেশিরভাগ Adverb এর শেষে 'ly' থাকে।</p>
        `
    },
    {
        title: "১০. Preposition",
        content: `
            <h2>Preposition (অবস্থান)</h2>
            <p>Pre অর্থ পূর্বে, Position অর্থ অবস্থান। যে শব্দ Noun বা Pronoun এর আগে বসে তার অবস্থান নির্দেশ করে।</p>
            
            

            <div class="example-box">
                <ul>
                    <li><strong>On:</strong> উপরে (ছুঁয়ে থাকলে) - The pen is <strong>on</strong> the table.</li>
                    <li><strong>In:</strong> ভেতরে - The fish is <strong>in</strong> the water.</li>
                    <li><strong>Under:</strong> নিচে - The cat is <strong>under</strong> the chair.</li>
                </ul>
            </div>
        `
    },
    {
        title: "১১. Number (বচন)",
        content: `
            <h2>Number বা বচন</h2>
            <p>যা দিয়ে কোনো কিছুর সংখ্যা বোঝায়। এটি দুই প্রকার:</p>
            
            <table border="1">
                <tr>
                    <th>Singular (একবচন)</th>
                    <th>Plural (বহুবচন)</th>
                </tr>
                <tr>
                    <td>Cat (একটি বিড়াল)</td>
                    <td>Cats (অনেক বিড়াল)</td>
                </tr>
                <tr>
                    <td>Box</td>
                    <td>Boxes</td>
                </tr>
                <tr>
                    <td>Man</td>
                    <td>Men (ব্যতিক্রম)</td>
                </tr>
            </table>
        `
    },
    {
        title: "১২. Gender (লিঙ্গ)",
        content: `
            <h2>Gender বা লিঙ্গ</h2>
            <ul>
                <li><strong>Masculine (পুরুষ):</strong> Father, Brother, King.</li>
                <li><strong>Feminine (নারী):</strong> Mother, Sister, Queen.</li>
                <li><strong>Common (উভয়):</strong> Baby, Student, Friend.</li>
                <li><strong>Neuter (ক্লীব):</strong> Chair, Table, Book.</li>
            </ul>
        `
    },
    {
        title: "১৩. Person (পুরুষ)",
        content: `
            <h2>Person তিন প্রকার</h2>
            <div class="rule-box">
                <ol>
                    <li><strong>1st Person (আমি/আমরা):</strong> I, We.</li>
                    <li><strong>2nd Person (তুমি/তোমরা):</strong> You.</li>
                    <li><strong>3rd Person (বাকি সব):</strong> He, She, They, Rahim, Karim.</li>
                </ol>
            </div>
            <p class="note-box">Note: Present Indefinite Tense এ Subject যদি 3rd Person Singular হয়, তবে Verb এর সাথে s/es যুক্ত হয়।</p>
        `
    },
    {
        title: "১৪. Articles (A, An, The)",
        content: `
            <h2>Article ব্যবহারের নিয়ম</h2>
            
            <h3>A এবং An:</h3>
            <ul>
                <li>শব্দ Consonant দিয়ে শুরু হলে <strong>A</strong> বসে। (A cat, A dog)</li>
                <li>শব্দ Vowel (a,e,i,o,u) দিয়ে শুরু হলে <strong>An</strong> বসে। (An apple, An egg)</li>
            </ul>

            <h3>The:</h3>
            <p>নির্দিষ্ট করে কিছু বোঝালে বা পৃথিবীতে যা একটিই আছে তার আগে The বসে। (The sun, The Padma).</p>
        `
    },
    {
        title: "১৫. Tense (কাল) - পরিচিতি",
        content: `
            <h2>Tense বা কাল</h2>
            <p>ক্রিয়া সম্পন্ন হওয়ার সময়কে Tense বলে। এটি প্রধানত ৩ প্রকার:</p>
            <ol>
                <li><strong>Present Tense:</strong> বর্তমান কাল (আমি খাই)।</li>
                <li><strong>Past Tense:</strong> অতীত কাল (আমি খেয়েছিলাম)।</li>
                <li><strong>Future Tense:</strong> ভবিষ্যৎ কাল (আমি খাব)।</li>
            </ol>
            
        `
    },
    {
        title: "১৬. Present Tense (বর্তমান কাল)",
        content: `
            <h2>Present Indefinite Tense</h2>
            <p>বর্তমানে কোনো কাজ হয় বা অভ্যাসগত সত্য বোঝালে।</p>
            <div class="rule-box">Structure: Subject + Verb(present form) + Object</div>
            <p>Example: I go to school. (আমি স্কুলে যাই)</p>
            
            <h2>Present Continuous Tense</h2>
            <p>বর্তমানে কোনো কাজ চলছে।</p>
            <div class="rule-box">Structure: Sub + am/is/are + Verb(ing) + Object</div>
            <p>Example: I am eating rice. (আমি ভাত খাচ্ছি)</p>
        `
    },
    {
        title: "১৭. Past Tense (অতীত কাল)",
        content: `
            <h2>Past Indefinite Tense</h2>
            <p>অতীতে কোনো কাজ হয়েছিল।</p>
            <div class="rule-box">Structure: Sub + Verb(past form) + Object</div>
            <p>Example: I <strong>ate</strong> rice. (আমি ভাত খেয়েছিলাম)</p>
        `
    },
    {
        title: "১৮. Future Tense (ভবিষ্যৎ কাল)",
        content: `
            <h2>Future Indefinite Tense</h2>
            <p>ভবিষ্যতে কোনো কাজ হবে।</p>
            <div class="rule-box">Structure: Sub + shall/will + Verb(base form) + Object</div>
            <p>Example: I <strong>will go</strong> to Dhaka. (আমি ঢাকা যাব)</p>
        `
    },
    {
        title: "১৯. Punctuation (বিরাম চিহ্ন)",
        content: `
            <h2>বিরাম চিহ্নের ব্যবহার</h2>
            <ul>
                <li><strong>Full Stop (.):</strong> বাক্য শেষ হলে। (He is good.)</li>
                <li><strong>Comma (,):</strong> অল্প থামতে হলে। (Pen, pencil, and book.)</li>
                <li><strong>Question Mark (?):</strong> প্রশ্ন করলে। (What is your name?)</li>
                <li><strong>Exclamation Mark (!):</strong> আবেগ প্রকাশে। (Wow! What a bird!)</li>
            </ul>
        `
    },
    {
        title: "২০. লেখক পরিচিতি",
        content: `
            <h2>ধন্যবাদান্তে</h2>
            <div style="text-align:center;">
                

[Image of author]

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
        title: "১. Tense বা কাল পরিচিতি",
        content: `
            <h2>Tense কী এবং কেন শিখব?</h2>
            <p>Tense শব্দের অর্থ হলো 'কাল' বা 'সময়'। ইংরেজি বাক্যে কোনো কাজ কখন হচ্ছে (এখন, আগে নাকি পরে) তা বোঝাতে Verb-এর যে পরিবর্তন হয়, তাকে Tense বলে।</p>
            
            <p>সহজ কথায়: <strong>Tense = Time of Action.</strong></p>
            
            

            <div class="rule-box">
                <h3>প্রধান ৩ প্রকার Tense:</h3>
                <ul>
                    <li><strong>1. Present Tense:</strong> বর্তমান কাল (আমি করি)।</li>
                    <li><strong>2. Past Tense:</strong> অতীত কাল (আমি করেছিলাম)।</li>
                    <li><strong>3. Future Tense:</strong> ভবিষ্যৎ কাল (আমি করব)।</li>
                </ul>
            </div>
            <p>ইংরেজি ভাষায় কথা বলতে বা লিখতে গেলে Tense হলো মেরুদণ্ডের মতো। এটি ছাড়া বাক্য গঠন অসম্ভব।</p>
        `
    },
    {
        title: "২. Tense এর প্রকারভেদ (Chart)",
        content: `
            <h2>এক নজরে ১২ প্রকার Tense</h2>
            <p>প্রতিটি প্রধান Tense-কে আবার ৪ ভাগে ভাগ করা হয়েছে। অর্থাৎ মোট ৩ x ৪ = ১২টি Tense.</p>

            <table border="1">
                <tr>
                    <th>Type</th>
                    <th>Present</th>
                    <th>Past</th>
                    <th>Future</th>
                </tr>
                <tr>
                    <td><strong>Indefinite</strong><br>(সাধারণ)</td>
                    <td>করি</td>
                    <td>করেছিলাম</td>
                    <td>করব</td>
                </tr>
                <tr>
                    <td><strong>Continuous</strong><br>(চলমান)</td>
                    <td>করছি</td>
                    <td>করছিলাম</td>
                    <td>করতে থাকব</td>
                </tr>
                <tr>
                    <td><strong>Perfect</strong><br>(পুরাঘটিত)</td>
                    <td>করেছি</td>
                    <td>করেছিলাম (আগে)</td>
                    <td>করে থাকব</td>
                </tr>
                <tr>
                    <td><strong>Perfect Cont.</strong><br>(সময়ের উল্লেখসহ চলমান)</td>
                    <td>সকাল থেকে করছি</td>
                    <td>সকাল থেকে করছিলাম</td>
                    <td>সকাল থেকে করতে থাকব</td>
                </tr>
            </table>
            
            
        `
    },
    {
        title: "৩. Present Indefinite Tense (বিস্তারিত)",
        content: `
            <h2>Present Indefinite Tense</h2>
            <p>বর্তমানে কোনো কাজ হয়, অভ্যাসগত সত্য বা চিরন্তন সত্য বোঝালে এই Tense হয়।</p>
            
            <div class="rule-box">
                <strong>গঠন (Structure):</strong><br>
                Subject + Verb (Present Form) + Object
            </div>

            <h3>Examples:</h3>
            <ul>
                <li>আমি ভাত খাই - I eat rice.</li>
                <li>সে স্কুলে যায় - He goes to school.</li>
                <li>সূর্য পূর্ব দিকে ওঠে - The sun rises in the east.</li>
            </ul>

            <div class="note-box">
                <strong>⚠️ জরুরি নিয়ম:</strong><br>
                Subject যদি 3rd Person Singular (He, She, It, Rahim) হয়, তবে Verb এর শেষে 's' বা 'es' যোগ করতে হয়।
                <br>যেমন: He <strong>eats</strong> rice.
            </div>
            
            

[Image of present_indefinite]

        `
    },
    {
        title: "৪. Present Continuous Tense",
        content: `
            <h2>Present Continuous Tense</h2>
            <p>বর্তমানে কোনো কাজ চলছে বা হচ্ছে বোঝালে। (বাংলায় ক্রিয়ার শেষে: চ্ছ, চ্ছি, চ্ছে থাকে)</p>

            <div class="rule-box">
                <strong>গঠন:</strong><br>
                Sub + am / is / are + Verb(ing) + Object
            </div>

            <h3>ব্যবহারবিধি:</h3>
            <ul>
                <li><strong>I am:</strong> I am playing.</li>
                <li><strong>He/She is:</strong> He is reading.</li>
                <li><strong>You/We/They are:</strong> They are running.</li>
            </ul>

            <div class="example-box">
                <p>আমি এখন লিখছি - I am writing now.</p>
                <p>মা রান্না করছে - Mother is cooking.</p>
            </div>
        `
    },
    {
        title: "৫. Present Perfect Tense",
        content: `
            <h2>Present Perfect Tense</h2>
            <p>কোনো কাজ এইমাত্র শেষ হয়েছে, কিন্তু তার ফল এখনো বর্তমান আছে। (বাংলায়: ছি, ছ, ছে, ছেন)</p>

            <div class="rule-box">
                <strong>গঠন:</strong><br>
                Sub + have / has + Verb(Past Participle/V3) + Object
            </div>

            <h3>Examples:</h3>
            <ul>
                <li>আমি ভাত খেয়েছি - I <strong>have eaten</strong> rice.</li>
                <li>সে গ্লাসটি ভেঙেছে - He <strong>has broken</strong> the glass.</li>
            </ul>

            <div class="note-box">
                <strong>মনে রাখবেন:</strong> Just, just now, already, yet, ever, lately থাকলে এই Tense হয়।
            </div>
        `
    },
    {
        title: "৬. Present Perfect Continuous",
        content: `
            <h2>Present Perfect Continuous Tense</h2>
            <p>কোনো কাজ পূর্বে শুরু হয়ে বর্তমানেও চলছে এবং সময়ের উল্লেখ আছে।</p>

            <div class="rule-box">
                <strong>গঠন:</strong><br>
                Sub + have been / has been + Verb(ing) + Since/For + Time
            </div>

            <h3>Since vs For:</h3>
            <ul>
                <li><strong>Since:</strong> নির্দিষ্ট সময় (Point of time) - Since morning, Since Sunday.</li>
                <li><strong>For:</strong> সময়ের ব্যাপ্তি (Period of time) - For 2 hours, For 5 days.</li>
            </ul>

            <div class="example-box">
                <p>সকাল থেকে বৃষ্টি হচ্ছে - It has been raining <strong>since</strong> morning.</p>
                <p>সে দুই ঘণ্টা ধরে পড়ছে - He has been reading <strong>for</strong> 2 hours.</p>
            </div>
            
        `
    },
    {
        title: "৭. Past Indefinite Tense",
        content: `
            <h2>Past Indefinite Tense</h2>
            <p>অতীতে কোনো কাজ শেষ হয়েছিল। (বাংলায়: ল, লাম, লে, লেন)</p>

            <div class="rule-box">
                <strong>গঠন:</strong><br>
                Sub + Verb (Past Form/V2) + Object
            </div>

            <h3>Examples:</h3>
            <ul>
                <li>আমি স্কুলে গিয়েছিলাম - I <strong>went</strong> to school.</li>
                <li>সে বল খেলেছিল - He <strong>played</strong> football.</li>
                <li>তারা কাজটি করেছিল - They <strong>did</strong> the work.</li>
            </ul>

            <div class="note-box">
                Note: Yesterday, ago, long since, last night থাকলে সর্বদা Past Indefinite হয়।
            </div>
        `
    },
    {
        title: "৮. Past Continuous Tense",
        content: `
            <h2>Past Continuous Tense</h2>
            <p>অতীতে কোনো কাজ কিছুক্ষণ ধরে চলছিল। (বাংলায়: ছিলাম, ছিল, ছিলে)</p>

            <div class="rule-box">
                <strong>গঠন:</strong><br>
                Sub + was / were + Verb(ing) + Object
            </div>

            <h3>ব্যবহারবিধি:</h3>
            <ul>
                <li><strong>Was:</strong> I, He, She, It.</li>
                <li><strong>Were:</strong> We, You, They.</li>
            </ul>

            <div class="example-box">
                <p>সে ঘুমাচ্ছিল - He was sleeping.</p>
                <p>আমরা টিভি দেখছিলাম - We were watching TV.</p>
            </div>
        `
    },
    {
        title: "৯. Past Perfect Tense (খুব গুরুত্বপূর্ণ)",
        content: `
            <h2>Past Perfect Tense</h2>
            <p>অতীতে দুটি কাজ সম্পন্ন হলে, যেটি <strong>আগে</strong> ঘটেছিল সেটি Past Perfect এবং যেটি <strong>পরে</strong> ঘটেছিল সেটি Past Indefinite.</p>

            <div class="rule-box">
                <strong>গঠন:</strong><br>
                Sub + had + Verb(V3) + Object
            </div>

            <h3>ডাক্তার আসার আগে...</h3>
            <p>এই বিখ্যাত উদাহরণটি দেখুন:</p>
            <ul>
                <li>ডাক্তার আসার <strong>পূর্বে</strong> রোগীটি মারা গেল।<br>
                The patient <strong>had died</strong> before the doctor came.</li>
            </ul>

            <div class="note-box">
                <strong>সহজ সূত্র:</strong><br>
                Before এর আগে Had বসে।<br>
                After এর পরে Had বসে।
            </div>
            
        `
    },
    {
        title: "১০. Past Perfect Continuous",
        content: `
            <h2>Past Perfect Continuous Tense</h2>
            <p>অতীতে কোনো কাজ দীর্ঘ সময় ধরে চলছিল।</p>

            <div class="rule-box">
                <strong>গঠন:</strong><br>
                Sub + had been + Verb(ing) + Since/For + Time
            </div>

            <div class="example-box">
                <p>সে এক ঘণ্টা ধরে অপেক্ষা করছিল - He <strong>had been waiting</strong> for an hour.</p>
            </div>
        `
    },
    {
        title: "১১. Future Indefinite Tense",
        content: `
            <h2>Future Indefinite Tense</h2>
            <p>ভবিষ্যতে কোনো কাজ হবে। (বাংলায়: ব, বে, বেন)</p>

            <div class="rule-box">
                <strong>গঠন:</strong><br>
                Sub + shall / will + Verb(V1) + Object
            </div>

            <h3>Examples:</h3>
            <ul>
                <li>আমি ঢাকা যাব - I <strong>will go</strong> to Dhaka.</li>
                <li>সে কাজটি করবে - He <strong>will do</strong> the work.</li>
            </ul>
            <p>Note: আধুনিক ইংরেজিতে সব জায়গায় 'will' ব্যবহার করা যায়।</p>
        `
    },
    {
        title: "১২. Future Continuous Tense",
        content: `
            <h2>Future Continuous Tense</h2>
            <p>ভবিষ্যতে কোনো কাজ চলতে থাকবে। (বাংলায়: তে থাকব, তে থাকবে)</p>

            <div class="rule-box">
                <strong>গঠন:</strong><br>
                Sub + will be + Verb(ing) + Object
            </div>

            <div class="example-box">
                <p>আমি বই পড়তে থাকব - I <strong>will be reading</strong> the book.</p>
                <p>সে অপেক্ষা করতে থাকবে - He <strong>will be waiting</strong>.</p>
            </div>
        `
    },
    {
        title: "১৩. Future Perfect Tense",
        content: `
            <h2>Future Perfect Tense</h2>
            <p>ভবিষ্যতে নির্দিষ্ট সময়ের মধ্যে কোনো কাজ হয়ে থাকবে।</p>

            <div class="rule-box">
                <strong>গঠন:</strong><br>
                Sub + will have + Verb(V3) + Object
            </div>

            <div class="example-box">
                <p>বাবা আসার আগেই আমি পড়া শেষ করব।<br>
                I <strong>will have finished</strong> my lesson before father comes.</p>
            </div>
        `
    },
    {
        title: "১৪. Future Perfect Continuous",
        content: `
            <h2>Future Perfect Continuous Tense</h2>
            <p>ভবিষ্যতে কোনো কাজ দীর্ঘ সময় ধরে চলতে থাকবে। (এর ব্যবহার খুব কম)</p>

            <div class="rule-box">
                <strong>গঠন:</strong><br>
                Sub + will have been + Verb(ing) + for/from + Time
            </div>

            <p>Example: I will have been doing the work for two days.</p>
        `
    },
    {
        title: "১৫. Negative & Interrogative (প্রশ্ন ও না-বোধক)",
        content: `
            <h2>কীভাবে প্রশ্ন ও না-বোধক করবেন?</h2>
            
            <h3>Present Indefinite:</h3>
            <ul>
                <li><strong>Negative:</strong> Do not / Does not. (He does not go.)</li>
                <li><strong>Interrogative:</strong> Do / Does আগে আসবে। (Does he go?)</li>
            </ul>

            <h3>Past Indefinite:</h3>
            <ul>
                <li><strong>Negative:</strong> Did not + V1. (I did not go.)</li>
                <li><strong>Interrogative:</strong> Did + Sub + V1? (Did I go?)</li>
            </ul>

            <div class="note-box">
                মনে রাখবেন: Do, Does, Did ব্যবহার করলে মূল Verb-এর সাথে s/es বা Past form থাকে না। সর্বদা V1 হয়।
            </div>
        `
    },
    {
        title: "১৬. Right Form of Verbs এর নিয়ম",
        content: `
            <h2>Tense অনুযায়ী Verb এর সঠিক রূপ</h2>
            
            <p>১. বর্তমানে কোনো কাজ চলছে (Now, at this moment) থাকলে Present Continuous হয়।</p>
            <p>২. Yesterday, Last year, Last month থাকলে Past Indefinite হয়।</p>
            <p>৩. Tomorrow, Next week থাকলে Future Indefinite হয়।</p>
            <p>৪. Just, Already, Yet থাকলে Present Perfect হয়।</p>
            
            
        `
    },
    {
        title: "১৭. Stative Verbs (যেগুলোর Continuous হয় না)",
        content: `
            <h2>Stative Verbs</h2>
            <p>কিছু Verb আছে যাদের সাথে সাধারণত 'ing' যোগ করে Continuous Tense করা যায় না। এগুলোকে Indefinite Tense এ রাখতে হয়।</p>

            <div class="rule-box">
                <strong>List:</strong> See, hear, smell, like, love, hate, want, know, believe.
            </div>

            <h3>Examples:</h3>
            <ul>
                <li>❌ I am seeing a bird. (ভুল)</li>
                <li>✅ I see a bird. (সঠিক)</li>
                <li>❌ He is wanting a pen. (ভুল)</li>
                <li>✅ He wants a pen. (সঠিক)</li>
            </ul>
        `
    },
    {
        title: "১৮. ১০০টি গুরুত্বপূর্ণ Verb List",
        content: `
            <h2>Verb Forms (V1, V2, V3)</h2>
            <p>Tense পারার জন্য এই লিস্টটি মুখস্থ থাকা জরুরি।</p>

            <table border="1">
                <tr><th>V1 (Present)</th><th>V2 (Past)</th><th>V3 (Past Participle)</th></tr>
                <tr><td>Go (যাওয়া)</td><td>Went</td><td>Gone</td></tr>
                <tr><td>Eat (খাওয়া)</td><td>Ate</td><td>Eaten</td></tr>
                <tr><td>Do (করা)</td><td>Did</td><td>Done</td></tr>
                <tr><td>Come (আসা)</td><td>Came</td><td>Come</td></tr>
                <tr><td>Write (লেখা)</td><td>Wrote</td><td>Written</td></tr>
                <tr><td>See (দেখা)</td><td>Saw</td><td>Seen</td></tr>
                <tr><td>Buy (কেনা)</td><td>Bought</td><td>Bought</td></tr>
                <tr><td>Catch (ধরা)</td><td>Caught</td><td>Caught</td></tr>
            </table>
            <p>এরকম আরও Verb শিখতে হবে।</p>
        `
    },
    {
        title: "১৯. Translation Practice (অনুশীলন)",
        content: `
            <h2>নিজেরা চেষ্টা করুন (Answers নিচে)</h2>
            <p>নিচের বাক্যগুলো ইংরেজিতে অনুবাদ করুন:</p>
            <ol>
                <li>সে গতকাল এসেছিল।</li>
                <li>আমি এখন টিভি দেখছি।</li>
                <li>সূর্য পশ্চিম দিকে অস্ত যায়।</li>
                <li>তুমি কি স্কুলে যাবে?</li>
                <li>সে দুই ঘণ্টা ধরে পড়ছে।</li>
            </ol>

            <div class="example-box">
                <h3>উত্তরমালা:</h3>
                <ol>
                    <li>He came yesterday.</li>
                    <li>I am watching TV now.</li>
                    <li>The sun sets in the west.</li>
                    <li>Will you go to school?</li>
                    <li>He has been reading for 2 hours.</li>
                </ol>
            </div>
        `
    },
    {
        title: "২০. লেখক পরিচিতি ও সমাপ্তি",
        content: `
            <h2>ধন্যবাদান্তে</h2>
            <div style="text-align:center;">
                

[Image of author]

                <h3>মঞ্জুরুল হক</h3>
                <p>প্রভাষক, অর্থনীতি</p>
                <hr>
                <p>📞 মোবাইল: ০১৭১৫২৪৭৫৮৮</p>
                <p>💬 WhatsApp: 01715247588</p>
                <p>📧 মেইল: monjurul.jusc@gmail.com</p>
                <p>🌐 <a href="https://www.facebook.com/himel.hemu" target="_blank">ফেসবুক প্রোফাইল</a></p>
            </div>
            
            <p style="text-align:center; margin-top:30px;">
                এই Tense এর বইটি ভালো লাগলে বন্ধুদের সাথে শেয়ার করুন।
            </p>
        `
    },
{
 title: '✨ সম্পূরক: সব বোর্ডের প্রস্তুতি গাইড',
 content: `<h2>ঢাকা, রাজশাহী, কুমিল্লা, যশোর, চট্টগ্রাম, সিলেট, বরিশাল, দিনাজপুর, ময়মনসিংহ, মাদ্রাসা ও কারিগরি বোর্ড</h2>
  <div class="rule-box"><p>সব বোর্ডের প্রশ্নের ধরন একই সিলেবাসভিত্তিক। প্রস্তুতির কৌশল:</p>
  <p>১) বিগত ৫ বছরের সব বোর্ডের প্রশ্ন সমাধান করুন — অনেক প্রশ্ন ঘুরেফিরে আসে।<br>
  ২) CQ-তে উত্তরের কাঠামো: ভূমিকা, মূল আলোচনা, উপসংহার।<br>
  ৩) MCQ-তে প্রতিদিন ৫০টি করে অনুশীলন ও ভুলের খাতা রাখুন।<br>
  ৪) পরীক্ষার হলে প্রথমে সহজ প্রশ্ন, সময় ভাগ করে লিখুন, শেষে ১০ মিনিট রিভিশন।</p></div>
  <p>সিলেট ও যশোর বোর্ডসহ সব বোর্ডের বাংলা ১ম পত্র, ইংরেজি ১ম পত্র ও ICT প্রশ্নের প্রস্তুতি এই গাইড অনুসরণ করলেই সম্পূর্ণ হবে — প্রশ্নের প্যাটার্ন সব বোর্ডে একই।</p>`
},
{
 title: '✨ সম্পূরক: পরীক্ষার আগের রাতের চেকলিস্ট',
 content: `<h2>✏️ অনুশীলনী (উত্তরসহ)</h2><p>আগে নিজে চেষ্টা করুন, তারপর উত্তর মিলিয়ে নিন।</p><ol><li>পরীক্ষার হলে প্রথমে কোন প্রশ্ন ধরবেন?<br><strong>উত্তর:</strong> যেটা সবচেয়ে ভালো পারেন সেটা — আত্মবিশ্বাস বাড়বে।</li><li>CQ উত্তরে কয়টি অংশ থাকা উচিত?<br><strong>উত্তর:</strong> ভূমিকা, মূল আলোচনা ও উপসংহার — তিন অংশ।</li><li>রিভিশনের জন্য কত সময় রাখবেন?<br><strong>উত্তর:</strong> শেষে অন্তত ১০ মিনিট।</li></ol>`
}
];
