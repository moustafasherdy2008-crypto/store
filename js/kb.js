/* متجر تطبيقاتي — معرفة مساعد المتجر
   ------------------------------------------------------------------
   الملف ده فيه اللي مش موجود في بيانات التطبيقات نفسها: أسماء بديلة
   (عربي وإنجليزي) عشان البحث يفهم، ووصف إنجليزي قصير لكل تطبيق،
   وكلمات اللغة اللي المساعد بيستخدمها.

   بيانات التطبيقات نفسها (الاسم، الوصف، اللينكات، الحجم، الإصدار)
   مش متكررة هنا — المساعد بيقراها من window.STORE_APPS اللي js/app.js
   بيحطها. يعني لو ضفت تطبيق في APPS، المساعد هيعرفه أوتوماتيك.
   ------------------------------------------------------------------ */
window.STORE_KB = {
  maker: { ar: "مصطفى شردي", en: "Mostafa Sherdy" },

  /* اسم القسم بالإنجليزي */
  cats: {
    "تعليم": "Education",
    "دين": "Religion",
    "ألعاب": "Games",
    "أعمال": "Business",
    "صحة": "Health"
  },

  /* كلمات القسم اللي الزائر ممكن يكتبها */
  catWords: {
    "تعليم": ["تعليم", "اطفال", "أطفال", "مذاكره", "دراسه", "education", "kids", "learning", "school"],
    "دين": ["دين", "اسلامي", "إسلامي", "صلاه", "صلاة", "اذكار", "أذكار", "قران", "religion", "islamic", "prayer", "adhkar"],
    "ألعاب": ["العاب", "ألعاب", "لعبه", "لعبة", "تسليه", "games", "game", "gaming"],
    "أعمال": ["اعمال", "أعمال", "شغل", "بيزنس", "محل", "business", "work", "shop"],
    "صحة": ["صحه", "صحة", "جيم", "رياضه", "رياضة", "تمارين", "health", "fitness", "gym", "workout"]
  },

  apps: {
    bubbles: {
      ar: ["فقاعات", "فقاقيع", "فقاعه", "لعبه الفقاعات", "لعبة الفقاعات"],
      en: ["bubbles", "bubble", "bubble shooter", "bubble game", "bubble pop"],
      tag: { en: "Bubble shooter with 24 levels and stars" },
      summary: {
        en: "An Arabic bubble shooter: drag to aim and pop 3 or more bubbles of the same colour, with bigger clusters scoring more. 24 levels of rising difficulty, each with its own shot count and score target, up to 3 stars per level, and the next level unlocks when you finish the one before. Stars and progress are saved on your device, and it works offline."
      }
    },
    millionaire: {
      ar: ["من سيربح المليون", "المليون", "سيربح", "الكوبون", "من سيربح الكوبون", "مسابقه", "مسابقة", "اسئله", "أسئلة"],
      en: ["millionaire", "quiz", "trivia", "who wants to be a millionaire", "coupon", "questions"],
      tag: { en: "Quiz game that earns coupons you spend on colour themes" },
      summary: {
        en: "A TV-quiz-style questions game: 126 questions across seven categories (general knowledge, history, geography, science, sport, arts and entertainment, medicine and nursing), fifteen questions a round, 45 seconds each, with safety points at question 5 and 10. Four lifelines (50:50, phone a friend, ask the audience, switch the question). Every correct answer pays 5 coupons, the end-of-round bonus grows with how far you got, and a full round comes to 500 coupons. Coupons buy colour themes from a shop of seven styles, and your balance and the styles you own are saved on your device. It works offline after the first load."
      }
    },
    gymverse: {
      ar: ["جيم فيرس", "جيمفيرس", "جيم", "الجيم", "تمرين", "تمارين", "نادي", "gymverse"],
      en: ["gymverse", "gym", "workout", "fitness", "exercise", "training"],
      tag: { en: "Workout plan, 51 exercises with anatomical animation, body tracking" },
      summary: {
        en: "A gym app in Arabic: a complete workout plan, a library of 51 exercises shown as anatomical animation, where the body highlights the muscles each exercise works, a «My Body» section where you log weight and measurements and it works out body-fat percentage and calories, and a «My Progress» section that tracks what you did. Everything is saved on your device and it works offline."
      }
    },
    drphone: {
      ar: ["دكتور فون", "د. فون", "دكتورفون", "صيانه", "صيانة", "استلام اجهزه", "استلام أجهزة", "محل موبايل"],
      en: ["dr phone", "drphone", "doctor phone", "repair", "repairs", "phone repair", "intake"],
      tag: { en: "Phone-repair intake notebook with QR codes" },
      summary: {
        en: "An app for a phone-repair shop: record the customer, the device and the fault, and it gives you a code and a QR for each device. Look the device up by its code at any time and mark it as handed over. Works offline and keeps everything on the device itself."
      }
    },
    asas: {
      ar: ["اساس", "أساس", "تأسيس", "تاسيس", "حروف", "اطفال", "أطفال"],
      en: ["asas", "foundation", "basics", "letters", "kids", "children"],
      tag: { en: "Arabic, maths and English foundations for children" },
      summary: {
        en: "A foundations app for children: Arabic letters, numbers and arithmetic, and English letters. Lessons in order, a quiz after every lesson, and stars that add up as you finish. Good for review at home or in class, and it works offline."
      }
    },
    "metro-run": {
      ar: ["جري المترو", "المترو", "مترو", "جري", "عداء"],
      en: ["metro run", "metro", "runner", "subway", "endless runner"],
      tag: { en: "Endless runner: collect coins, dodge the trains" },
      summary: {
        en: "A fast endless runner in a metro station: swipe left and right to change lane, up to jump, down to slide. Collect coins and dodge the trains, with four power-ups (fly, magnet, shield, x2 coins). Coins unlock characters from the shop, and your best score is saved on your device."
      }
    },
    athkar: {
      ar: ["مسبحه", "مسبحة", "اذكار", "أذكار", "تسبيح", "ذكر"],
      en: ["athkar", "adhkar", "tasbih", "prayer beads", "counter"],
      tag: { en: "Tasbih counter and morning/evening adhkar" },
      summary: {
        en: "A digital tasbih with a counter for each dhikr, plus morning and evening adhkar, after-prayer adhkar and sleep adhkar from Hisn al-Muslim, with the source written under each one. The counter resets by itself each day, and the whole app works offline."
      }
    },
    salat: {
      ar: ["مواقيت الصلاه", "مواقيت الصلاة", "مواقيت", "الصلاه", "الصلاة", "قبله", "قبلة", "اذان", "أذان"],
      en: ["salat", "prayer times", "qibla", "adhan", "azan", "prayer"],
      tag: { en: "Prayer times and qibla, no internet needed" },
      summary: {
        en: "Prayer times worked out astronomically on the phone itself with no internet, a countdown to the next prayer, and a qibla compass with the distance to the Kaaba. Pick your city and calculation method (Egyptian Authority, Muslim World League, Umm al-Qura, Karachi, North America) and the Asr school, turn on an alert for each prayer, and export 30 days of times as a calendar file for iPhone and the browser."
      }
    },
    salawat: {
      ar: ["صلوات", "الصلاه على النبي", "الصلاة على النبي", "صلاه على النبي", "صلاة على النبي"],
      en: ["salawat", "durood", "blessings on the prophet"],
      tag: { en: "Reminder to send blessings on the Prophet" },
      summary: {
        en: "A counter for blessings on the Prophet ﷺ that keeps today's count and the total, a reminder after each prayer based on your city's times, an extra reminder every hour, two or three if you want, and it pauses by itself from midnight to 5am. It includes wordings for the salawat, and it all works offline."
      }
    }
  },

  /* كلمات المساعد: الأزرار السريعة والردود القصيرة */
  ui: {
    ar: {
      title: "مساعد المتجر",
      sub: "عربي وإنجليزي · اسألني عن أي حاجة",
      fab: "اسألني",
      placeholder: "اكتب سؤالك…",
      send: "إرسال",
      close: "إغلاق",
      intro: "أهلًا، أنا مساعد المتجر. اسألني عن أي تطبيق — إيه اللي بيعمله، فيه APK ولا لأ، أو ازاي تفتحه — وأي سؤال تاني كمان، عربي أو إنجليزي.",
      chips: [
        "إيه التطبيقات اللي عندك؟",
        "عايز لعبة ألعبها",
        "إزاي أفتح تطبيق على الآيفون؟",
        "Which app is for the gym?"
      ],
      you: "أنت",
      thinking: "بيفكر…",
      typing: "بيكتب…",
      retry: "جرّب تاني",
      note: "أسئلة التطبيقات بتترد على طول من غير إنترنت. الأسئلة العامة بترد من مساعد مجاني: سؤال كل ٤٥ ثانية.",
      dl: "تحميل للأندرويد",
      open: "فتح",
      openApp: "فتح التطبيق",
      errNet: "مش قادر أوصل للمساعد دلوقتي (يمكن مفيش نت). لكن أقدر أجاوبك عن تطبيقات المتجر من غير إنترنت — اسألني عن أي تطبيق.",
      errLimit: "المساعد المجاني بيسمح بسؤال كل ٤٥ ثانية، فخلّصت الحصة دلوقتي. استنى حوالي {s} ثانية وجرّب تاني. وفي الوقت ده أقدر أجاوبك عن تطبيقات المتجر على طول.",
      errGeneric: "حصلت مشكلة في المساعد. جرّب تاني كمان شوية، أو اسألني عن تطبيقات المتجر — دي بجاوبها من غير إنترنت.",
      meta: "القسم: {cat} · {size}",
      apkYes: "فيه ملف APK لأندرويد، ونسخة ويب تفتح على الآيفون والأندرويد.",
      apkNo: "مفيش ملف APK ليه لسه — بيفتح في المتصفح على الآيفون والأندرويد، وتقدر تضيفه للشاشة الرئيسية.",
      androidOnlyHidden: "التطبيق ده معروض في المتجر على الآيفون بس دلوقتي.",
      count: "المتجر فيه {n} تطبيقات: {n} على الآيفون، و{android} على أندرويد.",
      listHead: "المتجر فيه {n} تطبيقات:",
      catHead: "تطبيقات {cat} ({n}):",
      install: "على الآيفون كل التطبيقات بتفتح في المتصفح: دوس «فتح» في كارت التطبيق، وبعدين من زر المشاركة اختار «إضافة إلى الشاشة الرئيسية» وهتلاقيه زي أي تطبيق. ملفات APK لأندرويد بس — زرار «تحميل للأندرويد» بيظهر في التطبيقات اللي ليها ملف.",
      catsHead: "المتجر فيه {n} أقسام:",
      apkHead: "التطبيقات اللي ليها ملف APK ({n}):",
      about: "المتجر ده بتاع مصطفى شردي: تطبيقات عربية بتشتغل من غير إنترنت، من غير حسابات ولا إعلانات.",
      hello: "أهلًا، اسألني عن أي تطبيق في المتجر، أو أي حاجة تانية.",
      fallback: "أقدر أجاوبك عن تطبيقات المتجر (إيه اللي بيعمله، APK، اللينكات، إزاي تفتحه). اسألني عن أي تطبيق منهم."
    },
    en: {
      title: "Store assistant",
      sub: "Arabic and English · ask anything",
      fab: "Ask me",
      placeholder: "Type your question…",
      send: "Send",
      close: "Close",
      intro: "Hi, I'm the store assistant. Ask me about any app — what it does, whether it has an APK, how to open it — and any other question too, in Arabic or English.",
      chips: [
        "What apps are there?",
        "Which app should I play?",
        "How do I open an app on iPhone?",
        "إيه تطبيق التمرين؟"
      ],
      you: "You",
      thinking: "Thinking…",
      typing: "Typing…",
      retry: "Try again",
      note: "App questions answer instantly, offline. General questions come from a free assistant: one every 45 seconds.",
      dl: "Download for Android",
      open: "Open",
      openApp: "Open app",
      errNet: "I can't reach the assistant right now (maybe you're offline). I can still answer questions about the store's apps from the local file — ask me about any app.",
      errLimit: "The free assistant allows one question every 45 seconds, so the quota is used up for now. Wait about {s} seconds and try again. Meanwhile I can answer questions about the store's apps straight away.",
      errGeneric: "Something went wrong with the assistant. Try again in a bit, or ask me about the store's apps — those I answer offline.",
      meta: "Category: {cat} · {size}",
      apkYes: "It has an Android APK, plus a web version that opens on iPhone and Android.",
      apkNo: "No APK for this one yet — it opens in the browser on iPhone and Android, and you can add it to your home screen.",
      androidOnlyHidden: "This app is currently listed for iPhone only in the store.",
      count: "The store has {n} apps: {n} on iPhone and {android} on Android.",
      listHead: "The store has {n} apps:",
      catHead: "{cat} apps ({n}):",
      install: "On iPhone every app opens in the browser: tap «Open» on the app's card, then from the share button choose «Add to Home Screen» and it sits there like any app. APK files are for Android only — the «Download for Android» button shows on the apps that have one.",
      catsHead: "The store has {n} categories:",
      apkHead: "{n} apps have an APK:",
      about: "The store is Mustafa Sherdy's: Arabic apps that work without internet, with no accounts and no ads.",
      hello: "Hi, ask me about any app in the store, or anything else.",
      fallback: "I can answer questions about the store's apps (what each one does, APK, links, how to open it). Ask me about any of them."
    }
  },

  /* كلمات القصد — بتتطابق مع السؤال بعد التنظيف */
  intent: {
    hello: ["اهلا", "مرحبا", "هاي", "هلا", "سلام", "صباح الخير", "مساء الخير", "السلام عليكم", "hello", "hi", "hey", "good morning", "good evening", "salam"],
    count: ["كام تطبيق", "كم تطبيق", "عدد التطبيقات", "how many apps", "how many applications", "number of apps"],
    listAll: ["كل التطبيقات", "التطبيقات", "ايه التطبيقات", "عندك ايه", "عندك ايش", "قائمة التطبيقات", "list apps", "all apps", "what apps", "which apps", "show me the apps", "apps you have"],
    install: ["ايفون", "اي فون", "iphone", "ios", "اندرويد", "android", "apk", "تثبيت", "install", "تحميل", "download", "الشاشة الرئيسية", "home screen", "add to home"],
    about: ["مين عمل", "مين صاحب", "مين المطور", "مين طور", "صاحب المتجر", "المطور", "who made", "who built", "who owns", "developer", "owner", "who is behind"],
    recommend: ["رشحلي", "اقترح", "تنصحني", "ايه احسن", "احسن تطبيق", "recommend", "suggest", "best app", "what should i"],
    cats: ["اقسام", "الاقسام", "اقسام المتجر", "تصنيفات", "التصنيفات", "categories", "sections", "what categories"]
  }
};
