/* متجر تطبيقاتي — بيانات التطبيقات + العرض
   ------------------------------------------------------------------
   لإضافة تطبيق جديد: ضيف عنصر واحد في APPS تحت. مفيش أي مكان تاني
   محتاج تعديل: الأقسام (chips) والعدادات والبحث كله بيتحسب من هنا.
   لو التطبيق لسه من غير APK: خلي apk و bytes و version بـ null،
   والكارت هيعرض «فتح» بس والحجم هيبقى «ويب».
   لو التطبيق مش عايزينه يظهر لزوار أندرويد: android: false.
   كل أزرار التحميل بتبقى «تحميل للأندرويد» وبتفتح في تاب جديد. لو احتجت
   نص تاني: apkLabel، ولو عايز تنزيل مباشر من غير تاب: apkNewTab: false.
   (الافتراضي إنه بيظهر للكل، والعدّادات والأقسام والبانر كلهم
   بيتحسبوا من القائمة الظاهرة بس.)
   ------------------------------------------------------------------ */
(function () {
  "use strict";

  var APPS = [
    {
      id: "bubbles",
      name: "فقاعات",
      short: "لعبة فقاعات بـ٢٤ مستوى ونجوم",
      tagline: "لعبة فقاعات عربية: صوّب وفرقع ٣ فقاعات من نفس اللون، ٢٤ مستوى.",
      desc: "لعبة فقاعات بالعربي: اسحب عشان تصوّب الطلقة وفرقع ٣ فقاعات أو أكتر من نفس اللون، وكل ما الفرقة تكبر النقاط تزيد. ٢٤ مستوى بصعوبة متدرجة، وكل مستوى ليه عدد طلقات وهدف نقاط، وتجمع نجوم لحد ٣ في المستوى، والمستوى اللي بعده بيفتح لما تخلّص اللي قبله. النجوم وتقدمك محفوظين على جهازك، وبيشتغل من غير إنترنت.",
      cat: "ألعاب",
      icon192: "assets/icons/bubbles-192.png",
      icon512: "assets/icons/bubbles-512.png",
      web: "https://moustafasherdy2008-crypto.github.io/bubbles/",
      apk: null,
      bytes: null,
      version: null,
      featured: true,
      flag: "جديد",
      gradient: "linear-gradient(135deg,#0b1030 0%,#3b2a7a 55%,#6a3ea0 100%)"
    },
    {
      id: "millionaire",
      name: "من سيربح الكوبون",
      short: "لعبة أسئلة تكسب بيها كوبونات وتشتري بيها أنماط",
      tagline: "خمسة عشر سؤالًا، خمسة كوبونات لكل إجابة صح، ومتجر أنماط تشتريها بكوبوناتك.",
      desc: "لعبة أسئلة على طريقة المسابقات: ١٢٦ سؤال في سبع تصنيفات (معلومات عامة، تاريخ، جغرافيا، علوم، رياضة، فن وترفيه، طب وتمريض)، ١٥ سؤال في الجولة و٤٥ ثانية لكل سؤال، ونقطتا أمان عند السؤال ٥ و١٠. معاك أربع وسائل مساعدة: حذف إجابتين، اتصال بصديق، الجمهور، وتغيير السؤال. كل إجابة صح بتاخد عليها ٥ كوبونات، وفي آخر الجولة مكافأة على حسب اللي وصلته، والجولة الكاملة بتوصل ٥٠٠ كوبون. الكوبونات بتشتري بيها أنماط ألوان من المتجر (٧ أنماط)، ورصيدك والأنماط اللي اشتريتها محفوظين على جهازك. بيشتغل من غير إنترنت بعد أول تحميل.",
      cat: "ألعاب",
      icon192: "assets/icons/millionaire-192.png",
      icon512: "assets/icons/millionaire-512.png",
      web: "https://moustafasherdy2008-crypto.github.io/millionaire/",
      apk: "https://github.com/moustafasherdy2008-crypto/millionaire/releases/latest/download/Millionaire-Coupon-1.0.apk",
      bytes: 3028948,
      version: "1.0",
      featured: true,
      flag: "جديد",
      gradient: "linear-gradient(135deg,#05081a 0%,#122a63 55%,#1d3f96 100%)"
    },
    {
      id: "gymverse",
      name: "GYMVERSE",
      short: "خطة تمرين ومكتبة تمارين وقياسات جسمك",
      tagline: "خطة تمرين عربية كاملة، ٥١ تمرين بأنيميشن تشريحي، ومتابعة للتمرين والوزن.",
      desc: "تطبيق الجيم بتاعك: خطة تمرين كاملة بالعربي، ومكتبة فيها ٥١ تمرين بأنيميشن تشريحي: جسم بيوضّح العضلات اللي بتشتغل في كل تمرين، وقسم «جسمي» تسجّل فيه الوزن والقياسات ويحسب لك نسبة الدهون والسعرات، وقسم «تقدّمي» تتابع فيه اللي عملته. كله محفوظ على جهازك وبيشتغل من غير إنترنت.",
      cat: "صحة",
      icon192: "assets/icons/gymverse-192.png",
      icon512: "assets/icons/gymverse-512.png",
      web: "https://moustafasherdy2008-crypto.github.io/gymverse/",
      apk: "https://github.com/moustafasherdy2008-crypto/gymverse/releases/latest/download/GYMVERSE-1.0.apk",
      bytes: 300870,
      version: "1.0",
      featured: true,
      flag: "جديد",
      gradient: "linear-gradient(135deg,#0a0c08 0%,#2b3a12 100%)"
    },
    {
      id: "drphone",
      name: "Dr Phone",
      short: "دفتر استلام أجهزة الصيانة بكود QR",
      tagline: "دفتر استلام أجهزة الصيانة بكود و QR لكل جهاز.",
      desc: "تطبيق لمحل صيانة الموبايل: تسجّل اسم العميل والجهاز والعيب، والتطبيق يديك كود لكل جهاز مع QR، وترجع تلاقي بيانات الجهاز بالكود في أي وقت، وتعلّم الجهاز إنه اتسلّم. بيشتغل من غير إنترنت وبيحفظ كل حاجة على الجهاز نفسه.",
      cat: "أعمال",
      icon192: "assets/icons/drphone-192.png",
      icon512: "assets/icons/drphone-512.png",
      web: "https://moustafasherdy2008-crypto.github.io/drphone/",
      apk: "https://github.com/moustafasherdy2008-crypto/drphone/releases/download/v1.0/DrPhone-1.0.apk",
      bytes: 772588,
      version: "1.0",
      android: false,
      featured: true,
      flag: "جديد",
      gradient: "linear-gradient(135deg,#0a101e 0%,#1d3260 100%)"
    },
    {
      id: "asas",
      name: "أساس",
      short: "تأسيس عربي وحساب وإنجليزي للأطفال",
      tagline: "تأسيس عربي وحساب وإنجليزي للأطفال بدروس واختبارات.",
      desc: "تطبيق تأسيس للأطفال: حروف العربي، الأعداد والحساب، وحروف الإنجليزي. دروس مرتبة خطوة بخطوة، اختبار بعد كل درس، ونجوم بتتجمع كل ما تخلّص. مناسب للمراجعة في البيت أو في الفصل، وبيشتغل من غير إنترنت.",
      cat: "تعليم",
      icon192: "assets/icons/asas-192.png",
      icon512: "assets/icons/asas-512.png",
      web: "https://moustafasherdy2008-crypto.github.io/asas/",
      apk: "https://github.com/moustafasherdy2008-crypto/asas/releases/download/v1.0/asas-1.0.apk",
      bytes: 1539530,
      version: "1.0",
      android: false,
      featured: true,
      flag: "مميز",
      gradient: "linear-gradient(135deg,#4a2a17 0%,#8a5320 55%,#c07a2c 100%)"
    },
    {
      id: "metro-run",
      name: "جري المترو",
      short: "لعبة جري: اجمع العملات وابعد عن القطرات",
      tagline: "لعبة جري في المترو: اجمع العملات وابعد عن القطرات.",
      desc: "لعبة جري سريعة في محطة المترو: اسحب يمين وشمال لتغيير الحارة، لفوق عشان تنط، ولتحت عشان تنزلق. اجمع العملات وابعد عن القطرات، واستخدم ٤ قوى: طيران، مغناطيس، درع، وعملات ×٢. العملات بتفتح شخصيات من المتجر، وأفضل نتيجة محفوظة على جهازك.",
      cat: "ألعاب",
      icon192: "assets/icons/metro-run-192.png",
      icon512: "assets/icons/metro-run-512.png",
      web: "https://moustafasherdy2008-crypto.github.io/metro-run/",
      apk: "https://github.com/moustafasherdy2008-crypto/metro-run/releases/download/v1.0/metro-run-1.0.apk",
      bytes: 1464695,
      version: "1.0",
      featured: true,
      flag: "مميز",
      gradient: "linear-gradient(135deg,#0b1026 0%,#232f63 100%)"
    },
    {
      id: "athkar",
      name: "مسبحة وأذكار",
      short: "مسبحة بعدّاد وأذكار الصباح والمساء",
      tagline: "مسبحة بعدّاد وأذكار الصبح والمساء وبعد الصلاة.",
      desc: "مسبحة رقمية بعدّاد لكل ذكر، ومعاها أذكار الصباح والمساء وأذكار بعد الصلاة وأذكار النوم من حصن المسلم، والمصدر مكتوب تحت كل ذكر. العدّاد بيرجع من الأول لوحده كل يوم، والتطبيق كله بيشتغل من غير إنترنت.",
      cat: "دين",
      icon192: "assets/icons/athkar-192.png",
      icon512: "assets/icons/athkar-512.png",
      web: "https://moustafasherdy2008-crypto.github.io/athkar/",
      apk: "https://github.com/moustafasherdy2008-crypto/athkar/releases/download/v1.2/athkar-1.2.apk",
      bytes: 948026,
      version: "1.2",
      featured: false,
      flag: "",
      gradient: "linear-gradient(135deg,#0a1a2f 0%,#12395c 100%)"
    },
    {
      id: "salat",
      name: "مواقيت الصلاة",
      short: "مواقيت الصلاة والقبلة بدون إنترنت",
      tagline: "مواقيت الصلاة والقبلة والتاريخ الهجري بدون إنترنت.",
      desc: "مواقيت الصلاة محسوبة فلكيًا على الموبايل نفسه بدون إنترنت، مع عدّاد للصلاة الجاية وقبلة ببوصلة ومسافة للكعبة. تختار مدينتك وطريقة الحساب (الهيئة المصرية، رابطة العالم الإسلامي، أم القرى، كراتشي، أمريكا الشمالية) ومذهب العصر، وتشغّل تنبيه لكل صلاة، وتصدّر مواقيت ٣٠ يوم كملف تقويم للآيفون والمتصفح.",
      cat: "دين",
      icon192: "assets/icons/salat-192.png",
      icon512: "assets/icons/salat-512.png",
      web: "https://moustafasherdy2008-crypto.github.io/salat/",
      apk: "https://github.com/moustafasherdy2008-crypto/salat/releases/download/v1.0/salat-1.0.apk",
      bytes: 255677,
      version: "1.0",
      featured: false,
      flag: "",
      gradient: "linear-gradient(135deg,#06201c 0%,#0f3f34 100%)"
    },
    {
      id: "salawat",
      name: "صلوات",
      short: "تذكير بالصلاة على النبي ﷺ",
      tagline: "تذكير بالصلاة على النبي ﷺ مع مواقيت الصلاة.",
      desc: "عدّاد للصلاة على النبي ﷺ بيحفظ عدّاد اليوم والإجمالي، وتذكير بعد كل صلاة على حسب مواقيت مدينتك، وتذكير إضافي كل ساعة أو ساعتين أو ٣ ساعات لو حبيت، وبيوقف لوحده من ١٢ بالليل لـ ٥ الصبح. فيه صيغ للصلاة على النبي ﷺ، وكله بيشتغل من غير إنترنت.",
      cat: "دين",
      icon192: "assets/icons/salawat-192.png",
      icon512: "assets/icons/salawat-512.png",
      web: "https://moustafasherdy2008-crypto.github.io/salawat/",
      apk: "https://github.com/moustafasherdy2008-crypto/salawat/releases/download/v1.0/salawat-1.0.apk",
      bytes: 182001,
      version: "1.0",
      featured: false,
      flag: "",
      gradient: "linear-gradient(135deg,#0b4a39 0%,#0f7355 100%)"
    }
  ];

  /* نفس البيانات دي بيقراها مساعد المتجر (js/assistant.js) عشان يجاوب
     عن التطبيقات من غير ما نحتفظ بنسخة تانية منها في مكان تاني. */
  window.STORE_APPS = APPS;

  /* ترتيب الأقسام في الشريط. أي قسم جديد مش مذكور هنا هيظهر في الآخر
     تلقائيًا، فمش لازم تعدّل حاجة لما تضيف تطبيق بقسم جديد. */
  var CAT_ORDER = ["تعليم", "دين", "ألعاب", "أعمال", "صحة"];
  var ALL = "الكل";
  var DEFAULT_GRADIENT = "linear-gradient(135deg,#111a2b 0%,#2b3a63 100%)";

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("grid");
  var chips = $("chips");
  var featured = $("featured");
  var dots = $("dots");
  var featuredWrap = $("featuredWrap");
  var dlLabelEl = $("sheetDlLabel");
  var input = $("q");
  var clearBtn = $("clearQ");
  var empty = $("empty");
  var secTitle = $("secTitle");
  var resultCount = $("resultCount");
  var countPill = $("countPill");

  var state = { q: "", cat: ALL };

  /* هل الزائر على أندرويد؟ بنشوف userAgent وبعدين userAgentData.
     لو الاتنين مش واضحين، بنعتبره مش أندرويد ونعرض كل حاجة. */
  var IS_ANDROID = (function () {
    try {
      var ua = navigator.userAgent || "";
      if (/android/i.test(ua)) return true;
      var data = navigator.userAgentData;
      if (data && typeof data.platform === "string" && data.platform) {
        return /android/i.test(data.platform);
      }
      return false;
    } catch (e) {
      return false;
    }
  })();

  /* القائمة اللي الزائر الحالي بيشوفها فعلًا */
  var VISIBLE = APPS.filter(function (app) {
    return !(IS_ANDROID && app.android === false);
  });

  /* ---------- helpers ---------- */
  function hasApk(app) {
    return !!app.apk;
  }

  /* كل أزرار التحميل بتقول «تحميل للأندرويد» وبتفتح في تاب جديد.
     لو تطبيق احتاج نص تاني: apkLabel، أو تنزيل مباشر: apkNewTab: false. */
  function dlLabel(app) {
    return app.apkLabel || "تحميل للأندرويد";
  }

  function dlTarget(app) {
    return app.apkNewTab === false ? " download" : ' target="_blank" rel="noopener"';
  }

  function sizeLabel(app) {
    if (!hasApk(app)) return "ويب";
    var bytes = app.bytes;
    if (!bytes) return "APK";
    if (bytes >= 1048576) {
      var mb = bytes / 1048576;
      return (mb >= 10 ? Math.round(mb) : mb.toFixed(1).replace(".0", "")) + " ميجا";
    }
    return Math.round(bytes / 1024) + " كيلو";
  }

  function appsWord(n) {
    if (n === 1) return "تطبيق واحد";
    if (n === 2) return "تطبيقين";
    if (n >= 3 && n <= 10) return n + " تطبيقات";
    return n + " تطبيق";
  }

  function normalize(text) {
    return (text || "")
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/\s+/g, " ")
      .trim();
  }

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function esc(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var ICON_DL = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v9.5"/><path d="m8 10 4 4 4-4"/><path d="M5 20h14"/></svg>';
  var ICON_OPEN = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/></svg>';
  var ICON_WEIGHT = '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M4.5 20.5h15"/></svg>';
  var ICON_WEB = '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.2 2.3 3.4 5.3 3.4 8.5S14.2 18.2 12 20.5c-2.2-2.3-3.4-5.3-3.4-8.5S9.8 5.8 12 3.5z"/></svg>';

  /* ---------- categories ---------- */
  function categories() {
    var found = [];
    VISIBLE.forEach(function (app) {
      if (found.indexOf(app.cat) === -1) found.push(app.cat);
    });
    found.sort(function (a, b) {
      var ia = CAT_ORDER.indexOf(a);
      var ib = CAT_ORDER.indexOf(b);
      if (ia === -1) ia = CAT_ORDER.length;
      if (ib === -1) ib = CAT_ORDER.length;
      if (ia !== ib) return ia - ib;
      return found.indexOf(a) - found.indexOf(b);
    });
    return found;
  }

  function countIn(cat) {
    if (cat === ALL) return VISIBLE.length;
    return VISIBLE.filter(function (a) { return a.cat === cat; }).length;
  }

  /* ---------- chips ---------- */
  function renderChips() {
    var list = [ALL].concat(categories());
    if (list.indexOf(state.cat) === -1) state.cat = ALL;
    chips.innerHTML = "";
    list.forEach(function (cat) {
      var b = el("button", "chip");
      b.type = "button";
      b.setAttribute("aria-pressed", String(state.cat === cat));
      b.innerHTML = esc(cat) + '<span class="chip-count">' + countIn(cat) + "</span>";
      b.addEventListener("click", function () {
        state.cat = cat;
        renderChips();
        renderGrid();
      });
      chips.appendChild(b);
    });
  }

  /* ---------- featured ---------- */
  function renderFeatured() {
    var list = VISIBLE.filter(function (a) { return a.featured; });
    featured.innerHTML = "";
    dots.innerHTML = "";

    if (!list.length) {
      featuredWrap.hidden = true;
      return;
    }
    featuredWrap.hidden = false;

    list.forEach(function (app, i) {
      var banner = el("article", "banner");
      banner.style.background = app.gradient || DEFAULT_GRADIENT;
      var actions = hasApk(app)
        ? '<a class="btn-pill btn-pill-solid" href="' + esc(app.apk) + '"' + dlTarget(app) + ">" + ICON_DL + dlLabel(app) + "</a>" +
          '<a class="btn-pill btn-pill-ghost" href="' + esc(app.web) + '" target="_blank" rel="noopener">فتح</a>'
        : '<a class="btn-pill btn-pill-solid" href="' + esc(app.web) + '" target="_blank" rel="noopener">' + ICON_OPEN + "فتح</a>";

      banner.innerHTML =
        "<div>" +
          (app.flag ? '<span class="banner-flag">' + esc(app.flag) + "</span>" : "") +
          '<div class="banner-top">' +
            '<img class="banner-icon" src="' + esc(app.icon512) + '" alt="" width="66" height="66">' +
            '<div class="banner-copy">' +
              '<h2 class="banner-title">' + esc(app.name) + "</h2>" +
              '<p class="banner-desc">' + esc(app.tagline) + "</p>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="banner-actions">' + actions + "</div>";

      banner.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        openSheet(app.id);
      });
      featured.appendChild(banner);

      if (list.length > 1) {
        dots.appendChild(el("span", "dot" + (i === 0 ? " is-active" : "")));
      }
    });
    updateDots();
  }

  function updateDots() {
    var list = dots.children;
    var banners = featured.children;
    if (!list.length || !banners.length) return;
    /* البانر الأقرب لنص الشاشة، عشان يشتغل صح مع اتجاه من اليمين للشمال */
    var box = featured.getBoundingClientRect();
    var middle = box.left + box.width / 2;
    var best = 0;
    var bestGap = Infinity;
    for (var i = 0; i < banners.length; i++) {
      var r = banners[i].getBoundingClientRect();
      var gap = Math.abs(r.left + r.width / 2 - middle);
      if (gap < bestGap) { bestGap = gap; best = i; }
    }
    for (var j = 0; j < list.length; j++) {
      list[j].className = "dot" + (j === best ? " is-active" : "");
    }
  }

  /* ---------- grid ---------- */
  function matches(app) {
    if (state.cat !== ALL && app.cat !== state.cat) return false;
    if (!state.q) return true;
    var hay = normalize(app.name + " " + app.short + " " + app.tagline + " " + app.desc + " " + app.cat);
    return state.q.split(" ").every(function (word) { return hay.indexOf(word) !== -1; });
  }

  function metaHtml(app) {
    var parts = [];
    if (hasApk(app)) {
      parts.push(ICON_WEIGHT + "<span>" + sizeLabel(app) + "</span>");
      if (app.version) parts.push('<span class="dot-sep">·</span><span>v' + esc(app.version) + "</span>");
    } else {
      parts.push(ICON_WEB + "<span>ويب</span>");
      if (app.version) parts.push('<span class="dot-sep">·</span><span>v' + esc(app.version) + "</span>");
    }
    return '<div class="card-meta">' + parts.join("") + "</div>";
  }

  function actionsHtml(app) {
    if (!hasApk(app)) {
      return '<div class="card-actions"><a class="btn-sm btn-dl" href="' + esc(app.web) +
        '" target="_blank" rel="noopener">فتح</a></div>';
    }
    return '<div class="card-actions">' +
      '<a class="btn-sm btn-dl is-wide" href="' + esc(app.apk) + '"' + dlTarget(app) + ">" + dlLabel(app) + "</a>" +
      '<a class="btn-sm btn-open" href="' + esc(app.web) + '" target="_blank" rel="noopener">فتح</a>' +
      "</div>";
  }

  function renderGrid() {
    var list = VISIBLE.filter(matches);
    grid.innerHTML = "";

    list.forEach(function (app) {
      var card = el("article", "card");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", app.name + " — " + app.short);
      card.innerHTML =
        '<img class="card-icon" src="' + esc(app.icon192) + '" alt="" width="58" height="58" loading="eager">' +
        '<h3 class="card-name">' + esc(app.name) + "</h3>" +
        '<p class="card-desc">' + esc(app.short) + "</p>" +
        metaHtml(app) +
        actionsHtml(app);
      card.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        openSheet(app.id);
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openSheet(app.id);
        }
      });
      grid.appendChild(card);
    });

    var searching = state.q !== "" || state.cat !== ALL;
    empty.hidden = list.length !== 0;
    grid.hidden = list.length === 0;
    if (featured.children.length) featuredWrap.hidden = searching;

    if (state.q) {
      secTitle.textContent = "نتايج البحث";
    } else {
      secTitle.textContent = state.cat === ALL ? "كل التطبيقات" : state.cat;
    }

    if (!list.length) {
      resultCount.textContent = "مفيش نتايج";
    } else if (searching) {
      resultCount.textContent = list.length + " من " + VISIBLE.length;
    } else {
      resultCount.textContent = appsWord(VISIBLE.length);
    }
    countPill.textContent = appsWord(VISIBLE.length);
  }

  /* ---------- sheet ---------- */
  var sheet = $("sheet");
  var backdrop = $("backdrop");
  var lastFocus = null;

  function openSheet(id) {
    var app = APPS.filter(function (a) { return a.id === id; })[0];
    if (!app) return;
    lastFocus = document.activeElement;
    var dl = $("sheetDl");
    var open = $("sheetOpen");

    $("sheetIcon").src = app.icon512;
    $("sheetIcon").alt = "";
    $("sheetName").textContent = app.name;
    $("sheetTag").textContent = app.tagline;
    $("sheetSize").textContent = sizeLabel(app);
    $("sheetVersion").textContent = app.version ? "v" + app.version : "—";
    $("sheetCat").textContent = app.cat;
    $("sheetDesc").textContent = app.desc;
    open.href = app.web;

    if (hasApk(app)) {
      dl.hidden = false;
      dl.href = app.apk;
      dlLabelEl.textContent = dlLabel(app);
      if (app.apkNewTab === false) {
        dl.removeAttribute("target");
        dl.removeAttribute("rel");
        dl.setAttribute("download", "");
      } else {
        dl.setAttribute("target", "_blank");
        dl.setAttribute("rel", "noopener");
        dl.removeAttribute("download");
      }
      open.className = "btn-lg btn-lg-ghost";
      $("sheetNote").textContent = "ملف APK بيتثبت على أندرويد بس. على الآيفون استخدم «فتح» وبعدين «إضافة إلى الشاشة الرئيسية» من زر المشاركة.";
    } else {
      dl.hidden = true;
      open.className = "btn-lg btn-lg-primary";
      $("sheetNote").textContent = "التطبيق ده بيشتغل في المتصفح على الآيفون والأندرويد. على الآيفون تقدر تضيفه للشاشة الرئيسية من زر المشاركة.";
    }

    sheet.classList.add("is-open");
    backdrop.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    sheet.focus({ preventScroll: true });
  }

  function closeSheet() {
    sheet.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  $("sheetClose").addEventListener("click", closeSheet);
  backdrop.addEventListener("click", closeSheet);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sheet.classList.contains("is-open")) closeSheet();
  });

  /* ---------- search ---------- */
  input.addEventListener("input", function () {
    state.q = normalize(input.value);
    clearBtn.hidden = input.value.length === 0;
    renderGrid();
  });

  clearBtn.addEventListener("click", function () {
    input.value = "";
    state.q = "";
    clearBtn.hidden = true;
    renderGrid();
    input.focus();
  });

  $("resetFilters").addEventListener("click", function () {
    input.value = "";
    state.q = "";
    state.cat = ALL;
    clearBtn.hidden = true;
    renderChips();
    renderGrid();
  });

  /* ---------- misc ---------- */
  featured.addEventListener("scroll", updateDots, { passive: true });
  featured.addEventListener("scrollend", updateDots);
  window.addEventListener("resize", updateDots);
  window.addEventListener("load", updateDots);

  window.addEventListener("scroll", function () {
    $("appbar").classList.toggle("is-stuck", window.scrollY > 4);
  }, { passive: true });

  renderChips();
  renderFeatured();
  renderGrid();
})();
