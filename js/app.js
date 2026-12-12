/* متجر تطبيقاتي — بيانات التطبيقات + العرض */
(function () {
  "use strict";

  /* حجم كل ملف APK بالبايت، مقروء من GitHub Releases API
     (api.github.com/repos/moustafasherdy2008-crypto/<repo>/releases) يوم 12 ديسمبر 2026. */
  var APPS = [
    {
      id: "drphone",
      name: "Dr Phone",
      tagline: "دفتر استلام أجهزة الصيانة بكود و QR لكل جهاز.",
      short: "دفتر استلام أجهزة الصيانة بكود QR",
      desc: "تطبيق لمحل صيانة الموبايل: تسجّل اسم العميل والجهاز والعيب، والتطبيق يديك كود لكل جهاز مع QR، وترجع تلاقي بيانات الجهاز بالكود في أي وقت، وتعلّم الجهاز إنه اتسلّم. بيشتغل من غير إنترنت وبيحفظ كل حاجة على الجهاز نفسه.",
      cat: "أعمال",
      icon192: "assets/icons/drphone-192.png",
      icon512: "assets/icons/drphone-512.png",
      web: "https://moustafasherdy2008-crypto.github.io/drphone/",
      apk: "https://github.com/moustafasherdy2008-crypto/drphone/releases/download/v1.0/DrPhone-1.0.apk",
      bytes: 772588,
      version: "1.0",
      featured: true,
      flag: "جديد",
      gradient: "linear-gradient(135deg,#0a101e 0%,#1d3260 100%)"
    },
    {
      id: "asas",
      name: "أساس",
      tagline: "تأسيس عربي وحساب وإنجليزي للأطفال بدروس واختبارات.",
      short: "تأسيس عربي وحساب وإنجليزي للأطفال",
      desc: "تطبيق تأسيس للأطفال: حروف العربي، الأعداد والحساب، وحروف الإنجليزي. دروس مرتبة خطوة بخطوة، اختبار بعد كل درس، ونجوم بتتجمع كل ما تخلّص. مناسب للمراجعة في البيت أو في الفصل، وبيشتغل من غير إنترنت.",
      cat: "تعليم",
      icon192: "assets/icons/asas-192.png",
      icon512: "assets/icons/asas-512.png",
      web: "https://moustafasherdy2008-crypto.github.io/asas/",
      apk: "https://github.com/moustafasherdy2008-crypto/asas/releases/download/v1.0/asas-1.0.apk",
      bytes: 1539530,
      version: "1.0",
      featured: true,
      flag: "مميز",
      gradient: "linear-gradient(135deg,#4a2a17 0%,#8a5320 55%,#c07a2c 100%)"
    },
    {
      id: "metro-run",
      name: "جري المترو",
      tagline: "لعبة جري في المترو: اجمع العملات وابعد عن القطرات.",
      short: "لعبة جري: اجمع العملات وابعد عن القطرات",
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
      tagline: "مسبحة بعدّاد وأذكار الصبح والمساء وبعد الصلاة.",
      short: "مسبحة بعدّاد وأذكار الصباح والمساء",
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
      tagline: "مواقيت الصلاة والقبلة والتاريخ الهجري بدون إنترنت.",
      short: "مواقيت الصلاة والقبلة بدون إنترنت",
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
      tagline: "تذكير بالصلاة على النبي ﷺ مع مواقيت الصلاة.",
      short: "تذكير بالصلاة على النبي ﷺ",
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

  var CATS = ["الكل", "تعليم", "دين", "ألعاب", "أعمال"];

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("grid");
  var chips = $("chips");
  var featured = $("featured");
  var dots = $("dots");
  var featuredWrap = $("featuredWrap");
  var input = $("q");
  var clearBtn = $("clearQ");
  var empty = $("empty");
  var secTitle = $("secTitle");
  var resultCount = $("resultCount");
  var countPill = $("countPill");

  var state = { q: "", cat: "الكل" };

  /* ---------- helpers ---------- */
  function sizeLabel(bytes) {
    if (bytes >= 1048576) {
      var mb = bytes / 1048576;
      return (mb >= 10 ? Math.round(mb) : mb.toFixed(1).replace(".0", "")) + " ميجا";
    }
    return Math.round(bytes / 1024) + " كيلو";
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

  var ICON_DL = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v9.5"/><path d="m8 10 4 4 4-4"/><path d="M5 20h14"/></svg>';
  var ICON_WEIGHT = '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M4.5 20.5h15"/></svg>';

  /* ---------- chips ---------- */
  function renderChips() {
    chips.innerHTML = "";
    CATS.forEach(function (cat) {
      var count = cat === "الكل" ? APPS.length : APPS.filter(function (a) { return a.cat === cat; }).length;
      var b = el("button", "chip");
      b.type = "button";
      b.setAttribute("aria-pressed", String(state.cat === cat));
      b.innerHTML = cat + '<span class="chip-count">' + count + "</span>";
      b.addEventListener("click", function () {
        state.cat = cat;
        renderChips();
        renderGrid();
        window.scrollTo({ top: Math.min(window.scrollY, featuredWrap.offsetTop - 120), behavior: "smooth" });
      });
      chips.appendChild(b);
    });
  }

  /* ---------- featured ---------- */
  function renderFeatured() {
    var list = APPS.filter(function (a) { return a.featured; });
    featured.innerHTML = "";
    dots.innerHTML = "";
    list.forEach(function (app, i) {
      var banner = el("article", "banner");
      banner.style.background = app.gradient;
      banner.innerHTML =
        '<div>' +
          '<span class="banner-flag">' + app.flag + "</span>" +
          '<div class="banner-top">' +
            '<img class="banner-icon" src="' + app.icon512 + '" alt="" width="66" height="66">' +
            '<div class="banner-copy">' +
              '<h2 class="banner-title">' + app.name + "</h2>" +
              '<p class="banner-desc">' + app.tagline + "</p>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="banner-actions">' +
          '<a class="btn-pill btn-pill-solid" href="' + app.apk + '" download>' + ICON_DL + "تحميل</a>" +
          '<a class="btn-pill btn-pill-ghost" href="' + app.web + '" target="_blank" rel="noopener">فتح</a>' +
        "</div>";
      banner.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        openSheet(app.id);
      });
      featured.appendChild(banner);

      var d = el("span", "dot" + (i === 0 ? " is-active" : ""));
      dots.appendChild(d);
    });
    updateDots();
  }

  function updateDots() {
    var list = dots.children;
    var banners = featured.children;
    if (!list.length || !banners.length) return;
    /* نختار البانر الأقرب لنص الشاشة، عشان يشتغل صح في الاتجاه من اليمين للشمال */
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
    if (state.cat !== "الكل" && app.cat !== state.cat) return false;
    if (!state.q) return true;
    var hay = normalize(app.name + " " + app.tagline + " " + app.desc + " " + app.cat);
    return state.q.split(" ").every(function (word) { return hay.indexOf(word) !== -1; });
  }

  function renderGrid() {
    var list = APPS.filter(matches);
    grid.innerHTML = "";

    list.forEach(function (app) {
      var card = el("article", "card");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", app.name + " — " + app.short);
      card.innerHTML =
        '<img class="card-icon" src="' + app.icon192 + '" alt="" width="54" height="54" loading="eager">' +
        '<h3 class="card-name">' + app.name + "</h3>" +
        '<p class="card-desc">' + app.short + "</p>" +
        '<div class="card-meta">' + ICON_WEIGHT + "<span>" + sizeLabel(app.bytes) + "</span>" +
          '<span class="dot-sep">·</span><span>v' + app.version + "</span></div>" +
        '<div class="card-actions">' +
          '<a class="btn-sm btn-dl" href="' + app.apk + '" download>تحميل</a>' +
          '<a class="btn-sm btn-open" href="' + app.web + '" target="_blank" rel="noopener">فتح</a>' +
        "</div>";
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

    var searching = state.q !== "" || state.cat !== "الكل";
    empty.hidden = list.length !== 0;
    grid.hidden = list.length === 0;
    featuredWrap.hidden = searching;

    if (state.q) {
      secTitle.textContent = "نتايج البحث";
    } else {
      secTitle.textContent = state.cat === "الكل" ? "كل التطبيقات" : state.cat;
    }
    if (!list.length) {
      resultCount.textContent = "مفيش نتايج";
    } else if (searching) {
      resultCount.textContent = list.length + " من " + APPS.length;
    } else {
      resultCount.textContent = APPS.length + " تطبيقات";
    }
    countPill.textContent = APPS.length + " تطبيقات";
  }

  /* ---------- sheet ---------- */
  var sheet = $("sheet");
  var backdrop = $("backdrop");
  var lastFocus = null;

  function openSheet(id) {
    var app = APPS.filter(function (a) { return a.id === id; })[0];
    if (!app) return;
    lastFocus = document.activeElement;
    $("sheetIcon").src = app.icon512;
    $("sheetIcon").alt = "";
    $("sheetName").textContent = app.name;
    $("sheetTag").textContent = app.tagline;
    $("sheetSize").textContent = sizeLabel(app.bytes);
    $("sheetVersion").textContent = "v" + app.version;
    $("sheetCat").textContent = app.cat;
    $("sheetDesc").textContent = app.desc;
    $("sheetDl").href = app.apk;
    $("sheetOpen").href = app.web;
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
    state.cat = "الكل";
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
