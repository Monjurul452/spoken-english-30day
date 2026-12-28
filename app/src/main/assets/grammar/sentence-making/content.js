const bookData = [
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
 title: '✨ সম্পূরক: বাক্য গঠনের মূল কাঠামো',
 content: `<h2>Subject + Verb + Object/Complement</h2>
  <div class="rule-box"><p><b>Assertive:</b> Sub + Verb + Obj — <em>She reads a book.</em><br>
  <b>Negative:</b> Sub + do/does/did not + V1 — <em>She does not read a book.</em><br>
  <b>Interrogative:</b> Do/Does/Did + Sub + V1? — <em>Does she read a book?</em><br>
  <b>Imperative:</b> V1 দিয়ে শুরু — <em>Read the book. / Do not waste time.</em><br>
  <b>Optative:</b> May + Sub + V1 — <em>May you live long.</em><br>
  <b>Exclamatory:</b> What/How + ...! — <em>What a beautiful flower it is!</em></p></div>
  <p><strong>Simple / Compound / Complex:</strong> একটি Finite Verb = Simple; and/but/or দিয়ে দুটি স্বাধীন বাক্য = Compound; because/although/when দিয়ে নির্ভরশীল বাক্যাংশ = Complex।</p>`
},
{
 title: '✨ সম্পূরক: Sentence অনুশীলনী',
 content: `<h2>✏️ অনুশীলনী (উত্তরসহ)</h2><p>আগে নিজে চেষ্টা করুন, তারপর উত্তর মিলিয়ে নিন।</p><ol><li>“He is honest” — Negative করুন।<br><strong>উত্তর:</strong> He is not dishonest. (অর্থ ঠিক রেখে) / He is not honest. (সাধারণ Negative)</li><li>“She can swim” — Interrogative করুন।<br><strong>উত্তর:</strong> Can she swim?</li><li>“What a nice day it is!” কোন ধরনের বাক্য?<br><strong>উত্তর:</strong> Exclamatory</li><li>“I came, I saw, I conquered” — কোন ধরনের?<br><strong>উত্তর:</strong> Compound</li></ol>`
}
];
