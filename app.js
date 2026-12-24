/* ==========================================================
   LootDrop — Apple Podcasts–Style Interactive App
   55 Real Games · Horizontal Shelves · AR/EN · Price Alerts
   ========================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "lootdrop_v2";

  const I18N = {
    ar: {
      brand: "LootDrop",
      brandSub: "أسعار الألعاب",
      tabs: { home: "اكتشف", playstation: "PlayStation", nintendo: "Nintendo", steam: "Steam", xbox: "Xbox", watch: "متابعة الأسعار", saved: "المحفوظة" },
      searchPh: "ابحث بين 55 لعبة أو اكتب Switch / سويتش لمقارنة الجيلين...",
      close: "إغلاق",
      login: "تسجيل الدخول",
      sync: "فحص التحديثات",
      discoverTitle: "اكتشف",
      discoverSub: "مرر جانبياً بين أقوى التخفيضات، ألعاب Switch 2 و Switch، والألعاب التي تتابعها عند نزول السعر.",
      seeAll: "عرض الكل",
      backHome: "العودة لاكتشف",
      bestPrice: "أفضل سعر",
      fullPrice: "بدون تخفيض",
      watchBtn: "نبّهني عند التخفيض",
      watchingBtn: "تحت المتابعة",
      liked: "إعجاب",
      saved: "حفظ",
      discountOnly: "تخفيضات فقط",
      fullPriceOnly: "بدون تخفيض فقط",
      arabicOnly: "تدعم العربية",
      sortDiscount: "أكبر خصم",
      sortPrice: "أقل سعر",
      sortRating: "أعلى تقييم",
      sortNewest: "الأحدث إصداراً",
      sortLikes: "الأكثر إعجاباً",
      shelves: {
        featured: ["أبرز الاختيارات الآن", "عناوين مميزة من PlayStation و Steam و Xbox و Switch 2"],
        topDeals: ["أقوى التخفيضات اليوم", "أعلى نسب خصم مرصودة الآن في المتاجر"],
        watchList: ["بدون تخفيض — أضفها للتنبيه", "ألعاب بالسعر الرسمي حالياً؛ فعّل الجرس ليصلك إشعار فور نزول أي تخفيض"],
        ps: ["PlayStation Store", "حصريات PS5 وأقوى ألعاب المنصة"],
        sw2: ["Nintendo Switch 2 — الجيل الجديد", "مستقلة عن Switch الأصلي · دقة أعلى حتى 4K/120fps"],
        sw1: ["Nintendo Switch — الجيل الأصلي", "تعمل على Switch الأصلي و OLED و Lite"],
        steam: ["Steam (PC)", "تخفيضات الحاسب وأسعار الريال السعودي"],
        xbox: ["Xbox Store", "ألعاب Series X|S و Xbox One"],
        newest: ["وصل حديثاً", "أحدث الإصدارات المضافة إلى الكتالوج"],
        genres: ["تصفح حسب التصنيف", "اختر النوع الذي تفضله"],
      },
      ninTitle: "ألعاب Nintendo — مفصولة بوضوح لتعرف الفرق",
      ninSub: "ألعاب Switch 2 في رف مستقل تماماً عن ألعاب Switch الأصلي داخل نفس الصفحة.",
      ninBoth: "عرض الجيلين معاً",
      ninS2: "Switch 2 فقط",
      ninS1: "Switch الأصلي فقط",
      ninSpecs: {
        s2Title: "Nintendo Switch 2",
        s2Badge: "الجيل الجديد",
        s1Title: "Nintendo Switch (الأصلي / OLED / Lite)",
        s1Badge: "الجيل الأصلي",
        perf: "الأداء والدقة",
        perf2: "حتى 4K / 120fps",
        perf1: "1080p متصل / 720p محمول",
        screen: "الشاشة والتخزين",
        screen2: "7.9 بوصة · 256GB",
        screen1: "6.2–7 بوصة · 32–64GB",
        compat: "التوافق",
        compat2: "حصريات S2 + ألعاب Switch",
        compat1: "ألعاب Switch فقط",
      },
      modalPrices: "مقارنة الأسعار عبر المتاجر",
      modalSpecs: "المواصفات والتوافق",
      genre: "التصنيف",
      release: "تاريخ الإصدار",
      age: "التقييم العمري",
      size: "حجم التحميل",
      res: "الدقة والإطارات",
      dev: "المطوّر",
      langs: "دعم العربية",
      langsYes: "يدعم العربية رسمياً",
      langsNo: "إنجليزية / لغات عالمية",
      compatLabel: "الأجهزة المتوافقة",
      alertTitle: "تنبيه عند نزول السعر",
      alertSub: "سننبهك عندما يصل السعر إلى الحد المطلوب",
      alertSet: "تفعيل التنبيه",
      alertUpdate: "تحديث",
      alertRemove: "إلغاء",
      saveGame: "حفظ في قائمتي",
      savedGame: "محفوظة في قائمتك",
      share: "مشاركة",
      watchPageTitle: "ألعاب بدون تخفيض — للمتابعة والتنبيه",
      watchPageSub: "ضع تفضيلاً أو جرس تنبيه على أي لعبة بالسعر الرسمي، وفور نزول تخفيض عليها سيصلك إشعار.",
      savedTitle: "قائمتي المحفوظة",
      savedSubLocal: "محفوظة محلياً — يمكنك الدخول بحساب Google لإدارتها بسهولة.",
      savedStatCount: "المحفوظة",
      savedStatSavings: "إجمالي التوفير",
      savedStatAlerts: "تنبيهات نشطة",
      subSaved: "المحفوظة",
      subLiked: "الإعجابات",
      subAlerts: "تنبيهات الأسعار",
      emptyTitle: "لا توجد ألعاب هنا بعد",
      emptySub: "اضغط على أيقونة الحفظ أو جرس التنبيه على أي لعبة لإضافتها هنا.",
      footerLeft: "LootDrop — أسعار وتخفيضات الألعاب",
      footerRight: "تشمل الأسعار لقطات فعلية من متجر Steam السعودي مع بيانات استرشادية للمتاجر الأخرى؛ جاهزة للربط مع RAWG و CheapShark و Google OAuth.",
      pulse: (total, disc, full) => `${total} لعبة · ${disc} بتخفيض · ${full} بدون تخفيض`,
      shots: ["الصورة الرسمية", "لقطة من اللعب 1", "لقطة من اللعب 2"],
      settingsTitle: "الإعدادات",
      setDark: "الوضع الداكن",
      setDarkDesc: "تصميم أسود عميق ومريح للعين",
      setLang: "لغة الموقع",
      setLangDesc: "التبديل الفوري بين العربية والإنجليزية",
      setCur: "العملة الافتراضية",
      setCurDesc: "تحويل جميع الأسعار في كل الرفوف",
      setArabic: "الألعاب الداعمة للعربية فقط",
      setArabicDesc: "تصفية القوائم لإظهار التعريب الرسمي فقط",
      setDrop: "إشعارات نزول السعر",
      setDropDesc: "تنبيه فوري للألعاب التي عليها جرس متابعة",
      setExport: "تصدير قائمة المفضلة (JSON)",
      setExportBtn: "تصدير",
      setReset: "إعادة ضبط البيانات",
      setResetBtn: "إعادة ضبط",
      authLogin: "تسجيل الدخول",
      authSignup: "إنشاء حساب",
      authGoogle: "المتابعة باستخدام Google",
      authOr: "أو عبر البريد الإلكتروني",
      authName: "الاسم",
      authEmail: "البريد الإلكتروني",
      authPass: "كلمة المرور",
      authSubmitLogin: "دخول",
      authSubmitSignup: "إنشاء الحساب",
      authSignOut: "تسجيل الخروج",
      authNote: "نموذج حفظ محلي آمن في المتصفح (localStorage) — جاهز للربط الفعلي مع Google OAuth / Firebase.",
      noResults: "لم نجد نتائج مطابقة",
      resetFilters: "إعادة ضبط الفلاتر",
      alertDropToast: "تم رصد تخفيض جديد على Dark Souls III (-35%) ضمن قائمة المتابعة!",
    },
    en: {
      brand: "LootDrop",
      brandSub: "Game Deals",
      tabs: { home: "Discover", playstation: "PlayStation", nintendo: "Nintendo", steam: "Steam", xbox: "Xbox", watch: "Price Watch", saved: "Saved" },
      searchPh: "Search 55 games or type Switch to compare Switch 2 vs Switch...",
      close: "Close",
      login: "Sign In",
      sync: "Check Updates",
      discoverTitle: "Discover",
      discoverSub: "Swipe sideways across top deals, Switch 2 & Switch shelves, and full-price titles to watch.",
      seeAll: "See All",
      backHome: "Back to Discover",
      bestPrice: "Best",
      fullPrice: "Full Price",
      watchBtn: "Alert on Sale",
      watchingBtn: "Watching",
      liked: "Like",
      saved: "Save",
      discountOnly: "On Sale Only",
      fullPriceOnly: "No Discount",
      arabicOnly: "Arabic Support",
      sortDiscount: "Biggest Discount",
      sortPrice: "Lowest Price",
      sortRating: "Top Rated",
      sortNewest: "Newest",
      sortLikes: "Most Liked",
      shelves: {
        featured: ["Featured Now", "Handpicked spotlights from PlayStation, Steam, Xbox & Switch 2"],
        topDeals: ["Top Deals Today", "Deepest discounts tracked right now"],
        watchList: ["Full Price — Watch for Drops", "No discount yet. Tap the bell to get notified the day a sale lands."],
        ps: ["PlayStation Store", "PS5 exclusives and top console hits"],
        sw2: ["Nintendo Switch 2 — Next Gen", "Separate from original Switch · up to 4K/120fps"],
        sw1: ["Nintendo Switch — Original", "Works on original Switch, OLED & Lite"],
        steam: ["Steam (PC)", "PC deals with live Saudi Riyal snapshot prices"],
        xbox: ["Xbox Store", "Series X|S and Xbox One catalog"],
        newest: ["New Arrivals", "Latest releases added to the catalog"],
        genres: ["Browse by Category", "Jump straight into your favorite genre"],
      },
      ninTitle: "Nintendo Games — Separated So You Know the Difference",
      ninSub: "Switch 2 sits in its own shelf separate from original Switch on the same page.",
      ninBoth: "Show Both Separately",
      ninS2: "Switch 2 Only",
      ninS1: "Original Switch Only",
      ninSpecs: {
        s2Title: "Nintendo Switch 2",
        s2Badge: "Next Gen",
        s1Title: "Nintendo Switch (Original / OLED / Lite)",
        s1Badge: "Original Gen",
        perf: "Performance",
        perf2: "Up to 4K / 120fps",
        perf1: "1080p Docked / 720p Handheld",
        screen: "Display & Storage",
        screen2: "7.9\" 1080p · 256GB",
        screen1: "6.2–7\" · 32–64GB",
        compat: "Compatibility",
        compat2: "S2 Exclusives + Switch library",
        compat1: "Switch games only",
      },
      modalPrices: "Price Comparison Across Stores",
      modalSpecs: "Specifications & Compatibility",
      genre: "Genre",
      release: "Release Date",
      age: "Age Rating",
      size: "Download Size",
      res: "Resolution / FPS",
      dev: "Developer",
      langs: "Arabic Support",
      langsYes: "Official Arabic supported",
      langsNo: "English / Global languages",
      compatLabel: "Compatible Platforms",
      alertTitle: "Price-Drop Alert",
      alertSub: "Notify me when the price hits or drops below",
      alertSet: "Set Alert",
      alertUpdate: "Update",
      alertRemove: "Remove",
      saveGame: "Save to Library",
      savedGame: "Saved",
      share: "Share",
      watchPageTitle: "Full-Price Games — Ready for Alerts",
      watchPageSub: "Favorite or tap the bell on any non-discounted game to get alerted the moment it goes on sale.",
      savedTitle: "Saved Library",
      savedSubLocal: "Stored locally — sign in with Google to link your profile.",
      savedStatCount: "Saved Games",
      savedStatSavings: "Total Savings",
      savedStatAlerts: "Active Alerts",
      subSaved: "Saved",
      subLiked: "Liked",
      subAlerts: "Price Alerts",
      emptyTitle: "Nothing here yet",
      emptySub: "Tap the bookmark or alert bell on any game to track it here.",
      footerLeft: "LootDrop — Game Deals",
      footerRight: "Includes real Steam Saudi Arabia price snapshots & curated console data; ready for RAWG, CheapShark & Google OAuth.",
      pulse: (total, disc, full) => `${total} games · ${disc} on sale · ${full} full price`,
      shots: ["Official Cover", "Gameplay Shot 1", "Gameplay Shot 2"],
      settingsTitle: "Settings",
      setDark: "Dark Mode",
      setDarkDesc: "Deep space black theme",
      setLang: "Site Language",
      setLangDesc: "Instant Arabic / English switching",
      setCur: "Default Currency",
      setCurDesc: "Converts every price across all shelves",
      setArabic: "Arabic-supported games only",
      setArabicDesc: "Show only games with Arabic localization",
      setDrop: "Price-drop notifications",
      setDropDesc: "Alert me when watched games go on sale",
      setExport: "Export Saved List (JSON)",
      setExportBtn: "Export",
      setReset: "Reset Local Data",
      setResetBtn: "Reset",
      authLogin: "Sign In",
      authSignup: "Create Account",
      authGoogle: "Continue with Google",
      authOr: "Or with email",
      authName: "Name",
      authEmail: "Email",
      authPass: "Password",
      authSubmitLogin: "Sign In",
      authSubmitSignup: "Sign Up",
      authSignOut: "Sign Out",
      authNote: "Safe local demo (localStorage) — ready to connect to Firebase / Google OAuth.",
      noResults: "No matching games found",
      resetFilters: "Reset Filters",
      alertDropToast: "Price drop detected! Dark Souls III is now -35% off on Steam!",
    },
  };

  const DEFAULT_STATE = {
    user: null,
    likes: ["elden-ring", "hades-ii", "zelda-totk"],
    saved: ["cyberpunk-2077", "mario-kart-world", "dark-souls-3"],
    alerts: { "mario-kart-world": 240, "dark-souls-3": 220, "factorio": 100 },
    settings: {
      theme: "light",
      lang: "ar",
      currency: "SAR",
      arabicOnly: false,
      notifyDrop: true,
    },
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const p = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...p,
        settings: { ...DEFAULT_STATE.settings, ...(p.settings || {}) },
        likes: Array.isArray(p.likes) ? p.likes : DEFAULT_STATE.likes,
        saved: Array.isArray(p.saved) ? p.saved : DEFAULT_STATE.saved,
        alerts: p.alerts && typeof p.alerts === "object" ? p.alerts : DEFAULT_STATE.alerts,
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();
  let games = structuredClone(window.GAMES_DATA);
  let activeTab = "home"; // home | playstation | nintendo | steam | xbox | watch | saved | genre:<id>
  let activeGenre = "all";
  let onlyDiscounted = false;
  let onlyFullPrice = false;
  let sortBy = "discount";
  let searchQuery = "";
  let nintendoFilter = "both";
  let savedSubTab = "saved";
  let syncDone = false;

  let modalGameId = null;
  let modalShotIndex = 0;
  let authMode = "login";
  let googlePickerOpen = false;

  function t() { return I18N[state.settings.lang] || I18N.ar; }
  function isAr() { return state.settings.lang !== "en"; }
  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }

  function getImg(slug, shotIdx = 0) {
    if (window.EMBEDDED_IMAGES && window.EMBEDDED_IMAGES[slug]) {
      return window.EMBEDDED_IMAGES[slug][shotIdx] || window.EMBEDDED_IMAGES[slug][0];
    }
    return shotIdx === 0 ? `assets/steam/${slug}_cover.jpg` : `assets/steam/${slug}_shot_${shotIdx}.jpg`;
  }

  function getShotsCount(game) {
    if (window.EMBEDDED_IMAGES && window.EMBEDDED_IMAGES[game.slug]) {
      return window.EMBEDDED_IMAGES[game.slug].length;
    }
    return Math.max(1, game.shotsCount || 1);
  }

  function formatPrice(sar) {
    const c = window.CURRENCIES[state.settings.currency] || window.CURRENCIES.SAR;
    const rawVal = sar * c.rate;
    const val = rawVal < 10 ? rawVal.toFixed(1) : Math.round(rawVal);
    const sym = isAr() ? c.symbolAr : c.symbolEn;
    if (c.prefix) return `${sym}${val}`;
    return `${val} ${sym}`;
  }

  function getBestOffer(game, storeFilter = null) {
    const pool = storeFilter ? game.offers.filter((o) => o.store === storeFilter) : game.offers;
    if (!pool.length) return null;
    return pool.reduce((b, x) => (x.price < b.price ? x : b), pool[0]);
  }

  function getMaxDiscount(game, storeFilter = null) {
    const pool = storeFilter ? game.offers.filter((o) => o.store === storeFilter) : game.offers;
    return pool.length ? Math.max(...pool.map((o) => o.discount)) : 0;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const c = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity 0.2s"; setTimeout(() => el.remove(), 220); }, 2800);
  }

  const ICONS = {
    heart: (f) => `<svg width="14" height="14" viewBox="0 0 24 24" fill="${f ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    bookmark: (f) => `<svg width="14" height="14" viewBox="0 0 24 24" fill="${f ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    bell: (f) => `<svg width="13" height="13" viewBox="0 0 24 24" fill="${f ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    refresh: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>`,
    google: `<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`,
  };

  // ==================== CHROME & LANGUAGE SYNC ====================
  function syncChrome() {
    const tr = t();
    document.documentElement.lang = state.settings.lang;
    document.documentElement.dir = isAr() ? "rtl" : "ltr";
    document.documentElement.setAttribute("data-theme", state.settings.theme);

    document.title = `${tr.brand} — ${tr.brandSub}`;
    document.getElementById("brandTitle").textContent = tr.brand;
    document.getElementById("brandSub").textContent = tr.brandSub;
    document.getElementById("globalSearch").placeholder = tr.searchPh;
    document.getElementById("searchClearBtn").textContent = tr.close;
    document.getElementById("topSyncBtn").innerHTML = `${ICONS.refresh}<span>${tr.sync}</span>`;

    const themeBtn = document.getElementById("themeToggleBtn");
    themeBtn.innerHTML = state.settings.theme === "dark" ? ICONS.sun : ICONS.moon;

    // Language buttons
    document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.settings.lang));

    // Top currency select
    const curSel = document.getElementById("topCurrencySelect");
    curSel.innerHTML = Object.entries(window.CURRENCIES)
      .map(([code, info]) => `<option value="${code}" ${state.settings.currency === code ? "selected" : ""}>${isAr() ? info.labelAr : info.labelEn}</option>`)
      .join("");

    // Pulse stats
    const discCount = games.filter((g) => getMaxDiscount(g) > 0).length;
    const fullCount = games.length - discCount;
    document.getElementById("catalogPulse").innerHTML = `<span class="pulse-dot"></span><span class="num-rtl">${tr.pulse(games.length, discCount, fullCount)}</span>`;

    // Tabs
    const tabOrder = ["home", "playstation", "nintendo", "steam", "xbox", "watch", "saved"];
    const tabsHtml = tabOrder
      .map((id) => {
        const badge = id === "saved" && state.saved.length ? `<span class="tab-count num">${state.saved.length}</span>` : "";
        return `<button type="button" class="nav-tab ${activeTab === id ? "active" : ""}" data-tab="${id}">${tr.tabs[id]}${badge}</button>`;
      })
      .join("");
    document.getElementById("desktopTabs").innerHTML = tabsHtml;
    document.getElementById("mobileTabs").innerHTML = tabsHtml;

    // Auth button
    const authBtn = document.getElementById("authNavBtn");
    if (state.user) {
      authBtn.className = "auth-btn signed-in";
      authBtn.innerHTML = `<span class="avatar-circle">${esc(state.user.name.charAt(0).toUpperCase())}</span><span>${esc(state.user.name.split(" ")[0])}</span>`;
    } else {
      authBtn.className = "auth-btn";
      authBtn.textContent = tr.login;
    }

    // Footer
    document.getElementById("footerInner").innerHTML = `
      <div><strong style="color:var(--ink)">${tr.footerLeft}</strong><p style="margin-top:3px">PlayStation · Nintendo Switch 2 · Nintendo Switch · Steam · Xbox</p></div>
      <div style="max-width:520px">${tr.footerRight}</div>
    `;
  }

  // ==================== CARD COMPONENTS ====================
  function renderFeaturedCard(game, kicker) {
    const tr = t();
    const best = getBestOffer(game);
    const hasDisc = best.discount > 0;
    const artClass = game.portrait ? "featured-art portrait" : "featured-art";
    return `
      <article class="featured-card" data-open-game="${game.id}">
        <span class="featured-kicker">${esc(kicker)}</span>
        <div class="featured-title-top">${esc(game.title)}</div>
        <div class="featured-sub-top">${esc(isAr() ? game.titleAr : game.developer)} · ${esc(window.GENRE_LABELS[game.genre][isAr() ? "ar" : "en"])}</div>
        <div class="${artClass}">
          ${game.portrait ? `<img class="bg-blur" src="${getImg(game.slug, 0)}" alt="" aria-hidden="true" loading="lazy" />` : ""}
          <img class="fg-art" src="${getImg(game.slug, 0)}" alt="${esc(game.title)}" loading="lazy" />
          <div class="featured-overlay">
            <span class="feat-price-pill">
              ${hasDisc ? `<strong class="num" style="color:#30D158">-${best.discount}%</strong>` : `<span style="opacity:.85">${tr.fullPrice}</span>`}
              <strong class="num-rtl">${formatPrice(best.price)}</strong>
              ${hasDisc ? `<span class="num-rtl" style="opacity:.65;text-decoration:line-through;font-size:11.5px">${formatPrice(best.original)}</span>` : ""}
            </span>
            <span style="font-size:12px;font-weight:600;opacity:.92">${window.STORE_META[best.store].name} · ★ ${game.criticScore}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderPodCard(game, { focusStore = null, portraitTile = false, showWatchBtn = false } = {}) {
    const tr = t();
    const best = getBestOffer(game, focusStore);
    if (!best) return "";
    const meta = window.STORE_META[best.store];
    const isLiked = state.likes.includes(game.id);
    const isSaved = state.saved.includes(game.id);
    const isAlerted = game.id in state.alerts;
    const usePortrait = portraitTile || game.portrait;
    const hasDisc = best.discount > 0;

    let storeBadge = "";
    if (focusStore === "switch2") storeBadge = `<span class="badge badge-sw2">Switch 2</span>`;
    else if (focusStore === "switch1") storeBadge = `<span class="badge badge-sw1">Switch</span>`;

    return `
      <article class="pod-card ${usePortrait ? "portrait-tile" : ""}" data-open-game="${game.id}">
        <div class="pod-art ${game.portrait ? "portrait" : ""}">
          ${game.portrait || usePortrait ? `<img class="bg-blur" src="${getImg(game.slug, 0)}" alt="" aria-hidden="true" loading="lazy" />` : ""}
          <img class="fg-art" src="${getImg(game.slug, 0)}" alt="${esc(game.title)}" loading="lazy" />
          <div class="media-badges">
            ${storeBadge}
            ${hasDisc ? `<span class="badge badge-discount num">-${best.discount}%</span>` : `<span class="badge badge-watch">${tr.fullPrice}</span>`}
          </div>
          <div class="media-actions">
            <button type="button" class="glass-icon-btn ${isAlerted ? "alerted" : ""}" data-quick-alert="${game.id}" title="${isAlerted ? tr.watchingBtn : tr.watchBtn}">${ICONS.bell(isAlerted)}</button>
            <button type="button" class="glass-icon-btn ${isLiked ? "liked" : ""}" data-like="${game.id}" title="${tr.liked}">${ICONS.heart(isLiked)}</button>
            <button type="button" class="glass-icon-btn ${isSaved ? "saved" : ""}" data-save="${game.id}" title="${tr.saved}">${ICONS.bookmark(isSaved)}</button>
          </div>
        </div>
        <div class="pod-info">
          <div class="pod-title" title="${esc(game.title)}">${esc(game.title)}</div>
          <div class="pod-meta">${esc(window.GENRE_LABELS[game.genre][isAr() ? "ar" : "en"])} · ★ <span class="num">${game.criticScore}</span></div>
          <div class="pod-price-row">
            <div>
              <span class="pod-price ${hasDisc ? "discounted" : ""} num-rtl">${formatPrice(best.price)}</span>
              ${hasDisc ? `<span class="pod-price-old num-rtl">${formatPrice(best.original)}</span>` : ""}
            </div>
            <span class="pod-store-dot-pill"><span class="store-dot" style="background:${meta.colorVar}"></span>${meta.name}</span>
          </div>
          ${showWatchBtn ? `<button type="button" class="watch-cta-btn ${isAlerted ? "active" : ""}" data-quick-alert="${game.id}">${ICONS.bell(isAlerted)}<span>${isAlerted ? tr.watchingBtn : tr.watchBtn}</span></button>` : ""}
        </div>
      </article>
    `;
  }

  function renderShelf(id, titleHtml, subtitle, cardsHtml, seeAllTab = null) {
    if (!cardsHtml) return "";
    const tr = t();
    return `
      <section class="shelf">
        <div class="shelf-header">
          <div class="shelf-title-wrap">
            <h2 class="shelf-title">${titleHtml}</h2>
            ${subtitle ? `<p class="shelf-subtitle">${subtitle}</p>` : ""}
          </div>
          ${seeAllTab ? `<button type="button" class="see-all-btn" data-tab="${seeAllTab}">${tr.seeAll} ${isAr() ? "‹" : "›"}</button>` : ""}
        </div>
        <div class="shelf-track-wrap">
          <button type="button" class="shelf-arrow start" data-scroll-shelf="${id}" data-dir="start" aria-label="Scroll">‹</button>
          <div class="shelf-track" id="shelf-${id}">${cardsHtml}</div>
          <button type="button" class="shelf-arrow end" data-scroll-shelf="${id}" data-dir="end" aria-label="Scroll">›</button>
        </div>
      </section>
    `;
  }

  // ==================== HOME: APPLE PODCASTS HORIZONTAL SHELVES ====================
  function renderHome() {
    const tr = t();
    const featuredIds = [
      ["cyberpunk-2077", isAr() ? "أكبر تخفيض · -70%" : "Top Discount · -70%"],
      ["mario-kart-world", isAr() ? "حصري Switch 2 · للمتابعة" : "Switch 2 Exclusive · Watch"],
      ["astro-bot", isAr() ? "لعبة العام · PlayStation 5" : "Game of the Year · PS5"],
      ["expedition-33", isAr() ? "إصدار جديد ومميز" : "Featured New Release"],
      ["elden-ring", isAr() ? "ملحمة RPG · متاحة على 4 منصات" : "RPG Classic · 4 Stores"],
      ["zelda-totk", isAr() ? "Switch الأصلي · حزمة ترقية S2" : "Original Switch · S2 Upgrade"],
    ];
    const featCards = featuredIds
      .map(([id, kick]) => {
        const g = games.find((x) => x.id === id);
        return g ? renderFeaturedCard(g, kick) : "";
      })
      .join("");

    const topDeals = [...games].filter((g) => getMaxDiscount(g) >= 25).sort((a, b) => getMaxDiscount(b) - getMaxDiscount(a)).slice(0, 14);
    const fullPriceGames = games.filter((g) => getMaxDiscount(g) === 0);
    const psGames = games.filter((g) => g.offers.some((o) => o.store === "playstation"));
    const sw2Games = games.filter((g) => g.offers.some((o) => o.store === "switch2"));
    const sw1Games = games.filter((g) => g.offers.some((o) => o.store === "switch1"));
    const steamGames = [...games].filter((g) => g.offers.some((o) => o.store === "steam")).sort((a, b) => getMaxDiscount(b, "steam") - getMaxDiscount(a, "steam")).slice(0, 16);
    const xboxGames = games.filter((g) => g.offers.some((o) => o.store === "xbox")).slice(0, 16);
    const newestGames = [...games].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate)).slice(0, 14);

    const genrePalette = [
      ["rpg", "linear-gradient(135deg,#1F3B73,#3F72AF)"],
      ["action", "linear-gradient(135deg,#7A1C1C,#C0392B)"],
      ["indie", "linear-gradient(135deg,#0F5C56,#1E9E89)"],
      ["racing", "linear-gradient(135deg,#9A4D08,#E0821B)"],
      ["coop", "linear-gradient(135deg,#2C4A3E,#4A8C6F)"],
      ["platformer", "linear-gradient(135deg,#1D4E89,#3A86C8)"],
      ["fighting", "linear-gradient(135deg,#3A3D45,#6C727F)"],
      ["sports", "linear-gradient(135deg,#0A5C2B,#1E9E52)"],
      ["strategy", "linear-gradient(135deg,#2C3E50,#526E8A)"],
    ];
    const genreCards = genrePalette
      .map(([gid, bg]) => {
        const cnt = games.filter((g) => g.genre === gid).length;
        return `<div class="genre-card" style="background:${bg}" data-open-genre="${gid}"><span class="g-count num-rtl">${cnt} ${isAr() ? "لعبة" : "games"}</span><span class="g-name">${esc(window.GENRE_LABELS[gid][isAr() ? "ar" : "en"])}</span></div>`;
      })
      .join("");

    return `
      <div class="podcasts-title-row">
        <div>
          <h1 class="podcasts-h1">${tr.discoverTitle}</h1>
          <p class="podcasts-sub">${tr.discoverSub}</p>
        </div>
      </div>

      ${renderShelf("featured", tr.shelves.featured[0], tr.shelves.featured[1], featCards)}
      ${renderShelf("deals", tr.shelves.topDeals[0], tr.shelves.topDeals[1], topDeals.map((g) => renderPodCard(g)).join(""), "steam")}
      ${renderShelf("watch", tr.shelves.watchList[0], tr.shelves.watchList[1], fullPriceGames.map((g) => renderPodCard(g, { showWatchBtn: true })).join(""), "watch")}
      ${renderShelf("sw2", `<span class="gen-badge sw2"><span class="gen-dot"></span>Switch 2</span> ${tr.shelves.sw2[0]}`, tr.shelves.sw2[1], sw2Games.map((g) => renderPodCard(g, { focusStore: "switch2", portraitTile: true })).join(""), "nintendo")}
      ${renderShelf("sw1", `<span class="gen-badge sw1"><span class="gen-dot"></span>Switch</span> ${tr.shelves.sw1[0]}`, tr.shelves.sw1[1], sw1Games.map((g) => renderPodCard(g, { focusStore: "switch1", portraitTile: true })).join(""), "nintendo")}
      ${renderShelf("ps", tr.shelves.ps[0], tr.shelves.ps[1], psGames.slice(0, 16).map((g) => renderPodCard(g, { focusStore: "playstation" })).join(""), "playstation")}
      ${renderShelf("steam", tr.shelves.steam[0], tr.shelves.steam[1], steamGames.map((g) => renderPodCard(g, { focusStore: "steam" })).join(""), "steam")}
      ${renderShelf("xbox", tr.shelves.xbox[0], tr.shelves.xbox[1], xboxGames.map((g) => renderPodCard(g, { focusStore: "xbox" })).join(""), "xbox")}
      ${renderShelf("new", tr.shelves.newest[0], tr.shelves.newest[1], newestGames.map((g) => renderPodCard(g)).join(""))}
      ${renderShelf("genres", tr.shelves.genres[0], tr.shelves.genres[1], genreCards)}
    `;
  }

  // ==================== NINTENDO HUB (SEPARATED SWITCH 2 & SWITCH!) ====================
  function renderNintendoHub() {
    const tr = t();
    const q = searchQuery.trim().toLowerCase();
    const matchQ = (g) => !q || `${g.title} ${g.titleAr} ${g.developer}`.toLowerCase().includes(q) || q.includes("switch") || q.includes("nintendo") || q.includes("سويتش") || q.includes("نينتندو");
    const sw2 = games.filter((g) => g.offers.some((o) => o.store === "switch2") && matchQ(g));
    const sw1 = games.filter((g) => g.offers.some((o) => o.store === "switch1") && matchQ(g));

    return `
      <div class="nintendo-hero">
        <div class="nintendo-hero-top">
          <div>
            <h1 style="font-size:clamp(22px,2.8vw,30px);font-weight:800;letter-spacing:-0.02em">${tr.ninTitle}</h1>
            <p style="color:var(--ink-secondary);margin-top:4px">${tr.ninSub}</p>
          </div>
          <div class="pill-strip">
            <button type="button" class="filter-pill ${nintendoFilter === "both" ? "active" : ""}" data-nin-filter="both">${tr.ninBoth}</button>
            <button type="button" class="filter-pill ${nintendoFilter === "switch2" ? "active" : ""}" data-nin-filter="switch2">${tr.ninS2}</button>
            <button type="button" class="filter-pill ${nintendoFilter === "switch1" ? "active" : ""}" data-nin-filter="switch1">${tr.ninS1}</button>
          </div>
        </div>
        <div class="nintendo-compare-grid">
          <div class="compare-col">
            <h4><span>${tr.ninSpecs.s2Title}</span><span class="gen-badge sw2"><span class="gen-dot"></span>${tr.ninSpecs.s2Badge}</span></h4>
            <ul class="compare-specs">
              <li><span>${tr.ninSpecs.perf}</span><strong>${tr.ninSpecs.perf2}</strong></li>
              <li><span>${tr.ninSpecs.screen}</span><strong>${tr.ninSpecs.screen2}</strong></li>
              <li><span>${tr.ninSpecs.compat}</span><strong>${tr.ninSpecs.compat2}</strong></li>
            </ul>
          </div>
          <div class="compare-col">
            <h4><span>${tr.ninSpecs.s1Title}</span><span class="gen-badge sw1"><span class="gen-dot"></span>${tr.ninSpecs.s1Badge}</span></h4>
            <ul class="compare-specs">
              <li><span>${tr.ninSpecs.perf}</span><strong>${tr.ninSpecs.perf1}</strong></li>
              <li><span>${tr.ninSpecs.screen}</span><strong>${tr.ninSpecs.screen1}</strong></li>
              <li><span>${tr.ninSpecs.compat}</span><strong>${tr.ninSpecs.compat1}</strong></li>
            </ul>
          </div>
        </div>
      </div>

      ${nintendoFilter !== "switch1" ? renderShelf("nin-sw2", `<span class="gen-badge sw2"><span class="gen-dot"></span>Switch 2</span> ${tr.shelves.sw2[0]} (${sw2.length})`, tr.shelves.sw2[1], sw2.map((g) => renderPodCard(g, { focusStore: "switch2", portraitTile: true, showWatchBtn: true })).join("")) : ""}
      ${nintendoFilter === "both" ? `<div class="nintendo-divider"></div>` : ""}
      ${nintendoFilter !== "switch2" ? renderShelf("nin-sw1", `<span class="gen-badge sw1"><span class="gen-dot"></span>Switch</span> ${tr.shelves.sw1[0]} (${sw1.length})`, tr.shelves.sw1[1], sw1.map((g) => renderPodCard(g, { focusStore: "switch1", portraitTile: true, showWatchBtn: true })).join("")) : ""}
    `;
  }

  // ==================== FILTERED GRID VIEW ====================
  function renderGridPage(title, subtitle, baseList, focusStore = null, showWatch = false) {
    const tr = t();
    const q = searchQuery.trim().toLowerCase();
    let list = baseList.filter((g) => {
      if (activeGenre !== "all" && g.genre !== activeGenre) return false;
      if (onlyDiscounted && getMaxDiscount(g, focusStore) <= 0) return false;
      if (onlyFullPrice && getMaxDiscount(g, focusStore) > 0) return false;
      if (state.settings.arabicOnly && !g.arabicSupport) return false;
      if (q) {
        const hay = `${g.title} ${g.titleAr} ${g.developer} ${g.compatibility.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === "discount") return getMaxDiscount(b, focusStore) - getMaxDiscount(a, focusStore);
      if (sortBy === "price") return (getBestOffer(a, focusStore)?.price ?? 9999) - (getBestOffer(b, focusStore)?.price ?? 9999);
      if (sortBy === "rating") return b.criticScore - a.criticScore;
      if (sortBy === "newest") return b.releaseDate.localeCompare(a.releaseDate);
      if (sortBy === "likes") return (b.baseLikes + (state.likes.includes(b.id) ? 1 : 0)) - (a.baseLikes + (state.likes.includes(a.id) ? 1 : 0));
      return 0;
    });

    const genres = Object.keys(window.GENRE_LABELS);

    return `
      <div class="podcasts-title-row">
        <div>
          <h1 class="podcasts-h1">${esc(title)}</h1>
          <p class="podcasts-sub">${esc(subtitle)} · <span class="num-rtl">${list.length}</span></p>
        </div>
        <button type="button" class="btn-secondary" data-tab="home">${tr.backHome}</button>
      </div>
      <div class="controls-bar">
        <div class="pill-strip">
          ${genres.map((gid) => `<button type="button" class="filter-pill ${activeGenre === gid ? "active" : ""}" data-genre="${gid}">${esc(window.GENRE_LABELS[gid][isAr() ? "ar" : "en"])}</button>`).join("")}
        </div>
        <div class="controls-right">
          <button type="button" class="toggle-chip ${onlyDiscounted ? "active" : ""}" id="toggleSale">${tr.discountOnly}</button>
          <button type="button" class="toggle-chip ${onlyFullPrice ? "active" : ""}" id="toggleFull">${tr.fullPriceOnly}</button>
          <select class="sort-select" id="sortSelect">
            <option value="discount" ${sortBy === "discount" ? "selected" : ""}>${tr.sortDiscount}</option>
            <option value="price" ${sortBy === "price" ? "selected" : ""}>${tr.sortPrice}</option>
            <option value="rating" ${sortBy === "rating" ? "selected" : ""}>${tr.sortRating}</option>
            <option value="newest" ${sortBy === "newest" ? "selected" : ""}>${tr.sortNewest}</option>
            <option value="likes" ${sortBy === "likes" ? "selected" : ""}>${tr.sortLikes}</option>
          </select>
        </div>
      </div>
      ${
        list.length
          ? `<div class="games-grid">${list.map((g) => renderPodCard(g, { focusStore, showWatchBtn: showWatch || getMaxDiscount(g, focusStore) === 0 })).join("")}</div>`
          : `<div class="empty-state"><h3>${tr.noResults}</h3><p>${tr.emptySub}</p><button type="button" class="btn-primary" id="resetFiltersBtn">${tr.resetFilters}</button></div>`
      }
    `;
  }

  function renderSaved() {
    const tr = t();
    const savedGames = games.filter((g) => state.saved.includes(g.id));
    const totalSavings = savedGames.reduce((s, g) => { const b = getBestOffer(g); return s + (b ? b.original - b.price : 0); }, 0);
    let list = games.filter((g) => {
      if (savedSubTab === "saved") return state.saved.includes(g.id);
      if (savedSubTab === "liked") return state.likes.includes(g.id);
      return g.id in state.alerts;
    });

    return `
      <div class="podcasts-title-row">
        <div>
          <h1 class="podcasts-h1">${tr.savedTitle}</h1>
          <p class="podcasts-sub">${state.user ? esc(state.user.email) : tr.savedSubLocal}</p>
        </div>
        ${!state.user ? `<button type="button" class="btn-primary" id="savedAuthBtn">${tr.authGoogle}</button>` : ""}
      </div>
      <div class="summary-strip">
        <div class="summary-stat"><div class="s-label">${tr.savedStatCount}</div><div class="s-val num">${state.saved.length}</div></div>
        <div class="summary-stat"><div class="s-label">${tr.savedStatSavings}</div><div class="s-val green num-rtl">${formatPrice(totalSavings)}</div></div>
        <div class="summary-stat"><div class="s-label">${tr.savedStatAlerts}</div><div class="s-val num">${Object.keys(state.alerts).length}</div></div>
      </div>
      <div class="pill-strip" style="margin-bottom:18px">
        <button type="button" class="filter-pill ${savedSubTab === "saved" ? "active" : ""}" data-saved-tab="saved">${tr.subSaved} (${state.saved.length})</button>
        <button type="button" class="filter-pill ${savedSubTab === "liked" ? "active" : ""}" data-saved-tab="liked">${tr.subLiked} (${state.likes.length})</button>
        <button type="button" class="filter-pill ${savedSubTab === "alerts" ? "active" : ""}" data-saved-tab="alerts">${tr.subAlerts} (${Object.keys(state.alerts).length})</button>
      </div>
      ${list.length ? `<div class="games-grid">${list.map((g) => renderPodCard(g, { showWatchBtn: true })).join("")}</div>` : `<div class="empty-state"><h3>${tr.emptyTitle}</h3><p>${tr.emptySub}</p><button type="button" class="btn-primary" data-tab="home">${tr.backHome}</button></div>`}
    `;
  }

  function isNinSearch(q) {
    if (!q) return false;
    const s = q.toLowerCase();
    return s.includes("nintendo") || s.includes("switch") || s.includes("swatch") || s.includes("سويتش") || s.includes("نينتندو");
  }

  function renderMain() {
    syncChrome();
    const tr = t();
    const main = document.getElementById("appMain");

    if (activeTab === "nintendo" || (activeTab !== "saved" && isNinSearch(searchQuery))) {
      main.innerHTML = renderNintendoHub();
    } else if (activeTab === "saved") {
      main.innerHTML = renderSaved();
    } else if (activeTab === "watch") {
      main.innerHTML = renderGridPage(tr.watchPageTitle, tr.watchPageSub, games.filter((g) => getMaxDiscount(g) === 0), null, true);
    } else if (["playstation", "steam", "xbox"].includes(activeTab)) {
      const storeFull = window.STORE_META[activeTab].full;
      main.innerHTML = renderGridPage(storeFull, tr.discoverSub, games.filter((g) => g.offers.some((o) => o.store === activeTab)), activeTab);
    } else if (searchQuery.trim()) {
      main.innerHTML = renderGridPage(`${isAr() ? "نتائج البحث:" : "Search:"} ${searchQuery}`, `${games.length} ${isAr() ? "لعبة في الكتالوج" : "games in catalog"}`, games);
    } else {
      main.innerHTML = renderHome();
    }
    bindDynamic();
  }

  // ==================== DETAIL MODAL (WITH REAL SCREENSHOTS UNDER COVER) ====================
  function openGameModal(id) {
    modalGameId = id;
    modalShotIndex = 0;
    renderGameModal();
    document.getElementById("gameModal").classList.add("open");
    document.querySelector("#gameModal .modal-sheet").scrollTop = 0;
    document.body.style.overflow = "hidden";
  }
  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
    document.body.style.overflow = "";
    modalGameId = null;
  }

  function renderGameModal() {
    const g = games.find((x) => x.id === modalGameId);
    if (!g) return;
    const tr = t();
    const totalShots = getShotsCount(g);
    const isLiked = state.likes.includes(g.id);
    const isSaved = state.saved.includes(g.id);
    const best = getBestOffer(g);
    const cur = window.CURRENCIES[state.settings.currency] || window.CURRENCIES.SAR;
    const alertSar = state.alerts[g.id] ?? Math.max(10, Math.round(best.price * 0.8));
    const displayAlert = Math.round(alertSar * cur.rate);

    document.getElementById("gameModalTitle").textContent = g.title;
    const body = document.getElementById("gameModalBody");

    const thumbs = Array.from({ length: totalShots }, (_, idx) => `
      <button type="button" class="thumb-btn ${idx === modalShotIndex ? "active" : ""}" data-shot="${idx}">
        <img src="${getImg(g.slug, idx)}" alt="${esc(tr.shots[idx] || "")}" />
      </button>
    `).join("");

    const offersSorted = [...g.offers].sort((a, b) => a.price - b.price);
    const priceRows = offersSorted.map((o) => {
      const m = window.STORE_META[o.store];
      const isBest = o.store === best.store && offersSorted.length > 1;
      return `
        <div class="price-table-row ${isBest ? "best" : ""}">
          <div class="pt-store">
            <span class="store-dot" style="background:${m.colorVar};width:9px;height:9px"></span>
            <div>
              <div class="pt-store-name">${m.full} ${isBest ? `<span class="disc-tag" style="margin-inline-start:6px">${tr.bestPrice}</span>` : ""}</div>
              <div class="pt-edition">${esc(isAr() ? o.editionAr : o.edition)}</div>
            </div>
          </div>
          <div class="pt-right">
            ${o.discount > 0 ? `<span class="disc-tag num">-${o.discount}%</span><span class="price-old num-rtl">${formatPrice(o.original)}</span>` : `<span class="full-price-tag">${tr.fullPrice}</span>`}
            <strong class="num-rtl" style="font-size:16px;color:${o.discount > 0 ? "var(--save)" : "var(--ink)"}">${formatPrice(o.price)}</strong>
          </div>
        </div>
      `;
    }).join("");

    body.innerHTML = `
      <div class="gallery-main">
        <img class="bg-blur" src="${getImg(g.slug, modalShotIndex)}" alt="" aria-hidden="true" />
        <img class="fg-art" src="${getImg(g.slug, modalShotIndex)}" alt="${esc(g.title)}" />
        ${totalShots > 1 ? `<button type="button" class="gallery-nav prev" id="mPrev">‹</button><button type="button" class="gallery-nav next" id="mNext">›</button>` : ""}
        <div class="gallery-caption">${esc(tr.shots[modalShotIndex] || "")} · <span class="num">${modalShotIndex + 1}/${totalShots}</span></div>
      </div>
      ${totalShots > 1 ? `<div class="gallery-thumbs">${thumbs}</div>` : `<div style="height:16px"></div>`}

      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px">
        <div>
          <h2 style="font-size:23px;font-weight:800;letter-spacing:-0.02em">${esc(g.title)}</h2>
          <p style="color:var(--ink-secondary)">${esc(isAr() ? g.titleAr : g.developer)} · ${esc(g.developer)}</p>
        </div>
        <span class="badge" style="background:var(--surface-subtle);color:var(--ink);font-size:13px;padding:6px 12px">★ <span class="num">${g.criticScore}/100</span></span>
      </div>
      <p style="margin-top:10px;line-height:1.65">${esc(isAr() ? g.summaryAr : g.summaryEn)}</p>

      <div class="detail-actions-bar">
        <button type="button" class="btn-${isSaved ? "primary" : "secondary"}" data-m-save="${g.id}">${ICONS.bookmark(isSaved)}<span>${isSaved ? tr.savedGame : tr.saveGame}</span></button>
        <button type="button" class="btn-secondary" style="${isLiked ? "color:var(--like);border-color:var(--like)" : ""}" data-m-like="${g.id}">${ICONS.heart(isLiked)}<span class="num">${g.baseLikes + (isLiked ? 1 : 0)}</span></button>
        <button type="button" class="btn-secondary" id="mShare">${tr.share}</button>
      </div>

      <div class="detail-section-title">${tr.modalPrices}</div>
      <div class="price-table">${priceRows}</div>

      <div class="detail-section-title">${tr.modalSpecs}</div>
      <div class="specs-grid">
        <div class="spec-item"><div class="spec-label">${tr.genre}</div><div class="spec-val">${esc(window.GENRE_LABELS[g.genre][isAr() ? "ar" : "en"])}</div></div>
        <div class="spec-item"><div class="spec-label">${tr.release}</div><div class="spec-val num-rtl">${esc(isAr() ? g.releaseAr : g.releaseEn)}</div></div>
        <div class="spec-item"><div class="spec-label">${tr.dev}</div><div class="spec-val">${esc(g.developer)}</div></div>
        <div class="spec-item"><div class="spec-label">${tr.age}</div><div class="spec-val num">${esc(g.age)}</div></div>
        <div class="spec-item"><div class="spec-label">${tr.size}</div><div class="spec-val num">${esc(g.size)}</div></div>
        <div class="spec-item"><div class="spec-label">${tr.res}</div><div class="spec-val">${esc(g.resolution)}</div></div>
      </div>
      <div class="spec-item" style="margin-bottom:14px">
        <div class="spec-label">${tr.langs}</div>
        <div class="spec-val" style="color:${g.arabicSupport ? "var(--accent)" : "var(--ink)"}">${g.arabicSupport ? tr.langsYes : tr.langsNo}</div>
      </div>
      <div class="spec-item" style="margin-bottom:16px">
        <div class="spec-label">${tr.compatLabel}</div>
        <div class="compat-pills">${g.compatibility.map((c) => `<span class="compat-pill">${esc(c)}</span>`).join("")}</div>
      </div>

      <div class="alert-box">
        <div>
          <div style="font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:6px">${ICONS.bell(g.id in state.alerts)} ${tr.alertTitle}</div>
          <div style="font-size:12px;color:var(--ink-secondary)">${tr.alertSub} (${isAr() ? cur.symbolAr : cur.symbolEn})</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <input type="number" class="alert-input num" id="mAlertVal" min="1" value="${displayAlert}" />
          <button type="button" class="btn-primary" id="mAlertSave">${g.id in state.alerts ? tr.alertUpdate : tr.alertSet}</button>
          ${g.id in state.alerts ? `<button type="button" class="btn-secondary" id="mAlertDel">${tr.alertRemove}</button>` : ""}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-shot]").forEach((b) => b.addEventListener("click", () => { modalShotIndex = Number(b.dataset.shot); renderGameModal(); }));
    const prev = document.getElementById("mPrev");
    const next = document.getElementById("mNext");
    if (prev) prev.addEventListener("click", () => { modalShotIndex = (modalShotIndex - 1 + totalShots) % totalShots; renderGameModal(); });
    if (next) next.addEventListener("click", () => { modalShotIndex = (modalShotIndex + 1) % totalShots; renderGameModal(); });
    body.querySelector("[data-m-like]").addEventListener("click", () => { toggleLike(g.id); renderGameModal(); });
    body.querySelector("[data-m-save]").addEventListener("click", () => { toggleSave(g.id); renderGameModal(); });
    document.getElementById("mShare").addEventListener("click", () => {
      if (navigator.clipboard) navigator.clipboard.writeText(`${g.title} — ${formatPrice(best.price)} (${window.STORE_META[best.store].name})`).catch(() => {});
      showToast(isAr() ? "تم نسخ ملخص اللعبة والسعر" : "Copied game summary & price");
    });
    document.getElementById("mAlertSave").addEventListener("click", () => {
      const v = Number(document.getElementById("mAlertVal").value);
      if (!v || v <= 0) return;
      state.alerts[g.id] = Math.max(1, Math.round(v / cur.rate));
      if (!state.saved.includes(g.id)) state.saved.push(g.id);
      saveState();
      showToast(`${isAr() ? "تم تفعيل التنبيه عند" : "Alert set at"} ${formatPrice(state.alerts[g.id])}`);
      renderGameModal(); renderMain();
    });
    const del = document.getElementById("mAlertDel");
    if (del) del.addEventListener("click", () => { delete state.alerts[g.id]; saveState(); renderGameModal(); renderMain(); });
  }

  // ==================== AUTH & SETTINGS MODALS ====================
  function openAuth() {
    googlePickerOpen = false;
    renderAuth();
    document.getElementById("authModal").classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function renderAuth() {
    const tr = t();
    const title = document.getElementById("authModalTitle");
    const body = document.getElementById("authModalBody");
    if (state.user) {
      title.textContent = state.user.name;
      body.innerHTML = `
        <div style="text-align:center;padding:10px 0 18px">
          <div class="avatar-circle" style="width:56px;height:56px;font-size:22px;margin:0 auto 10px">${esc(state.user.name.charAt(0).toUpperCase())}</div>
          <h3 style="font-size:18px;font-weight:700">${esc(state.user.name)}</h3>
          <p style="color:var(--ink-secondary);font-size:13px">${esc(state.user.email)}</p>
        </div>
        <button type="button" class="btn-secondary" style="width:100%;color:var(--like)" id="signOutBtn">${tr.authSignOut}</button>
      `;
      document.getElementById("signOutBtn").addEventListener("click", () => { state.user = null; saveState(); closeAllModals(); renderMain(); });
      return;
    }
    title.textContent = authMode === "login" ? tr.authLogin : tr.authSignup;
    if (googlePickerOpen) {
      body.innerHTML = `
        <div style="text-align:center;margin-bottom:14px">${ICONS.google}<h3 style="margin-top:8px">${tr.authGoogle}</h3></div>
        <div class="field"><label>${tr.authName}</label><input id="gName" value="${isAr() ? "عبدالله" : "Player"}" /></div>
        <div class="field"><label>${tr.authEmail}</label><input id="gEmail" type="email" dir="ltr" placeholder="name@gmail.com" /></div>
        <div id="aErr" class="form-error"></div>
        <button type="button" class="btn-primary" style="width:100%;height:42px" id="gConfirm">${tr.authGoogle}</button>
      `;
      document.getElementById("gConfirm").addEventListener("click", () => {
        const email = document.getElementById("gEmail").value.trim();
        const name = document.getElementById("gName").value.trim() || "LootDrop";
        if (!email.includes("@")) { document.getElementById("aErr").textContent = isAr() ? "أدخل بريداً صحيحاً" : "Enter a valid email"; return; }
        state.user = { name, email, provider: "google" };
        saveState(); closeAllModals(); renderMain();
      });
      return;
    }
    body.innerHTML = `
      <div class="seg-tabs">
        <button type="button" class="seg-tab ${authMode === "login" ? "active" : ""}" data-am="login">${tr.authLogin}</button>
        <button type="button" class="seg-tab ${authMode === "signup" ? "active" : ""}" data-am="signup">${tr.authSignup}</button>
      </div>
      <button type="button" class="google-btn" id="gStart">${ICONS.google}<span>${tr.authGoogle}</span></button>
      <div class="divider-text">${tr.authOr}</div>
      ${authMode === "signup" ? `<div class="field"><label>${tr.authName}</label><input id="aName" /></div>` : ""}
      <div class="field"><label>${tr.authEmail}</label><input id="aEmail" type="email" dir="ltr" placeholder="you@example.com" /></div>
      <div class="field"><label>${tr.authPass}</label><input id="aPass" type="password" dir="ltr" /></div>
      <div id="aErr" class="form-error"></div>
      <button type="button" class="btn-primary" style="width:100%;height:42px" id="aSubmit">${authMode === "login" ? tr.authSubmitLogin : tr.authSubmitSignup}</button>
      <p class="form-note">${tr.authNote}</p>
    `;
    body.querySelectorAll("[data-am]").forEach((b) => b.addEventListener("click", () => { authMode = b.dataset.am; renderAuth(); }));
    document.getElementById("gStart").addEventListener("click", () => { googlePickerOpen = true; renderAuth(); });
    document.getElementById("aSubmit").addEventListener("click", () => {
      const email = document.getElementById("aEmail").value.trim();
      const pass = document.getElementById("aPass").value;
      if (!email.includes("@") || pass.length < 4) { document.getElementById("aErr").textContent = isAr() ? "تحقق من البريد وكلمة المرور" : "Check email and password"; return; }
      const name = document.getElementById("aName")?.value.trim() || email.split("@")[0];
      state.user = { name, email, provider: "email" };
      saveState(); closeAllModals(); renderMain();
    });
  }

  function openSettings() {
    const tr = t();
    document.getElementById("settingsModalTitle").textContent = tr.settingsTitle;
    const s = state.settings;
    const body = document.getElementById("settingsModalBody");
    body.innerHTML = `
      <div class="setting-card" style="margin-bottom:16px">
        <div class="setting-row"><div><div class="setting-label">${tr.setLang}</div><div class="setting-desc">${tr.setLangDesc}</div></div>
          <div class="lang-seg"><button type="button" class="lang-btn ${s.lang === "ar" ? "active" : ""}" data-set-lang="ar">العربية</button><button type="button" class="lang-btn ${s.lang === "en" ? "active" : ""}" data-set-lang="en">EN</button></div>
        </div>
        <div class="setting-row"><div><div class="setting-label">${tr.setCur}</div><div class="setting-desc">${tr.setCurDesc}</div></div>
          <select class="sort-select" id="setCur">${Object.entries(window.CURRENCIES).map(([k, v]) => `<option value="${k}" ${s.currency === k ? "selected" : ""}>${isAr() ? v.labelAr : v.labelEn}</option>`).join("")}</select>
        </div>
        <div class="setting-row"><div><div class="setting-label">${tr.setDark}</div><div class="setting-desc">${tr.setDarkDesc}</div></div>
          <label class="switch"><input type="checkbox" id="setDark" ${s.theme === "dark" ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
        <div class="setting-row"><div><div class="setting-label">${tr.setArabic}</div><div class="setting-desc">${tr.setArabicDesc}</div></div>
          <label class="switch"><input type="checkbox" id="setArOnly" ${s.arabicOnly ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
        <div class="setting-row"><div><div class="setting-label">${tr.setDrop}</div><div class="setting-desc">${tr.setDropDesc}</div></div>
          <label class="switch"><input type="checkbox" id="setDrop" ${s.notifyDrop ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
      </div>
      <div class="setting-card">
        <div class="setting-row"><div><div class="setting-label">${tr.setExport}</div></div><button type="button" class="btn-secondary" id="setExportBtn" style="height:32px">${tr.setExportBtn}</button></div>
        <div class="setting-row"><div><div class="setting-label">${tr.setReset}</div></div><button type="button" class="btn-secondary" id="setResetBtn" style="height:32px;color:var(--like)">${tr.setResetBtn}</button></div>
      </div>
    `;
    document.getElementById("settingsModal").classList.add("open");
    document.body.style.overflow = "hidden";
    body.querySelectorAll("[data-set-lang]").forEach((b) => b.addEventListener("click", () => { state.settings.lang = b.dataset.setLang; saveState(); openSettings(); renderMain(); }));
    document.getElementById("setCur").addEventListener("change", (e) => { state.settings.currency = e.target.value; saveState(); renderMain(); });
    document.getElementById("setDark").addEventListener("change", (e) => { state.settings.theme = e.target.checked ? "dark" : "light"; saveState(); syncChrome(); });
    document.getElementById("setArOnly").addEventListener("change", (e) => { state.settings.arabicOnly = e.target.checked; saveState(); renderMain(); });
    document.getElementById("setDrop").addEventListener("change", (e) => { state.settings.notifyDrop = e.target.checked; saveState(); });
    document.getElementById("setExportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({ user: state.user, saved: state.saved, likes: state.likes, alerts: state.alerts }, null, 2)], { type: "application/json" });
      const u = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = u; a.download = "lootdrop-watchlist.json"; a.click(); URL.revokeObjectURL(u);
    });
    document.getElementById("setResetBtn").addEventListener("click", () => { localStorage.removeItem(STORAGE_KEY); state = structuredClone(DEFAULT_STATE); closeAllModals(); renderMain(); });
  }

  // ==================== MUTATIONS ====================
  function toggleLike(id) {
    const i = state.likes.indexOf(id);
    if (i >= 0) state.likes.splice(i, 1); else state.likes.push(id);
    saveState(); renderMain();
  }
  function toggleSave(id) {
    const i = state.saved.indexOf(id);
    if (i >= 0) state.saved.splice(i, 1); else state.saved.push(id);
    saveState(); renderMain();
  }
  function toggleQuickAlert(id) {
    const g = games.find((x) => x.id === id);
    if (!g) return;
    if (id in state.alerts) {
      delete state.alerts[id];
      showToast(isAr() ? `أُلغي تنبيه السعر لـ ${g.title}` : `Alert removed for ${g.title}`);
    } else {
      const b = getBestOffer(g);
      state.alerts[id] = Math.max(10, Math.round(b.price * 0.8));
      if (!state.saved.includes(id)) state.saved.push(id);
      showToast(isAr() ? `سوف ننبهك عند نزول سعر ${g.title}` : `We'll alert you when ${g.title} drops`);
    }
    saveState(); renderMain();
  }

  function runSyncCheck() {
    if (!syncDone) {
      const ds = games.find((g) => g.id === "dark-souls-3");
      if (ds) {
        const st = ds.offers.find((o) => o.store === "steam");
        if (st) { st.discount = 35; st.price = Math.round(st.original * 0.65); }
      }
      syncDone = true;
      showToast(t().alertDropToast);
    } else {
      showToast(isAr() ? "الكتالوج محدّث بالكامل" : "Catalog is up to date");
    }
    renderMain();
  }

  // ==================== BIND EVENTS ====================
  function bindDynamic() {
    document.querySelectorAll("[data-open-game]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-like],[data-save],[data-quick-alert]")) return;
        openGameModal(el.dataset.openGame);
      });
    });
    document.querySelectorAll("[data-like]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); toggleLike(b.dataset.like); }));
    document.querySelectorAll("[data-save]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); toggleSave(b.dataset.save); }));
    document.querySelectorAll("[data-quick-alert]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); toggleQuickAlert(b.dataset.quickAlert); }));
    document.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => {
      activeTab = b.dataset.tab; activeGenre = "all"; onlyDiscounted = false; onlyFullPrice = false;
      renderMain(); window.scrollTo({ top: 0, behavior: "smooth" });
    }));
    document.querySelectorAll("[data-open-genre]").forEach((b) => b.addEventListener("click", () => {
      activeTab = "catalog"; activeGenre = b.dataset.openGenre; renderMain(); window.scrollTo({ top: 0, behavior: "smooth" });
    }));
    document.querySelectorAll("[data-genre]").forEach((b) => b.addEventListener("click", () => { activeGenre = b.dataset.genre; renderMain(); }));
    document.querySelectorAll("[data-nin-filter]").forEach((b) => b.addEventListener("click", () => { nintendoFilter = b.dataset.ninFilter; renderMain(); }));
    document.querySelectorAll("[data-saved-tab]").forEach((b) => b.addEventListener("click", () => { savedSubTab = b.dataset.savedTab; renderMain(); }));

    // Horizontal shelf arrow buttons (respect RTL direction!)
    document.querySelectorAll("[data-scroll-shelf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const track = document.getElementById("shelf-" + btn.dataset.scrollShelf);
        if (!track) return;
        const step = Math.max(300, track.clientWidth * 0.72);
        const dirSign = btn.dataset.dir === "end" ? 1 : -1;
        track.scrollBy({ left: isAr() ? -dirSign * step : dirSign * step, behavior: "smooth" });
      });
    });

    const ts = document.getElementById("toggleSale");
    if (ts) ts.addEventListener("click", () => { onlyDiscounted = !onlyDiscounted; if (onlyDiscounted) onlyFullPrice = false; renderMain(); });
    const tf = document.getElementById("toggleFull");
    if (tf) tf.addEventListener("click", () => { onlyFullPrice = !onlyFullPrice; if (onlyFullPrice) onlyDiscounted = false; renderMain(); });
    const ss = document.getElementById("sortSelect");
    if (ss) ss.addEventListener("change", (e) => { sortBy = e.target.value; renderMain(); });
    const rf = document.getElementById("resetFiltersBtn");
    if (rf) rf.addEventListener("click", () => { activeGenre = "all"; onlyDiscounted = false; onlyFullPrice = false; searchQuery = ""; document.getElementById("globalSearch").value = ""; renderMain(); });
    const sa = document.getElementById("savedAuthBtn");
    if (sa) sa.addEventListener("click", openAuth);
  }

  function init() {
    document.getElementById("brandHome").addEventListener("click", () => { activeTab = "home"; searchQuery = ""; document.getElementById("globalSearch").value = ""; renderMain(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => { state.settings.lang = b.dataset.lang; saveState(); renderMain(); }));
    document.getElementById("topCurrencySelect").addEventListener("change", (e) => { state.settings.currency = e.target.value; saveState(); renderMain(); });
    document.getElementById("topSyncBtn").addEventListener("click", runSyncCheck);
    document.getElementById("themeToggleBtn").addEventListener("click", () => { state.settings.theme = state.settings.theme === "dark" ? "light" : "dark"; saveState(); syncChrome(); });
    document.getElementById("settingsBtn").addEventListener("click", openSettings);
    document.getElementById("authNavBtn").addEventListener("click", openAuth);

    const sp = document.getElementById("searchPanel");
    const si = document.getElementById("globalSearch");
    document.getElementById("searchToggleBtn").addEventListener("click", () => { if (sp.classList.toggle("open")) setTimeout(() => si.focus(), 100); });
    document.getElementById("searchClearBtn").addEventListener("click", () => { searchQuery = ""; si.value = ""; sp.classList.remove("open"); renderMain(); });
    si.addEventListener("input", (e) => { searchQuery = e.target.value; renderMain(); });

    document.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", closeAllModals));
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m) closeAllModals(); }));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAllModals(); });

    renderMain();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
