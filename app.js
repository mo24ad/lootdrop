/* ==========================================================
   mo24ad v2 — Live Prices, Dedicated Game Pages, Charts,
   Real Alerts (Email / Telegram), Free Games, Calendar & Filters
   ========================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "lootdrop_v2";
  const SITE_URL = (window.LOOTDROP_SITE_URL || "https://mo24ad.github.io/lootdrop/").replace(/\/?$/, "/");

  const I18N = {
    ar: {
      brand: "mo24ad",
      brandSub: "أسعار الألعاب",
      tabs: {
        home: "اكتشف",
        playstation: "PlayStation",
        nintendo: "Nintendo",
        steam: "Steam",
        xbox: "Xbox",
        free: "ألعاب مجانية",
        upcoming: "القادمة", search: "بحث", settings: "الإعدادات",
        watch: "متابعة الأسعار",
        saved: "المحفوظة",
      },
      searchPh: "ابحث بالعربي أو الإنجليزي (إلدن، فيفا، Zelda، Switch 2)...",
      close: "إغلاق",
      login: "تسجيل الدخول",
      sync: "تحديث الأسعار الآن",
      discoverTitle: "اكتشف",
      discoverSub: "تخفيضات مباشرة وأسعار مقارنة عبر 5 منصات — مرر جانبياً بين الرفوف.",
      seeAll: "عرض الكل",
      backHome: "العودة لاكتشف",
      back: "رجوع",
      bestPrice: "أرخص منصة حالياً",
      bestShort: "الأرخص",
      histLow: "أرخص سعر تاريخي",
      buyNow: "اشترِ الآن",
      buyNowSub: "السعر الحالي قريب جداً من أرخص سعر تاريخي مسجّل.",
      waitMore: "انتظر تخفيضًا أكبر",
      waitMoreSub: "سبق أن هبط سعر اللعبة أقل من السعر الحالي بشكل ملحوظ.",
      liveBadge: "مباشر",
      estBadge: "سعر استرشادي",
      lastUpdate: "آخر تحديث",
      fullPrice: "بدون تخفيض",
      notAvailable: "غير متوفرة",
      watchBtn: "نبّهني عند التخفيض",
      watchingBtn: "تحت المتابعة",
      addUpcoming: "أضف للمتابعة",
      upcomingAdded: "في قائمة المتابعة",
      liked: "إعجاب",
      saved: "حفظ",
      openStore: "فتح المتجر",
      claimFree: "احصل عليها مجاناً",
      endsOn: "ينتهي",
      startsOn: "تبدأ",
      upcomingFree: "قريباً",
      activeFree: "مجانية الآن",
      shareTitle: "مشاركة العرض",
      shareWa: "واتساب",
      shareX: "إكس",
      shareCopy: "نسخ الرابط",
      copied: "تم نسخ الرابط بنجاح",
      filterPlatform: "المنصة",
      filterGenre: "التصنيف",
      filterMinPrice: "أقل سعر (ر.س)",
      filterMaxPrice: "أعلى سعر (ر.س)",
      filterDiscount: "نسبة التخفيض",
      allLabel: "الكل",
      noDiscOption: "بدون تخفيض (0%)",
      sortDiscount: "أكبر خصم",
      sortPrice: "أقل سعر",
      sortRating: "أعلى تقييم",
      sortNewest: "الأحدث إصداراً",
      sortLikes: "الأكثر إعجاباً",
      shelves: {
        featured: ["أبرز الاختيارات الآن", "عناوين مميزة من PlayStation و Steam و Xbox و Switch 2"],
        freeNow: ["ألعاب مجانية الآن", "عروض Epic Games و PlayStation Plus مع تاريخ انتهاء كل عرض"],
        topDeals: ["أقوى التخفيضات اليوم", "أسعار مباشرة من Steam السعودي و CheapShark"],
        watchList: ["بدون تخفيض — أضفها للتنبيه", "ألعاب بالسعر الرسمي حالياً؛ فعّل التنبيه بالإيميل"],
        upcoming: ["الألعاب القادمة", "أقرب الألعاب المنتظرة مع حالة الإصدار"],
        ps: ["PlayStation Store", "حصريات PS5 وأقوى ألعاب المنصة"],
        sw2: ["Nintendo Switch 2 — الجيل الجديد", "مستقلة عن Switch الأصلي · دقة أعلى حتى 4K/120fps"],
        sw1: ["Nintendo Switch — الجيل الأصلي", "تعمل على Switch الأصلي و OLED و Lite"],
        steam: ["Steam (PC)", "أسعار حقيقية محدثة تلقائياً بالريال السعودي"],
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
        s2Title: "Nintendo Switch 2", s2Badge: "الجيل الجديد",
        s1Title: "Nintendo Switch (الأصلي / OLED / Lite)", s1Badge: "الجيل الأصلي",
        perf: "الأداء والدقة", perf2: "حتى 4K / 120fps", perf1: "1080p متصل / 720p محمول",
        screen: "الشاشة والتخزين", screen2: "7.9 بوصة · 256GB", screen1: "6.2–7 بوصة · 32–64GB",
        compat: "التوافق", compat2: "حصريات S2 + ألعاب Switch", compat1: "ألعاب Switch فقط",
      },
      compareAllTitle: "مقارنة السعر في كل المنصات",
      chartTitle: "تغيّر السعر مع الوقت",
      chartNoteReal: "سجل أسعار فعلي مرصود عبر التحديثات التلقائية + أرخص سعر تاريخي من CheapShark.",
      chartNoteEst: "مؤشر استرشادي مبني على السعر الرسمي وأرخص سعر تاريخي — يتراكم السجل الفعلي يومياً مع تحديثات GitHub Actions.",
      modalSpecs: "المواصفات والتوافق",
      genre: "التصنيف", release: "تاريخ الإصدار", age: "التقييم العمري", size: "حجم التحميل", res: "الدقة والإطارات", dev: "المطوّر",
      langs: "دعم العربية", langsYes: "يدعم العربية رسمياً", langsNo: "إنجليزية / لغات عالمية",
      compatLabel: "الأجهزة المتوافقة",
      saveGame: "حفظ في قائمتي", savedGame: "محفوظة في قائمتك",
      freePageTitle: "ألعاب مجانية الآن",
      freePageSub: "عروض مجانية مباشرة من Epic Games Store وقائمة PlayStation Plus مع موعد انتهاء كل عرض.",
      calPageTitle: "الألعاب القادمة",
      calPageSub: "أحدث الألعاب المعلنة مع حالة تاريخ الإصدار (مؤكد / تقديري / غير محدد).",
      watchPageTitle: "متابعة الأسعار",
      watchPageSub: "كل الألعاب والتخفيضات والإصدارات القادمة التي تتابعها في مكان واحد مع حالة التنبيه.",
      watchActiveSection: "تنبيهات الأسعار النشطة",
      watchUpcomingSection: "ألعاب قادمة تتابعها",
      watchFullPriceSection: "ألعاب بدون تخفيض — يمكنك إضافتها للتنبيه",
      alertModalTitle: "تفعيل تنبيه نزول السعر",
      alertEmail: "الإيميل",
      alertTarget: "نبّهني إذا نزل السعر إلى أو أقل من",
      alertContactEmail: "بريدك الإلكتروني",
            alertSaveBtn: "حفظ وتفعيل التنبيه",
      alertTestBtn: "إرسال تنبيه تجريبي الآن",
      alertRemoveBtn: "حذف التنبيه",
      alertSavedMsg: "تم حفظ التنبيه وإضافته لصفحة متابعة الأسعار",
      alertHintLocal: "للإرسال التلقائي 24/7 بدون إبقاء الصفحة مفتوحة: أضف رابط Worker أو أسرار GitHub Actions من الإعدادات.",
      savedTitle: "قائمتي المحفوظة",
      savedSubLocal: "محفوظة تلقائياً على جهازك — لا تحتاج إلى حساب أو تسجيل دخول.",
      savedStatCount: "المحفوظة", savedStatSavings: "إجمالي التوفير", savedStatAlerts: "تنبيهات نشطة",
      subSaved: "المحفوظة", subLiked: "الإعجابات", subAlerts: "تنبيهات الأسعار",
      emptyTitle: "لا توجد ألعاب هنا بعد",
      emptySub: "اضغط على أيقونة الحفظ أو جرس التنبيه على أي لعبة لإضافتها هنا.",
      footerLeft: "mo24ad — أسعار وتخفيضات الألعاب",
      footerRight: "الأسعار المباشرة من Steam السعودي و CheapShark و Epic Games. الأسعار غير المؤكدة تُوسم صراحةً بـ «سعر استرشادي».",
      pulse: (total, disc, full, liveN) => `${total} لعبة · ${disc} بتخفيض · ${full} بدون تخفيض · ${liveN} بسعر مباشر`,
      shots: ["الصورة الرسمية", "لقطة من اللعب 1", "لقطة من اللعب 2"],
      settingsTitle: "الإعدادات ومصادر التنبيه",
      setDark: "الوضع الداكن", setDarkDesc: "تصميم أسود عميق ومريح للعين",
      setLang: "لغة الموقع", setLangDesc: "التبديل الفوري بين العربية والإنجليزية",
      setCur: "العملة الافتراضية", setCurDesc: "تحويل جميع الأسعار في كل الرفوف",
      setArabic: "الألعاب الداعمة للعربية فقط", setArabicDesc: "تصفية القوائم لإظهار التعريب الرسمي فقط",
      setWorker: "رابط خدمة التنبيهات (Worker URL)",
      setWorkerDesc: "اختياري — لإرسال إيميلات حقيقية تلقائياً (المفاتيح السرية تبقى في الخادم فقط)",
      privacyBtn: "الأمان والخصوصية",
      privacyTitle: "الأمان وحماية بياناتك في mo24ad",
      privacyBody: `
        <div class="setting-card" style="margin-bottom:14px">
          <div class="setting-row"><div><div class="setting-label">1. تخزين محلي آمن بدون خادم تتبّع</div><div class="setting-desc">إيميلك وألعابك المحفوظة وتنبيهاتك تبقى داخل متصفحك فقط (localStorage) ولا تُرسل لأي طرف ثالث ولا تُحفظ في مستودع GitHub العام.</div></div></div>
          <div class="setting-row"><div><div class="setting-label">2. اتصال مشفّر بالكامل (HTTPS)</div><div class="setting-desc">جميع صفحات الموقع وطلبات الأسعار تعمل عبر بروتوكول HTTPS المشفّر.</div></div></div>
          <div class="setting-row"><div><div class="setting-label">3. بدون كلمات مرور أو مفاتيح سرية في المتصفح</div><div class="setting-desc">كود الموقع العام لا يحتوي على أي مفاتيح API؛ وعند ربط Worker للتنبيهات تبقى المفاتيح داخل Cloudflare Secrets فقط مع تأكيد اشتراك مزدوج (Double Opt-In) ورابط إلغاء فوري.</div></div></div>
        </div>`,
      setExport: "تصدير قائمة المفضلة والتنبيهات (JSON)", setExportBtn: "تصدير",
      setReset: "إعادة ضبط البيانات", setResetBtn: "إعادة ضبط",
      authLogin: "تسجيل الدخول", authSignup: "إنشاء حساب", authGoogle: "المتابعة باستخدام Google",
      authOr: "أو عبر البريد الإلكتروني", authName: "الاسم", authEmail: "البريد الإلكتروني",
      authPass: "كلمة المرور", authSubmitLogin: "دخول", authSubmitSignup: "إنشاء الحساب",
      authSignOut: "تسجيل الخروج",
      authNote: "نموذج حفظ محلي آمن في المتصفح (localStorage) — جاهز للربط الفعلي مع Google OAuth / Firebase.",
      noResults: "لم نجد نتائج مطابقة", resetFilters: "إعادة ضبط الفلاتر",
      daysLeft: (d) => (d <= 0 ? "ينتهي اليوم" : d === 1 ? "باقي يوم واحد" : `باقي ${d} أيام`),
      hoursLeft: (h) => (h <= 1 ? "باقي أقل من ساعة" : `باقي ${h} ساعة`),
    },
    en: {
      brand: "mo24ad",
      brandSub: "Game Deals",
      tabs: {
        home: "Discover",
        playstation: "PlayStation",
        nintendo: "Nintendo",
        steam: "Steam",
        xbox: "Xbox",
        free: "Free Games",
        upcoming: "Upcoming", search: "Search", settings: "Settings",
        watch: "Price Watch",
        saved: "Saved",
      },
      searchPh: "Search in Arabic or English (Elden, فيفا, Zelda, Switch 2)...",
      close: "Close",
      login: "Sign In",
      sync: "Refresh Prices",
      discoverTitle: "Discover",
      discoverSub: "Live prices & side-by-side comparison across 5 platforms — swipe through shelves.",
      seeAll: "See All",
      backHome: "Back to Discover",
      back: "Back",
      bestPrice: "Cheapest Now",
      bestShort: "Best",
      histLow: "Historical Low",
      buyNow: "Buy Now",
      buyNowSub: "Current price is close to the lowest recorded price.",
      waitMore: "Wait for a Bigger Drop",
      waitMoreSub: "This game has previously dropped noticeably below today's price.",
      liveBadge: "Live",
      estBadge: "Indicative Price",
      lastUpdate: "Last updated",
      fullPrice: "Full Price",
      notAvailable: "Unavailable",
      watchBtn: "Alert on Sale",
      watchingBtn: "Watching",
      addUpcoming: "Track Release",
      upcomingAdded: "Tracked",
      liked: "Like",
      saved: "Save",
      openStore: "Open Store",
      claimFree: "Claim Free",
      endsOn: "Ends",
      startsOn: "Starts",
      upcomingFree: "Upcoming",
      activeFree: "Free Now",
      shareTitle: "Share Deal",
      shareWa: "WhatsApp",
      shareX: "X",
      shareCopy: "Copy Link",
      copied: "Link copied to clipboard",
      filterPlatform: "Platform",
      filterGenre: "Genre",
      filterMinPrice: "Min Price (SAR)",
      filterMaxPrice: "Max Price (SAR)",
      filterDiscount: "Discount %",
      allLabel: "All",
      noDiscOption: "No Discount (0%)",
      sortDiscount: "Biggest Discount",
      sortPrice: "Lowest Price",
      sortRating: "Top Rated",
      sortNewest: "Newest",
      sortLikes: "Most Liked",
      shelves: {
        featured: ["Featured Now", "Handpicked spotlights from PlayStation, Steam, Xbox & Switch 2"],
        freeNow: ["Free Games Now", "Epic Games & PlayStation Plus offers with exact expiry dates"],
        topDeals: ["Top Deals Today", "Live prices from Steam SA and CheapShark"],
        watchList: ["Full Price — Watch for Drops", "Set an Email alert for the day a sale drops"],
        upcoming: ["Upcoming Games", "Announced releases with confirmed & estimated dates"],
        ps: ["PlayStation Store", "PS5 exclusives and top console hits"],
        sw2: ["Nintendo Switch 2 — Next Gen", "Separate from original Switch · up to 4K/120fps"],
        sw1: ["Nintendo Switch — Original", "Works on original Switch, OLED & Lite"],
        steam: ["Steam (PC)", "Live prices auto-updated in Saudi Riyal (SAR)"],
        xbox: ["Xbox Store", "Series X|S and Xbox One catalog"],
        newest: ["New Arrivals", "Latest releases added to the catalog"],
        genres: ["Browse by Category", "Jump straight into your favorite genre"],
      },
      ninTitle: "Nintendo Games — Separated So You Know the Difference",
      ninSub: "Switch 2 sits in its own shelf separate from original Switch on the same page.",
      ninBoth: "Show Both Separately", ninS2: "Switch 2 Only", ninS1: "Original Switch Only",
      ninSpecs: {
        s2Title: "Nintendo Switch 2", s2Badge: "Next Gen",
        s1Title: "Nintendo Switch (Original / OLED / Lite)", s1Badge: "Original Gen",
        perf: "Performance", perf2: "Up to 4K / 120fps", perf1: "1080p Docked / 720p Handheld",
        screen: "Display & Storage", screen2: "7.9\" 1080p · 256GB", screen1: "6.2–7\" · 32–64GB",
        compat: "Compatibility", compat2: "S2 Exclusives + Switch library", compat1: "Switch games only",
      },
      compareAllTitle: "Side-by-Side Platform Prices",
      chartTitle: "Price History Over Time",
      chartNoteReal: "Observed price history from automated refreshes + CheapShark historical low.",
      chartNoteEst: "Indicative curve anchored to retail & historical low — real snapshots accumulate daily via GitHub Actions.",
      modalSpecs: "Specifications & Compatibility",
      genre: "Genre", release: "Release Date", age: "Age Rating", size: "Download Size", res: "Resolution / FPS", dev: "Developer",
      langs: "Arabic Support", langsYes: "Official Arabic supported", langsNo: "English / Global languages",
      compatLabel: "Compatible Platforms",
      saveGame: "Save to Library", savedGame: "Saved",
      freePageTitle: "Free Games Now",
      freePageSub: "Live freebies from Epic Games Store and PlayStation Plus with end dates.",
      calPageTitle: "Upcoming Games",
      calPageSub: "Announced upcoming titles with confirmed, estimated, or TBA release status.",
      watchPageTitle: "Price Watch",
      watchPageSub: "Every game and upcoming release you're tracking, with alert status and delivery channel.",
      watchActiveSection: "Active Price Alerts",
      watchUpcomingSection: "Tracked Upcoming Releases",
      watchFullPriceSection: "Full-Price Games — Add an Alert",
      alertModalTitle: "Set Price-Drop Alert",
      alertEmail: "Email",
      alertTarget: "Alert me when price drops to or below",
      alertContactEmail: "Your Email Address",
            alertSaveBtn: "Save & Activate Alert",
      alertTestBtn: "Send Test Alert Now",
      alertRemoveBtn: "Remove Alert",
      alertSavedMsg: "Alert saved and added to Price Watch",
      alertHintLocal: "For 24/7 automated delivery while closed: configure a Worker URL or GitHub Actions secrets in Settings.",
      savedTitle: "Saved Library",
      savedSubLocal: "Saved automatically on your device — no sign-in required.",
      savedStatCount: "Saved Games", savedStatSavings: "Total Savings", savedStatAlerts: "Active Alerts",
      subSaved: "Saved", subLiked: "Liked", subAlerts: "Price Alerts",
      emptyTitle: "Nothing here yet",
      emptySub: "Tap the bookmark or alert bell on any game to track it here.",
      footerLeft: "mo24ad — Game Deals",
      footerRight: "Live prices via Steam SA, CheapShark & Epic Games. Unverified store prices are clearly labeled 'Indicative Price'.",
      pulse: (total, disc, full, liveN) => `${total} games · ${disc} on sale · ${full} full price · ${liveN} live verified`,
      shots: ["Official Cover", "Gameplay Shot 1", "Gameplay Shot 2"],
      settingsTitle: "Settings & Alert Delivery",
      setDark: "Dark Mode", setDarkDesc: "Deep space black theme",
      setLang: "Site Language", setLangDesc: "Instant Arabic / English switching",
      setCur: "Default Currency", setCurDesc: "Converts every price across all shelves",
      setArabic: "Arabic-supported games only", setArabicDesc: "Show only games with Arabic localization",
      setWorker: "Alert Worker URL (optional)",
      setWorkerDesc: "For real 24/7 Email delivery (secrets stay server-side only)",
      privacyBtn: "Security & Privacy",
      privacyTitle: "Security & Privacy on mo24ad",
      privacyBody: `
        <div class="setting-card" style="margin-bottom:14px">
          <div class="setting-row"><div><div class="setting-label">1. Local-First Storage</div><div class="setting-desc">Your email, saved games, and alerts stay strictly in your browser (localStorage) and are never uploaded to our public GitHub repo or third-party trackers.</div></div></div>
          <div class="setting-row"><div><div class="setting-label">2. Encrypted Transport (HTTPS)</div><div class="setting-desc">All pages and price requests are served over HTTPS.</div></div></div>
          <div class="setting-row"><div><div class="setting-label">3. Zero Browser Secrets & Double Opt-In</div><div class="setting-desc">No secret API tokens live in client JS. When using the Alert Worker, tokens stay in Cloudflare Secrets with signed Double Opt-In and one-click unsubscribe.</div></div></div>
        </div>`,
      setExport: "Export Saved & Alerts (JSON)", setExportBtn: "Export",
      setReset: "Reset Local Data", setResetBtn: "Reset",
      authLogin: "Sign In", authSignup: "Create Account", authGoogle: "Continue with Google",
      authOr: "Or with email", authName: "Name", authEmail: "Email",
      authPass: "Password", authSubmitLogin: "Sign In", authSubmitSignup: "Sign Up",
      authSignOut: "Sign Out",
      authNote: "Safe local demo (localStorage) — ready for Firebase / Google OAuth.",
      noResults: "No matching games found", resetFilters: "Reset Filters",
      daysLeft: (d) => (d <= 0 ? "Ends today" : d === 1 ? "1 day left" : `${d} days left`),
      hoursLeft: (h) => (h <= 1 ? "<1 hr left" : `${h} hrs left`),
    },
  };

  const DEFAULT_STATE = {
    user: null,
    likes: ["elden-ring", "hades-ii", "zelda-totk"],
    saved: ["cyberpunk-2077", "mario-kart-world", "dark-souls-3"],
    // alerts: { [gameId]: { targetSAR, channel: 'email'|'telegram', contact, createdAt } }
    alerts: {
      "mario-kart-world": { targetSAR: 240, channel: "email", contact: "", createdAt: "2026-12-24" },
      "dark-souls-3": { targetSAR: 220, channel: "telegram", contact: "", createdAt: "2026-12-24" },
    },
    upcomingWatch: ["up-fable", "up-duskbloods"],
    settings: {
      theme: "light",
      lang: "ar",
      region: "SA",
      currency: "SAR",
      arabicOnly: false,
      workerUrl: "",
    },
  };

  function migrateAlerts(rawAlerts) {
    const out = {};
    if (!rawAlerts || typeof rawAlerts !== "object") return out;
    for (const [gid, val] of Object.entries(rawAlerts)) {
      if (typeof val === "number") {
        out[gid] = { targetSAR: val, channel: "email", contact: "", createdAt: new Date().toISOString().slice(0, 10) };
      } else if (val && typeof val === "object") {
        out[gid] = {
          targetSAR: Number(val.targetSAR || 100),
          channel: val.channel === "telegram" ? "telegram" : "email",
          contact: val.contact || "",
          createdAt: val.createdAt || new Date().toISOString().slice(0, 10),
        };
      }
    }
    return out;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const p = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...p,
        settings: { ...DEFAULT_STATE.settings, ...(p.settings || {}), currency: p.settings?.currency || "SAR" },
        likes: Array.isArray(p.likes) ? p.likes : DEFAULT_STATE.likes,
        saved: Array.isArray(p.saved) ? p.saved : DEFAULT_STATE.saved,
        upcomingWatch: Array.isArray(p.upcomingWatch) ? p.upcomingWatch : DEFAULT_STATE.upcomingWatch,
        alerts: migrateAlerts(p.alerts),
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function clone(o) {
    return typeof structuredClone === "function" ? structuredClone(o) : JSON.parse(JSON.stringify(o));
  }

  let state = loadState();
  let games = clone(window.GAMES_DATA || []);
  let liveData = null; // loaded from live-data.json
  let epicFreeGames = [];
  let rawgUpcoming = [];
  let globalUpdatedAt = null;

  // Routing & filter state
  let activeTab = "home";
  let selectedStore = "all";
  let storeSubTab = "all"; // all | deals | subs
  let upStatusFilter = "all";
  let upPlatFilter = "all";
  let globalSearchResults = [];
  let globalSearchLoading = false;
  let globalSearchError = null;
  let globalSearchLastQ = ""; // home | playstation | nintendo | steam | xbox | free | calendar | watch | saved | catalog | game
  let activeGameId = null;
  let activeShotIdx = 0;
  let activeMediaMode = "images"; // images | videos
  let activeClipIdx = 0;
  let activeGenre = "all";
  let filterPlatform = "all";
  let filterMinPrice = "";
  let filterMaxPrice = "";
  let filterMinDisc = "all"; // all | 10 | 25 | 50 | 70 | 0
  let sortBy = "discount";
  let searchQuery = "";
  let nintendoFilter = "both";
  let savedSubTab = "saved";

  // Alert & Auth modal state
  let alertTargetGameId = null;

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
    if (window.EMBEDDED_IMAGES && window.EMBEDDED_IMAGES[game.slug]) return window.EMBEDDED_IMAGES[game.slug].length;
    return Math.max(1, game.shotsCount || 1);
  }

  function formatPrice(sar) {
    const c = window.CURRENCIES[state.settings.currency] || window.CURRENCIES.SAR;
    const rawVal = Number(sar) * c.rate;
    const val = rawVal < 10 ? rawVal.toFixed(1) : Math.round(rawVal);
    const sym = isAr() ? c.symbolAr : c.symbolEn;
    return c.prefix ? `${sym}${val}` : `${val} ${sym}`;
  }

  function formatUpdatedTime(iso) {
    if (!iso) return isAr() ? "غير محدث بعد" : "Not synced yet";
    if (window.formatGregorianDate) return window.formatGregorianDate(iso, state.settings.lang, true);
    return iso;
  }

  function formatDateShort(iso) {
    if (!iso) return isAr() ? "غير محدد" : "TBA";
    if (window.formatGregorianDate) return window.formatGregorianDate(iso, state.settings.lang, false);
    return iso;
  }

  function getCountdownLabel(endIso) {
    if (!endIso) return "";
    const diffMs = new Date(endIso).getTime() - Date.now();
    if (diffMs <= 0) return isAr() ? "منتهي" : "Ended";
    const hrs = Math.floor(diffMs / 3600000);
    if (hrs < 48) return t().hoursLeft(hrs);
    return t().daysLeft(Math.ceil(hrs / 24));
  }

  function getGameUrl(id) {
    return `${SITE_URL}#/game/${id}`;
  }

  function getLiveEntry(game) {
    return liveData?.games?.[game.id] || null;
  }

  function isGameLiveVerified(game) {
    return game.offers.some((o) => o.verified);
  }

  function getBestOffer(game, storeFilter = null) {
    const pool = storeFilter ? game.offers.filter((o) => o.store === storeFilter) : game.offers;
    if (!pool.length) return null;
    return pool.reduce((b, x) => (x.price < b.price ? x : b), pool[0]);
  }

  function getMaxDiscount(game, storeFilter = null) {
    const pool = storeFilter ? game.offers.filter((o) => o.store === storeFilter) : game.offers;
    return pool.length ? Math.max(...pool.map((o) => o.discount || 0)) : 0;
  }

  function getHistoricalLow(game) {
    const live = getLiveEntry(game);
    const best = getBestOffer(game);
    if (live?.historicalLowSAR && live.historicalLowSAR > 0) {
      return {
        price: Math.min(live.historicalLowSAR, best ? best.price : live.historicalLowSAR),
        date: live.historicalLowDate || null,
        real: true,
        source: "CheapShark",
      };
    }
    const maxOrig = Math.max(...game.offers.map((o) => o.original));
    const estLow = best.discount > 0 ? best.price : Math.round(maxOrig * 0.72);
    return { price: estLow, date: null, real: false, source: isAr() ? "استرشادي" : "Indicative" };
  }

  function getBuyVerdict(game) {
    const best = getBestOffer(game);
    const low = getHistoricalLow(game);
    if (!best) return { buy: false, title: t().waitMore, sub: t().waitMoreSub };
    const ratio = best.price / Math.max(1, low.price);
    const buy = best.discount >= 40 || (best.discount > 0 && ratio <= 1.15);
    return {
      buy,
      title: buy ? t().buyNow : t().waitMore,
      sub: buy ? t().buyNowSub : t().waitMoreSub,
    };
  }

  function getPriceHistorySeries(game) {
    const live = getLiveEntry(game);
    const best = getBestOffer(game);
    const low = getHistoricalLow(game);
    const baseOrig = Math.max(...game.offers.map((o) => o.original));
    const realPts = Array.isArray(live?.history) ? live.history.filter((p) => p && typeof p.p === "number") : [];

    if (realPts.length >= 4) {
      return { points: realPts, real: true };
    }

    // Build honest anchor curve combining retail, historical low & latest real snapshot
    const curDate = (live?.updatedAt || new Date().toISOString()).slice(0, 10);
    const lowDate = low.date || "2026-06-15";
    const series = [
      { d: isAr() ? "قبل 6 أشهر" : "6 mo ago", p: baseOrig },
      { d: isAr() ? "قبل 4 أشهر" : "4 mo ago", p: Math.round(baseOrig * (best.discount > 0 ? 0.85 : 1.0)) },
      { d: lowDate, p: Math.round(low.price) },
      { d: isAr() ? "قبل شهر" : "1 mo ago", p: Math.round(baseOrig * (best.discount >= 40 ? 0.75 : 0.95)) },
      { d: curDate, p: Math.round(best.price) },
    ];
    return { points: series, real: false };
  }

  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const c = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity 0.2s"; setTimeout(() => el.remove(), 220); }, 3200);
  }

  // ==================== MERGE LIVE DATA (Steam SA + CheapShark + Epic) ====================
  function mergeLiveData(data) {
    if (!data || !data.games) return;
    liveData = data;
    globalUpdatedAt = data.updatedAt || null;
    if (Array.isArray(data.epicFree) && data.epicFree.length) {
      epicFreeGames = data.epicFree;
    }
    if (Array.isArray(data.rawgUpcoming)) {
      rawgUpcoming = data.rawgUpcoming;
    }

    const newlyDropped = [];
    games.forEach((g) => {
      const entry = data.games[g.id];
      const prevBest = getBestOffer(g)?.price;
      g.updatedAt = entry?.updatedAt || globalUpdatedAt;
      // Default all existing offers to indicative unless live-verified
      g.offers.forEach((o) => { if (typeof o.verified !== "boolean") o.verified = false; });

      if (entry?.steam) {
        const sp = entry.steam;
        const stOffer = g.offers.find((o) => o.store === "steam");
        if (stOffer) {
          stOffer.price = Math.round(sp.price);
          stOffer.original = Math.round(sp.original);
          stOffer.discount = Number(sp.discount || 0);
          stOffer.verified = true;
          stOffer.source = "Steam SA";
          stOffer.updatedAt = sp.updatedAt || entry.updatedAt;
          stOffer.url = sp.url;
        }
      }
      if (entry?.cheapsharkBest) {
        const cs = entry.cheapsharkBest;
        const existingCs = g.offers.find((o) => o.store === "cheapshark");
        const obj = {
          store: "cheapshark",
          edition: "Best PC Key (CheapShark)",
          editionAr: "أفضل عرض PC (CheapShark)",
          price: Math.round(cs.priceSAR),
          original: Math.round(cs.originalSAR || cs.priceSAR),
          discount: Number(cs.discount || 0),
          verified: true,
          source: "CheapShark",
          updatedAt: cs.updatedAt || entry.updatedAt,
          url: cs.dealURL,
        };
        if (existingCs) Object.assign(existingCs, obj);
        else g.offers.push(obj);
      }

      // Check real price drop against user's active alerts (and update baseline to prevent duplicate alerts)
      const al = state.alerts[g.id];
      const newBest = getBestOffer(g)?.price;
      const baseline = al?.lastNotifiedPrice ?? al?.baselineSAR ?? prevBest;
      if (al && newBest && newBest <= al.targetSAR && baseline && newBest < baseline) {
        newlyDropped.push({ game: g, oldP: baseline, newP: newBest, alert: al });
        al.lastNotifiedPrice = newBest;
        al.baselineSAR = newBest;
      }
    });

    if (newlyDropped.length) {
      saveState();
      newlyDropped.forEach((d) => {
        const msg = isAr()
          ? `🔔 نزل سعر ${d.game.title} من ${formatPrice(d.oldP)} إلى ${formatPrice(d.newP)}!`
          : `🔔 ${d.game.title} dropped from ${formatPrice(d.oldP)} to ${formatPrice(d.newP)}!`;
        showToast(msg);
      });
    }
  }

  async function fetchLiveDataJson(showFeedback = false) {
    try {
      const r = await fetch(`./live-data.json?t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const d = await r.json();
      mergeLiveData(d);
      if (showFeedback) {
        showToast(isAr() ? `تم تحديث الأسعار المباشرة (${formatUpdatedTime(d.updatedAt)})` : `Live prices refreshed (${formatUpdatedTime(d.updatedAt)})`);
      }
      renderMain();
    } catch {
      if (showFeedback) {
        showToast(isAr() ? "تعذّر جلب live-data.json — تعرض الآن أسعار استرشادية." : "Could not fetch live-data.json — showing indicative prices.");
      }
    }
  }

  // On-demand single-game live CheapShark check (zero CORS issue!)
  async function refreshSingleGameCheapShark(game) {
    try {
      const q = encodeURIComponent(game.title);
      const r = await fetch(`https://www.cheapshark.com/api/1.0/games?title=${q}&limit=1`);
      if (!r.ok) return;
      const rows = await r.json();
      if (!Array.isArray(rows) || !rows.length) return;
      const csId = rows[0].gameID;
      const dRes = await fetch(`https://www.cheapshark.com/api/1.0/games?id=${csId}`);
      if (!dRes.ok) return;
      const info = await dRes.json();
      const deals = info.deals || [];
      if (!liveData) liveData = { updatedAt: new Date().toISOString(), games: {} };
      if (!liveData.games[game.id]) liveData.games[game.id] = {};
      const entry = liveData.games[game.id];
      const lowUsd = Number(info.cheapestPriceEver?.price || 0);
      if (lowUsd > 0) {
        entry.historicalLowSAR = Math.round(lowUsd * 3.75);
        entry.historicalLowUSD = lowUsd;
        if (info.cheapestPriceEver?.date) {
          entry.historicalLowDate = new Date(Number(info.cheapestPriceEver.date) * 1000).toISOString().slice(0, 10);
        }
      }
      if (deals.length) {
        const d0 = deals.reduce((a, b) => (Number(a.price) < Number(b.price) ? a : b));
        entry.cheapsharkBest = {
          priceSAR: Math.round(Number(d0.price) * 3.75),
          originalSAR: Math.round(Number(d0.retailPrice) * 3.75),
          discount: Math.round(Number(d0.savings || 0)),
          dealURL: `https://www.cheapshark.com/redirect?dealID=${d0.dealID}`,
          verified: true,
          updatedAt: new Date().toISOString(),
        };
        mergeLiveData(liveData);
        if (activeTab === "game" && activeGameId === game.id) renderMain();
      }
    } catch { /* silent fallback to indicative */ }
  }

  // ==================== SVG ICONS ====================
  const ICONS = {
    heart: (f) => `<svg width="14" height="14" viewBox="0 0 24 24" fill="${f ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    bookmark: (f) => `<svg width="14" height="14" viewBox="0 0 24 24" fill="${f ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    bell: (f) => `<svg width="13" height="13" viewBox="0 0 24 24" fill="${f ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    refresh: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>`,
    google: `<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`,
  };

  const STORE_META_EXT = {
    ...window.STORE_META,
    cheapshark: { name: "CheapShark", full: "CheapShark (PC Key)", colorVar: "#FF7A00" },
  };
  function storeMeta(k) { return STORE_META_EXT[k] || { name: k, full: k, colorVar: "var(--accent)" }; }

  // ==================== CHROME & HASH ROUTING ====================
  function navigateTo(hashPath) {
    window.location.hash = hashPath;
  }

  function applyRouteFromHash() {
    const h = (window.location.hash || "").replace(/^#\/?/, "");
    if (!h || h === "home") { activeTab = "home"; activeGameId = null; }
    else if (h.startsWith("game/")) {
      const id = decodeURIComponent(h.slice(5));
      if (games.some((g) => g.id === id)) {
        activeTab = "game";
        activeGameId = id;
        activeShotIdx = 0;
        activeMediaMode = "images";
        activeClipIdx = 0;
        const g = games.find((x) => x.id === id);
        if (g && g.offers.some((o) => o.store === "steam") && !getLiveEntry(g)?.cheapsharkBest) {
          refreshSingleGameCheapShark(g);
        }
      } else { activeTab = "home"; activeGameId = null; }
    } else if (["playstation", "nintendo", "steam", "xbox", "free", "upcoming", "watch", "saved", "catalog", "search"].includes(h)) {
      activeTab = h; activeGameId = null;
    } else { activeTab = "home"; activeGameId = null; }
    renderMain();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function syncChrome() {
    const tr = t();
    document.documentElement.lang = state.settings.lang;
    document.documentElement.dir = isAr() ? "rtl" : "ltr";
    document.documentElement.setAttribute("data-theme", state.settings.theme);
    const activeG = activeTab === "game" ? games.find((x) => x.id === activeGameId) : null;
    document.title = activeG ? `${activeG.title} — ${tr.brand}` : `${tr.brand} — ${tr.brandSub}`;

    document.getElementById("brandTitle").textContent = tr.brand;
    document.getElementById("brandSub").textContent = tr.brandSub;
    document.getElementById("globalSearch").placeholder = tr.searchPh;
    document.getElementById("searchClearBtn").textContent = tr.close;
    document.getElementById("topSyncBtn").innerHTML = `${ICONS.refresh}<span>${tr.sync}</span>`;
    document.getElementById("themeToggleBtn").innerHTML = state.settings.theme === "dark" ? ICONS.sun : ICONS.moon;
    document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.settings.lang));

    const regions = window.REGION_STORES || {};
    document.getElementById("topCurrencySelect").innerHTML = Object.entries(regions)
      .map(([code, info]) => `<option value="${code}" ${(state.settings.region || "SA") === code ? "selected" : ""}>${info.flag} ${isAr() ? info.labelAr : info.labelEn}</option>`)
      .join("");

    const discN = games.filter((g) => getMaxDiscount(g) > 0).length;
    const liveN = games.filter((g) => isGameLiveVerified(g)).length;
    document.getElementById("catalogPulse").innerHTML = `<span class="pulse-dot"></span><span class="num-rtl">${tr.pulse(games.length, discN, games.length - discN, liveN)}</span>`;

    const watchCount = Object.keys(state.alerts).length + state.upcomingWatch.length;
    const dockItems = [
      { id: "home", label: tr.tabs.home, icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>` },
      { id: "free", label: tr.tabs.free, icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>` },
      { id: "upcoming", label: tr.tabs.upcoming, icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>` },
      { id: "watch", label: tr.tabs.watch, badge: watchCount, icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>` },
      { id: "search", label: tr.tabs.search, icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>` },
      { id: "settings", label: tr.tabs.settings, isAction: true, icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>` },
    ];
    const dockEl = document.getElementById("appleDock");
    if (dockEl) {
      dockEl.innerHTML = dockItems.map((it) => `
        <button type="button" class="dock-item ${activeTab === it.id ? "active" : ""}" ${it.isAction ? `id="dockSettingsBtn"` : `data-route="${it.id}"`}>
          ${it.icon}
          ${it.badge ? `<span class="dock-badge num">${it.badge}</span>` : ""}
          <span class="dock-label">${it.label}</span>
        </button>
      `).join("");
    }

    const stores = [
      { id: "all", label: tr.allLabel, color: "var(--ink)" },
      { id: "playstation", label: "PlayStation", color: "var(--st-ps)" },
      { id: "switch2", label: "Switch 2", color: "var(--st-sw2)" },
      { id: "switch1", label: "Nintendo Switch", color: "var(--st-sw1)" },
      { id: "steam", label: "Steam (PC)", color: "var(--st-steam)" },
      { id: "xbox", label: "Xbox", color: "var(--st-xbox)" },
    ];
    const swEl = document.getElementById("storeSwitcherBar");
    if (swEl) {
      swEl.style.display = activeTab === "game" ? "none" : "block";
      swEl.innerHTML = `<div class="store-switcher-bar">${stores.map((st) => `
        <button type="button" class="store-switch-pill ${selectedStore === st.id ? "active" : ""}" data-switch-store="${st.id}">
          ${st.id !== "all" ? `<span class="store-dot" style="background:${st.color}"></span>` : ""}
          <span>${st.label}</span>
        </button>
      `).join("")}</div>`;
      swEl.querySelectorAll("[data-switch-store]").forEach((b) => b.addEventListener("click", () => {
        selectedStore = b.dataset.switchStore;
        if (selectedStore === "switch2" || selectedStore === "switch1") {
          nintendoFilter = selectedStore;
          navigateTo("nintendo");
        } else if (["playstation", "steam", "xbox"].includes(selectedStore)) {
          navigateTo(selectedStore);
        } else {
          navigateTo("home");
        }
      }));
    }

    document.getElementById("footerInner").innerHTML = `
      <div>
        <strong style="color:var(--ink)">${tr.footerLeft}</strong>
        <p style="margin-top:3px">PlayStation · Nintendo Switch 2 · Nintendo Switch · Steam · Xbox · Epic Games</p>
        <button type="button" class="btn-ghost" id="footerPrivacyBtn" style="padding:0;height:auto;margin-top:5px">${tr.privacyBtn}</button>
      </div>
      <div style="max-width:540px">${tr.footerRight}</div>
    `;
    const fpb = document.getElementById("footerPrivacyBtn");
    if (fpb) fpb.addEventListener("click", openPrivacyModal);
  }

  // ==================== BILINGUAL FUZZY SEARCH ====================
  function matchesSearch(game, qRaw) {
    const q = (qRaw || "").trim().toLowerCase();
    if (!q) return true;
    const aliases = (window.SEARCH_ALIASES?.[game.id] || []).join(" ");
    const gLabelAr = window.GENRE_LABELS[game.genre]?.ar || "";
    const gLabelEn = window.GENRE_LABELS[game.genre]?.en || "";
    const hay = `${game.title} ${game.titleAr} ${game.developer} ${gLabelAr} ${gLabelEn} ${game.compatibility.join(" ")} ${aliases}`.toLowerCase();
    return q.split(/\s+/).every((tok) => hay.includes(tok));
  }

  // ==================== CARDS & SHARE BAR ====================
  function renderShareButtons(game) {
    const tr = t();
    const best = getBestOffer(game);
    const url = getGameUrl(game.id);
    const text = isAr()
      ? `${game.title} (${game.titleAr}) — ${best.discount > 0 ? `خصم -${best.discount}%` : tr.fullPrice} · السعر ${formatPrice(best.price)} عبر ${storeMeta(best.store).name} على mo24ad:`
      : `${game.title} — ${best.discount > 0 ? `-${best.discount}% off` : tr.fullPrice} · ${formatPrice(best.price)} on ${storeMeta(best.store).name} via mo24ad:`;
    const waHref = `https://wa.me/?text=${encodeURIComponent(text + "\n" + url)}`;
    const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    return `
      <div class="share-row">
        <a class="share-btn wa" href="${waHref}" target="_blank" rel="noopener noreferrer">${tr.shareWa}</a>
        <a class="share-btn x" href="${xHref}" target="_blank" rel="noopener noreferrer">${tr.shareX}</a>
        <button type="button" class="share-btn" data-copy-url="${esc(url)}">${tr.shareCopy}</button>
      </div>
    `;
  }

  function renderFeaturedCard(game, kicker) {
    const tr = t();
    const best = getBestOffer(game);
    const hasDisc = best.discount > 0;
    const isLive = best.verified;
    return `
      <article class="featured-card" data-open-game="${game.id}">
        <span class="featured-kicker">${esc(kicker)}</span>
        <div class="featured-title-top">${esc(game.title)}</div>
        <div class="featured-sub-top">${esc(isAr() ? game.titleAr : game.developer)} · ${esc(window.GENRE_LABELS[game.genre][isAr() ? "ar" : "en"])}</div>
        <div class="${game.portrait ? "featured-art portrait" : "featured-art"}">
          ${game.portrait ? `<img class="bg-blur" src="${getImg(game.slug, 0)}" alt="" aria-hidden="true" loading="lazy" />` : ""}
          <img class="fg-art" src="${getImg(game.slug, 0)}" alt="${esc(game.title)}" loading="lazy" />
          <div class="featured-overlay">
            <span class="feat-price-pill">
              ${hasDisc ? `<strong class="num" style="color:#30D158">-${best.discount}%</strong>` : `<span style="opacity:.85">${tr.fullPrice}</span>`}
              <strong class="num-rtl">${formatPrice(best.price)}</strong>
              ${hasDisc ? `<span class="num-rtl" style="opacity:.65;text-decoration:line-through;font-size:11.5px">${formatPrice(best.original)}</span>` : ""}
            </span>
            <span class="src-badge ${isLive ? "live" : "est"} dot">${isLive ? tr.liveBadge : tr.estBadge}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderPodCard(game, { focusStore = null, portraitTile = false, showWatchBtn = false } = {}) {
    const tr = t();
    const best = getBestOffer(game, focusStore);
    if (!best) return "";
    const meta = storeMeta(best.store);
    const isLiked = state.likes.includes(game.id);
    const isSaved = state.saved.includes(game.id);
    const isAlerted = game.id in state.alerts;
    const usePortrait = portraitTile || game.portrait;
    const hasDisc = best.discount > 0;
    const isLive = !!best.verified;
    const updStr = best.updatedAt || game.updatedAt || globalUpdatedAt;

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
            <button type="button" class="glass-icon-btn ${isAlerted ? "alerted" : ""}" data-open-alert="${game.id}" title="${isAlerted ? tr.watchingBtn : tr.watchBtn}">${ICONS.bell(isAlerted)}</button>
            <button type="button" class="glass-icon-btn ${isLiked ? "liked" : ""}" data-like="${game.id}" title="${tr.liked}">${ICONS.heart(isLiked)}</button>
            <button type="button" class="glass-icon-btn ${isSaved ? "saved" : ""}" data-save="${game.id}" title="${tr.saved}">${ICONS.bookmark(isSaved)}</button>
          </div>
        </div>
        <div class="pod-info">
          <div class="pod-title" title="${esc(game.title)}">${esc(game.title)}</div>
          <div class="pod-meta">${esc(isAr() ? game.titleAr : window.GENRE_LABELS[game.genre].en)} · ★ <span class="num">${game.criticScore}</span></div>
          <div class="pod-price-row">
            <div>
              <span class="pod-price ${hasDisc ? "discounted" : ""} num-rtl">${formatPrice(best.price)}</span>
              ${hasDisc ? `<span class="pod-price-old num-rtl">${formatPrice(best.original)}</span>` : ""}
            </div>
            <span class="pod-store-dot-pill"><span class="store-dot" style="background:${meta.colorVar}"></span>${meta.name}</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-top:2px">
            <span class="src-badge ${isLive ? "live" : "est"} dot">${isLive ? tr.liveBadge : tr.estBadge}</span>
            <span class="updated-meta num-rtl">${updStr ? formatUpdatedTime(updStr) : ""}</span>
          </div>
          ${showWatchBtn ? `<button type="button" class="watch-cta-btn ${isAlerted ? "active" : ""}" data-open-alert="${game.id}">${ICONS.bell(isAlerted)}<span>${isAlerted ? tr.watchingBtn : tr.watchBtn}</span></button>` : ""}
        </div>
      </article>
    `;
  }

  function renderFreeCard(item) {
    const tr = t();
    const isUpcoming = item.status === "upcoming";
    const isEpic = item.platform === "epic";
    const label = isEpic ? "Epic Games" : `PS Plus · ${item.tier || "Essential+"}`;
    const countdown = getCountdownLabel(isUpcoming ? item.startDate : item.endDate);
    return `
      <article class="free-card">
        <div class="free-art">
          ${item.image ? `<img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" />` : `<div class="free-art-fallback">${esc(item.title)}</div>`}
          <div class="media-badges">
            <span class="badge ${isUpcoming ? "badge-watch" : "badge-discount"}">${isUpcoming ? tr.upcomingFree : tr.activeFree}</span>
          </div>
        </div>
        <div class="free-body">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
            <span style="font-size:11.5px;font-weight:700;color:var(--accent)">${esc(label)}</span>
            <span class="src-badge ${item.verified ? "live" : "est"} dot">${item.verified ? tr.liveBadge : tr.estBadge}</span>
          </div>
          <div class="free-title">${esc(isAr() && item.titleAr ? item.titleAr : item.title)}</div>
          ${item.noteAr ? `<p class="free-note">${esc(isAr() ? item.noteAr : item.noteEn)}</p>` : ""}
          <span class="free-expiry num-rtl">${isUpcoming ? tr.startsOn : tr.endsOn}: ${formatDateShort(isUpcoming ? item.startDate : item.endDate)} · ${countdown}</span>
          <div class="free-footer">
            <a class="btn-primary" style="height:32px;font-size:12px;text-decoration:none;flex:1" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${tr.claimFree}</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderCalendarCard(item) {
    const tr = t();
    const isTracked = state.upcomingWatch.includes(item.id);
    return `
      <article class="cal-card">
        <div class="cal-top">
          <div>
            <div class="cal-title">${esc(item.title)}</div>
            <div style="font-size:12px;color:var(--ink-secondary)">${esc(isAr() ? item.titleAr : item.genre)}</div>
          </div>
          <span class="cal-date-pill num-rtl">${formatDateShort(item.releaseDate)}</span>
        </div>
        ${item.summaryAr ? `<p class="cal-desc">${esc(isAr() ? item.summaryAr : item.summaryEn)}</p>` : ""}
        <div class="cal-plats">${(item.platforms || []).map((p) => `<span class="cal-plat-pill">${esc(p)}</span>`).join("")}</div>
        <button type="button" class="watch-cta-btn ${isTracked ? "active" : ""}" data-track-upcoming="${esc(item.id)}" style="margin-top:auto">
          ${ICONS.bell(isTracked)}<span>${isTracked ? tr.upcomingAdded : tr.addUpcoming}</span>
        </button>
      </article>
    `;
  }

  function renderShelf(id, titleHtml, subtitle, cardsHtml, seeAllRoute = null) {
    if (!cardsHtml) return "";
    const tr = t();
    return `
      <section class="shelf">
        <div class="shelf-header">
          <div class="shelf-title-wrap">
            <h2 class="shelf-title">${titleHtml}</h2>
            ${subtitle ? `<p class="shelf-subtitle">${subtitle}</p>` : ""}
          </div>
          ${seeAllRoute ? `<button type="button" class="see-all-btn" data-route="${seeAllRoute}">${tr.seeAll} ${isAr() ? "‹" : "›"}</button>` : ""}
        </div>
        <div class="shelf-track-wrap">
          <button type="button" class="shelf-arrow start" data-scroll-shelf="${id}" data-dir="start" aria-label="Scroll">‹</button>
          <div class="shelf-track" id="shelf-${id}">${cardsHtml}</div>
          <button type="button" class="shelf-arrow end" data-scroll-shelf="${id}" data-dir="end" aria-label="Scroll">›</button>
        </div>
      </section>
    `;
  }

  function getAllFreeGames() {
    const epicFallback = epicFreeGames.length
      ? epicFreeGames
      : [{
          id: "epic-sea-of-stars",
          title: "Sea of Stars: Sunset Edition",
          platform: "epic",
          status: "active",
          endDate: "2026-12-25T16:00:00Z",
          url: "https://store.epicgames.com/en-US/p/sea-of-stars-sunset-edition-c9cf97",
          verified: true,
          noteAr: "لعبة Epic Games المجانية الحالية — تنتهي قريباً.",
          noteEn: "Current Epic Games Store free giveaway.",
        }];
    return [...epicFallback, ...(window.PS_PLUS_FREE_GAMES || [])];
  }

  function getAllUpcoming() {
    const base = window.UPCOMING_RELEASES || [];
    const seen = new Set(base.map((x) => x.title.toLowerCase()));
    const extra = (rawgUpcoming || []).filter((r) => r.title && !seen.has(r.title.toLowerCase()));
    return [...base, ...extra].sort((a, b) => (a.releaseDate || "9999").localeCompare(b.releaseDate || "9999"));
  }

  // ==================== SVG PRICE HISTORY CHART ====================
  function renderPriceChart(game) {
    const tr = t();
    const { points, real } = getPriceHistorySeries(game);
    const low = getHistoricalLow(game);
    const W = 720, H = 220, padL = 56, padR = 26, padT = 24, padB = 38;
    const vals = points.map((p) => p.p).concat([low.price]);
    const minV = Math.max(0, Math.floor(Math.min(...vals) * 0.88));
    const maxV = Math.ceil(Math.max(...vals) * 1.08) || 100;
    const span = Math.max(1, maxV - minV);
    const xOf = (i) => padL + (i / Math.max(1, points.length - 1)) * (W - padL - padR);
    const yOf = (v) => padT + ((maxV - v) / span) * (H - padT - padB);

    const linePts = points.map((p, i) => `${xOf(i).toFixed(1)},${yOf(p.p).toFixed(1)}`).join(" ");
    const areaPts = `${xOf(0).toFixed(1)},${(H - padB).toFixed(1)} ${linePts} ${xOf(points.length - 1).toFixed(1)},${(H - padB).toFixed(1)}`;
    const lowY = yOf(low.price).toFixed(1);

    const gridLines = [0, 0.5, 1].map((f) => {
      const v = Math.round(minV + span * f);
      const y = yOf(v).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--line)" stroke-width="1" />
              <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" fill="var(--ink-tertiary)" font-size="11">${esc(formatPrice(v))}</text>`;
    }).join("");

    const dots = points.map((p, i) => {
      const x = xOf(i).toFixed(1), y = yOf(p.p).toFixed(1);
      return `<circle cx="${x}" cy="${y}" r="5" fill="var(--accent)" stroke="var(--surface)" stroke-width="2" />
              <text x="${x}" y="${Number(y) - 10}" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">${esc(formatPrice(p.p))}</text>
              <text x="${x}" y="${H - 14}" text-anchor="middle" fill="var(--ink-secondary)" font-size="10.5">${esc(p.d)}</text>`;
    }).join("");

    return `
      <div class="chart-wrap">
        <svg class="chart-svg" viewBox="0 0 ${W} ${H}" dir="ltr" role="img" aria-label="${tr.chartTitle}">
          <defs>
            <linearGradient id="lpGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.24" />
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.01" />
            </linearGradient>
          </defs>
          ${gridLines}
          <line x1="${padL}" y1="${lowY}" x2="${W - padR}" y2="${lowY}" stroke="var(--save)" stroke-width="1.5" stroke-dasharray="6 5" />
          <polygon points="${areaPts}" fill="url(#lpGrad)" />
          <polyline points="${linePts}" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" />
          ${dots}
        </svg>
      </div>
      <div class="chart-legend">
        <span><span class="chart-dot" style="background:var(--accent)"></span>${tr.chartTitle}</span>
        <span><span class="chart-dot" style="background:var(--save)"></span>${tr.histLow}: <strong class="num-rtl">${formatPrice(low.price)}</strong>${low.real ? ` (${low.source})` : ""}</span>
        <span style="color:var(--ink-tertiary)">${real ? tr.chartNoteReal : tr.chartNoteEst}</span>
      </div>
    `;
  }

  // ==================== PAGES ====================
  function renderHome() {
    const tr = t();
    const featCards = [
      ["cyberpunk-2077", isAr() ? "مباشر · تخفيض ضخم" : "Live · Huge Discount"],
      ["elden-ring", isAr() ? "مقارنة مع CheapShark" : "CheapShark Low Verified"],
      ["mario-kart-world", isAr() ? "حصري Switch 2 · للمتابعة" : "Switch 2 Exclusive"],
      ["astro-bot", isAr() ? "PS5 · متاحة أيضاً في PS Plus" : "PS5 · On PS Plus Extra"],
      ["expedition-33", isAr() ? "إصدار جديد ومميز" : "Featured New Release"],
      ["zelda-totk", isAr() ? "Switch الأصلي · حزمة ترقية S2" : "Original Switch · S2 Upgrade"],
    ].map(([id, k]) => { const g = games.find((x) => x.id === id); return g ? renderFeaturedCard(g, k) : ""; }).join("");

    const freeCards = getAllFreeGames().slice(0, 6).map(renderFreeCard).join("");
    const topDeals = [...games].filter((g) => getMaxDiscount(g) >= 25).sort((a, b) => getMaxDiscount(b) - getMaxDiscount(a)).slice(0, 14);
    const fullPriceGames = games.filter((g) => getMaxDiscount(g) === 0);
    const calCards = getAllUpcoming().slice(0, 8).map(renderCalendarCard).join("");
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
    const genreCards = genrePalette.map(([gid, bg]) => {
      const cnt = games.filter((g) => g.genre === gid).length;
      return `<div class="genre-card" style="background:${bg}" data-open-genre="${gid}"><span class="g-count num-rtl">${cnt} ${isAr() ? "لعبة" : "games"}</span><span class="g-name">${esc(window.GENRE_LABELS[gid][isAr() ? "ar" : "en"])}</span></div>`;
    }).join("");

    return `
      <div class="podcasts-title-row">
        <div>
          <h1 class="podcasts-h1">${tr.discoverTitle}</h1>
          <p class="podcasts-sub">${tr.discoverSub}</p>
        </div>
      </div>

      ${renderShelf("featured", tr.shelves.featured[0], tr.shelves.featured[1], featCards)}
      ${renderShelf("free", tr.shelves.freeNow[0], tr.shelves.freeNow[1], freeCards, "free")}
      ${renderShelf("deals", tr.shelves.topDeals[0], tr.shelves.topDeals[1], topDeals.map((g) => renderPodCard(g)).join(""), "catalog")}
      ${renderShelf("watch", tr.shelves.watchList[0], tr.shelves.watchList[1], fullPriceGames.map((g) => renderPodCard(g, { showWatchBtn: true })).join(""), "watch")}
      ${renderShelf("upcoming", tr.shelves.upcoming[0], tr.shelves.upcoming[1], calCards, "upcoming")}
      ${renderShelf("sw2", `<span class="gen-badge sw2"><span class="gen-dot"></span>Switch 2</span> ${tr.shelves.sw2[0]}`, tr.shelves.sw2[1], sw2Games.map((g) => renderPodCard(g, { focusStore: "switch2", portraitTile: true })).join(""), "nintendo")}
      ${renderShelf("sw1", `<span class="gen-badge sw1"><span class="gen-dot"></span>Switch</span> ${tr.shelves.sw1[0]}`, tr.shelves.sw1[1], sw1Games.map((g) => renderPodCard(g, { focusStore: "switch1", portraitTile: true })).join(""), "nintendo")}
      ${renderShelf("ps", tr.shelves.ps[0], tr.shelves.ps[1], psGames.slice(0, 16).map((g) => renderPodCard(g, { focusStore: "playstation" })).join(""), "playstation")}
      ${renderShelf("steam", tr.shelves.steam[0], tr.shelves.steam[1], steamGames.map((g) => renderPodCard(g, { focusStore: "steam" })).join(""), "steam")}
      ${renderShelf("xbox", tr.shelves.xbox[0], tr.shelves.xbox[1], xboxGames.map((g) => renderPodCard(g, { focusStore: "xbox" })).join(""), "xbox")}
      ${renderShelf("new", tr.shelves.newest[0], tr.shelves.newest[1], newestGames.map((g) => renderPodCard(g)).join(""))}
      ${renderShelf("genres", tr.shelves.genres[0], tr.shelves.genres[1], genreCards)}
    `;
  }

  // ==================== DEDICATED INDEPENDENT GAME PAGE (#/game/:id) ====================
  function renderDedicatedGamePage(id) {
    const game = games.find((g) => g.id === id);
    if (!game) return renderHome();
    const tr = t();
    const best = getBestOffer(game);
    const low = getHistoricalLow(game);
    const verdict = getBuyVerdict(game);
    const live = getLiveEntry(game);
    const totalShots = getShotsCount(game);
    const isLiked = state.likes.includes(game.id);
    const isSaved = state.saved.includes(game.id);
    const isAlerted = game.id in state.alerts;

    const allPlatforms = [
      { key: "playstation", label: "PlayStation", color: "var(--st-ps)" },
      { key: "switch2", label: "Switch 2", color: "var(--st-sw2)" },
      { key: "switch1", label: "Nintendo Switch", color: "var(--st-sw1)" },
      { key: "steam", label: "Steam (PC)", color: "var(--st-steam)" },
      { key: "xbox", label: "Xbox", color: "var(--st-xbox)" },
    ];
    if (game.offers.some((o) => o.store === "cheapshark")) {
      allPlatforms.push({ key: "cheapshark", label: "CheapShark (PC)", color: "#FF7A00" });
    }

    const platformCardsHtml = allPlatforms.map((pl) => {
      const offer = game.offers.find((o) => o.store === pl.key);
      if (!offer) {
        return `
          <div class="plat-price-card unavailable">
            <div class="plat-card-head"><span class="plat-card-name"><span class="store-dot" style="background:${pl.color}"></span>${pl.label}</span></div>
            <div style="font-size:13px;color:var(--ink-secondary)">${tr.notAvailable}</div>
          </div>
        `;
      }
      const isCheapest = best && offer.store === best.store && game.offers.length > 1;
      const storeUrl = offer.url || window.buildStoreUrl(game, pl.key, live);
      return `
        <div class="plat-price-card ${isCheapest ? "cheapest" : ""}">
          <div class="plat-card-head">
            <span class="plat-card-name"><span class="store-dot" style="background:${pl.color}"></span>${pl.label}</span>
            ${isCheapest ? `<span class="badge badge-discount">${tr.bestShort}</span>` : ""}
          </div>
          <div>
            <div style="display:flex;align-items:baseline;flex-wrap:wrap;gap:4px">
              <span class="plat-card-price num-rtl">${formatPrice(offer.price)}</span>
              ${offer.discount > 0 ? `<span class="plat-card-old num-rtl">${formatPrice(offer.original)}</span>` : ""}
            </div>
            <div style="display:flex;align-items:center;gap:6px;margin-top:5px;flex-wrap:wrap">
              ${offer.discount > 0 ? `<span class="disc-tag num">-${offer.discount}%</span>` : `<span class="full-price-tag">${tr.fullPrice}</span>`}
              <span class="src-badge ${offer.verified ? "live" : "est"} dot">${offer.verified ? tr.liveBadge : tr.estBadge}</span>
            </div>
            <div class="updated-meta num-rtl" style="margin-top:5px">${tr.lastUpdate}: ${formatUpdatedTime(offer.updatedAt || game.updatedAt || globalUpdatedAt)}</div>
          </div>
          <a class="plat-card-link" href="${esc(storeUrl)}" target="_blank" rel="noopener noreferrer">${tr.openStore}</a>
        </div>
      `;
    }).join("");

    const thumbs = Array.from({ length: totalShots }, (_, idx) => `
      <button type="button" class="thumb-btn ${idx === activeShotIdx ? "active" : ""}" data-gp-shot="${idx}">
        <img src="${getImg(game.slug, idx)}" alt="${esc(tr.shots[idx] || "")}" />
      </button>
    `).join("");

    return `
      <div class="game-page">
        <div class="game-page-topbar">
          <button type="button" class="btn-secondary" data-route="home">${isAr() ? "› " : "‹ "}${tr.back}</button>
          ${renderShareButtons(game)}
        </div>

        <section class="game-page-hero">
          <div>
            ${(() => {
              const clips = (window.GAME_VIDEOS && window.GAME_VIDEOS[game.slug]) || [];
              const hasClips = clips.length > 0;
              const modeTabs = hasClips ? `
                <div class="media-mode-tabs">
                  <button type="button" class="media-mode-btn ${activeMediaMode === "images" ? "active" : ""}" data-media-mode="images">${isAr() ? "الصور" : "Images"} (${totalShots})</button>
                  <button type="button" class="media-mode-btn ${activeMediaMode === "videos" ? "active" : ""}" data-media-mode="videos">${isAr() ? "مقاطع اللعبة" : "Game Clips"} (${clips.length})</button>
                </div>` : "";
              if (activeMediaMode === "videos" && hasClips) {
                const clip = clips[activeClipIdx] || clips[0];
                let player = "";
                if (clip.yt) {
                  player = `<div class="video-player-box"><iframe src="https://www.youtube-nocookie.com/embed/${esc(clip.yt)}?rel=0" title="${esc(clip.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
                } else {
                  const poster = clip.thumb ? `poster="${esc(clip.thumb)}"` : `poster="${getImg(game.slug, 0)}"`;
                  const srcTag = clip.mp4 ? `<source src="${esc(clip.mp4)}" type="video/mp4" />` : clip.webm ? `<source src="${esc(clip.webm)}" type="video/webm" />` : `<source src="${esc(clip.hls)}" type="application/x-mpegURL" />`;
                  player = `<div class="video-player-box"><video controls playsinline preload="metadata" ${poster}>${srcTag}</video></div>`;
                }
                const clipBtns = clips.length > 1 ? `<div class="gallery-thumbs" style="margin-bottom:0">${clips.map((c, idx) => `<button type="button" class="thumb-btn ${idx === activeClipIdx ? "active" : ""}" data-gp-clip="${idx}" title="${esc(c.title)}"><img src="${esc(c.thumb || getImg(game.slug, 0))}" alt="${esc(c.title)}" /></button>`).join("")}</div>` : "";
                return `${modeTabs}${player}<div style="font-size:12px;color:var(--ink-secondary);margin-top:6px">${esc(clip.title)}</div>${clipBtns}`;
              }
              return `
                ${modeTabs}
                <div class="gallery-main">
                  <img class="bg-blur" src="${getImg(game.slug, activeShotIdx)}" alt="" aria-hidden="true" />
                  <img class="fg-art" src="${getImg(game.slug, activeShotIdx)}" alt="${esc(game.title)}" />
                  ${totalShots > 1 ? `<button type="button" class="gallery-nav prev" id="gpPrev">‹</button><button type="button" class="gallery-nav next" id="gpNext">›</button>` : ""}
                  <div class="gallery-caption">${esc(tr.shots[activeShotIdx] || "")} · <span class="num">${activeShotIdx + 1}/${totalShots}</span></div>
                </div>
                ${totalShots > 1 ? `<div class="gallery-thumbs" style="margin-bottom:0">${thumbs}</div>` : ""}
              `;
            })()}
          </div>

          <div class="gp-info">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
              <span class="src-badge ${isGameLiveVerified(game) ? "live" : "est"} dot">${isGameLiveVerified(game) ? tr.liveBadge : tr.estBadge}</span>
              <span class="badge" style="background:var(--surface-subtle);color:var(--ink)">★ <span class="num">${game.criticScore}/100</span></span>
              <span class="updated-meta num-rtl">${tr.lastUpdate}: ${formatUpdatedTime(game.updatedAt || globalUpdatedAt)}</span>
            </div>
            <h1>${esc(game.title)}</h1>
            <div class="gp-sub">${esc(isAr() ? game.titleAr : game.developer)} · ${esc(game.developer)} · ${esc(window.GENRE_LABELS[game.genre][isAr() ? "ar" : "en"])}</div>
            <p class="gp-summary">${esc(isAr() ? game.summaryAr : game.summaryEn)}</p>

            <div class="gp-stats-row">
              <div class="gp-stat">
                <div class="gp-stat-label">${tr.bestPrice}</div>
                <div class="gp-stat-val green num-rtl">${formatPrice(best.price)}</div>
                <div class="gp-stat-note">${storeMeta(best.store).name}</div>
              </div>
              <div class="gp-stat">
                <div class="gp-stat-label">${tr.histLow}</div>
                <div class="gp-stat-val num-rtl">${formatPrice(low.price)}</div>
                <div class="gp-stat-note">${low.real ? `${low.source}${low.date ? ` · ${low.date}` : ""}` : tr.estBadge}</div>
              </div>
              <div class="gp-stat">
                <div class="gp-stat-label">${tr.release}</div>
                <div class="gp-stat-val num-rtl" style="font-size:14.5px">${esc(isAr() ? game.releaseAr : game.releaseEn)}</div>
                <div class="gp-stat-note">${esc(game.age)}</div>
              </div>
            </div>

            <div class="verdict-card ${verdict.buy ? "buy" : "wait"}">
              <div>
                <div class="verdict-label">${verdict.buy ? "✓ " : "⏳ "}${verdict.title}</div>
                <div class="verdict-sub">${verdict.sub}</div>
              </div>
              <button type="button" class="btn-primary" data-open-alert="${game.id}">${ICONS.bell(isAlerted)}<span>${isAlerted ? tr.watchingBtn : tr.watchBtn}</span></button>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">
              <button type="button" class="btn-${isSaved ? "primary" : "secondary"}" data-save="${game.id}">${ICONS.bookmark(isSaved)}<span>${isSaved ? tr.savedGame : tr.saveGame}</span></button>
              <button type="button" class="btn-secondary" style="${isLiked ? "color:var(--like);border-color:var(--like)" : ""}" data-like="${game.id}">${ICONS.heart(isLiked)}<span class="num">${game.baseLikes + (isLiked ? 1 : 0)}</span></button>
            </div>
          </div>
        </section>

        <section class="gp-panel">
          <div class="gp-panel-head">
            <h2>${tr.compareAllTitle}</h2>
            <span class="updated-meta num-rtl">${tr.bestPrice}: <strong>${storeMeta(best.store).name} · ${formatPrice(best.price)}</strong></span>
          </div>
          <div class="platform-grid-5">${platformCardsHtml}</div>
        </section>

        <section class="gp-panel">
          <div class="gp-panel-head">
            <h2>${tr.chartTitle}</h2>
          </div>
          ${renderPriceChart(game)}
        </section>

        <section class="gp-panel">
          <div class="gp-panel-head"><h2>${tr.modalSpecs}</h2></div>
          <div class="specs-grid">
            <div class="spec-item"><div class="spec-label">${tr.genre}</div><div class="spec-val">${esc(window.GENRE_LABELS[game.genre][isAr() ? "ar" : "en"])}</div></div>
            <div class="spec-item"><div class="spec-label">${tr.release}</div><div class="spec-val num-rtl">${esc(isAr() ? game.releaseAr : game.releaseEn)}</div></div>
            <div class="spec-item"><div class="spec-label">${tr.dev}</div><div class="spec-val">${esc(game.developer)}</div></div>
            <div class="spec-item"><div class="spec-label">${tr.size}</div><div class="spec-val num">${esc(game.size)}</div></div>
            <div class="spec-item"><div class="spec-label">${tr.res}</div><div class="spec-val">${esc(game.resolution)}</div></div>
            <div class="spec-item"><div class="spec-label">${tr.langs}</div><div class="spec-val" style="color:${game.arabicSupport ? "var(--accent)" : "var(--ink)"}">${game.arabicSupport ? tr.langsYes : tr.langsNo}</div></div>
          </div>
          <div class="spec-item">
            <div class="spec-label">${tr.compatLabel}</div>
            <div class="compat-pills">${game.compatibility.map((c) => `<span class="compat-pill">${esc(c)}</span>`).join("")}</div>
          </div>
        </section>
      </div>
    `;
  }

  // ==================== FREE GAMES PAGE ====================
  function renderFreeGamesPage() {
    const tr = t();
    const all = getAllFreeGames();
    return `
      <div class="podcasts-title-row">
        <div>
          <h1 class="podcasts-h1">${tr.freePageTitle}</h1>
          <p class="podcasts-sub">${tr.freePageSub}</p>
        </div>
        <button type="button" class="btn-secondary" data-route="home">${tr.backHome}</button>
      </div>
      <div class="free-grid">${all.map(renderFreeCard).join("")}</div>
    `;
  }

  // ==================== UPCOMING GAMES PAGE (REPLACES CALENDAR) ====================
  function renderUpcomingPage() {
    const tr = t();
    const all = getAllUpcoming();
    const filtered = all.filter((item) => {
      if (upStatusFilter !== "all" && (item.releaseStatus || "confirmed") !== upStatusFilter) return false;
      if (upPlatFilter !== "all" && !(item.platforms || []).some((pl) => pl.toLowerCase().includes(upPlatFilter.toLowerCase()))) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = `${item.title} ${item.titleAr || ""} ${item.summaryAr || ""} ${item.summaryEn || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const statusBadge = (st) => {
      if (st === "confirmed") return `<span class="src-badge live">${isAr() ? "تاريخ مؤكد" : "Confirmed"}</span>`;
      if (st === "estimated") return `<span class="src-badge est">${isAr() ? "تاريخ تقديري" : "Estimated"}</span>`;
      return `<span class="src-badge est">${isAr() ? "غير محدد (TBA)" : "TBA"}</span>`;
    };

    return `
      <div class="podcasts-title-row">
        <div>
          <h1 class="podcasts-h1">${tr.calPageTitle}</h1>
          <p class="podcasts-sub">${tr.calPageSub} · <span class="num-rtl">${filtered.length}</span></p>
        </div>
        <button type="button" class="btn-secondary" data-route="home">${tr.backHome}</button>
      </div>
      <div class="filter-panel">
        <div class="filter-grid">
          <div class="filter-field">
            <label>${isAr() ? "حالة الإصدار" : "Release Status"}</label>
            <select id="upStatusSel">
              <option value="all" ${upStatusFilter === "all" ? "selected" : ""}>${tr.allLabel}</option>
              <option value="confirmed" ${upStatusFilter === "confirmed" ? "selected" : ""}>${isAr() ? "مؤكد" : "Confirmed"}</option>
              <option value="estimated" ${upStatusFilter === "estimated" ? "selected" : ""}>${isAr() ? "تقديري" : "Estimated"}</option>
              <option value="tba" ${upStatusFilter === "tba" ? "selected" : ""}>TBA</option>
            </select>
          </div>
          <div class="filter-field">
            <label>${tr.filterPlatform}</label>
            <select id="upPlatSel">
              <option value="all" ${upPlatFilter === "all" ? "selected" : ""}>${tr.allLabel}</option>
              <option value="PS5" ${upPlatFilter === "PS5" ? "selected" : ""}>PS5</option>
              <option value="Switch 2" ${upPlatFilter === "Switch 2" ? "selected" : ""}>Switch 2</option>
              <option value="Switch" ${upPlatFilter === "Switch" ? "selected" : ""}>Nintendo Switch</option>
              <option value="Xbox" ${upPlatFilter === "Xbox" ? "selected" : ""}>Xbox</option>
              <option value="PC" ${upPlatFilter === "PC" ? "selected" : ""}>PC</option>
            </select>
          </div>
        </div>
      </div>
      <div class="calendar-grid">
        ${filtered.map((item) => {
          const isTracked = state.upcomingWatch.includes(item.id);
          return `
            <article class="cal-card">
              <div class="cal-top">
                <div>
                  <div class="cal-title">${esc(item.title)}</div>
                  <div style="font-size:12px;color:var(--ink-secondary)">${esc(isAr() ? item.titleAr : item.genre)}</div>
                </div>
                <span class="cal-date-pill num-rtl">${formatDateShort(item.releaseDate)}</span>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">${statusBadge(item.releaseStatus || "confirmed")}</div>
              ${item.summaryAr ? `<p class="cal-desc">${esc(isAr() ? item.summaryAr : item.summaryEn)}</p>` : ""}
              <div class="cal-plats">${(item.platforms || []).map((pl) => `<span class="cal-plat-pill">${esc(pl)}</span>`).join("")}</div>
              <button type="button" class="watch-cta-btn ${isTracked ? "active" : ""}" data-track-upcoming="${esc(item.id)}" style="margin-top:auto">
                ${ICONS.bell(isTracked)}<span>${isTracked ? tr.upcomingAdded : tr.addUpcoming}</span>
              </button>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  // ==================== PRICE WATCH PAGE ====================
  function renderWatchPage() {
    const tr = t();
    const alertEntries = Object.entries(state.alerts)
      .map(([gid, al]) => ({ game: games.find((g) => g.id === gid), alert: al }))
      .filter((x) => x.game);
    const trackedUpcoming = getAllUpcoming().filter((u) => state.upcomingWatch.includes(u.id));
    const fullPriceGames = games.filter((g) => getMaxDiscount(g) === 0);

    return `
      <div class="podcasts-title-row">
        <div>
          <h1 class="podcasts-h1">${tr.watchPageTitle}</h1>
          <p class="podcasts-sub">${tr.watchPageSub}</p>
        </div>
        <button type="button" class="btn-secondary" data-route="home">${tr.backHome}</button>
      </div>

      <section style="margin-bottom:28px">
        <h2 class="shelf-title" style="margin-bottom:12px">${tr.watchActiveSection} <span class="tab-count num">${alertEntries.length}</span></h2>
        ${alertEntries.length ? `
          <div style="display:flex;flex-direction:column;gap:10px">
            ${alertEntries.map(({ game, alert }) => {
              const best = getBestOffer(game);
              const hit = best.price <= alert.targetSAR;
              return `
                <div class="alert-item-row">
                  <div style="display:flex;align-items:center;gap:12px;cursor:pointer;min-width:220px" data-open-game="${game.id}">
                    <img src="${getImg(game.slug, 0)}" alt="${esc(game.title)}" style="width:76px;height:44px;object-fit:cover;border-radius:8px;flex-shrink:0" />
                    <div>
                      <div style="font-weight:700;font-size:14.5px">${esc(game.title)}</div>
                      <div style="font-size:12px;color:var(--ink-secondary)">
                        ${tr.alertEmail}${alert.contact ? ` · ${esc(alert.contact)}` : ""}
                      </div>
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
                    <div style="font-size:12.5px">
                      <span style="color:var(--ink-secondary)">${isAr() ? "الحالي" : "Now"}:</span> <strong class="num-rtl">${formatPrice(best.price)}</strong>
                      · <span style="color:var(--ink-secondary)">${isAr() ? "الهدف" : "Target"}:</span> <strong class="num-rtl" style="color:var(--accent)">${formatPrice(alert.targetSAR)}</strong>
                    </div>
                    <span class="src-badge ${hit ? "live" : "est"} dot">${hit ? (isAr() ? "وصل للهدف!" : "Target Hit!") : (isAr() ? "جاري المراقبة" : "Watching")}</span>
                    <button type="button" class="btn-secondary" style="height:32px;font-size:12px" data-open-alert="${game.id}">${isAr() ? "تعديل" : "Edit"}</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        ` : `<div class="empty-state"><h3>${tr.emptyTitle}</h3><p>${tr.emptySub}</p></div>`}
      </section>

      ${trackedUpcoming.length ? `
        <section style="margin-bottom:28px">
          <h2 class="shelf-title" style="margin-bottom:12px">${tr.watchUpcomingSection} <span class="tab-count num">${trackedUpcoming.length}</span></h2>
          <div class="calendar-grid">${trackedUpcoming.map(renderCalendarCard).join("")}</div>
        </section>
      ` : ""}

      <section>
        <h2 class="shelf-title" style="margin-bottom:12px">${tr.watchFullPriceSection}</h2>
        <div class="games-grid">${fullPriceGames.map((g) => renderPodCard(g, { showWatchBtn: true })).join("")}</div>
      </section>
    `;
  }

  // ==================== NINTENDO HUB (SEPARATED SWITCH 2 & SWITCH) ====================
  function renderNintendoHub() {
    const tr = t();
    const matchQ = (g) => {
      const q = searchQuery.trim().toLowerCase();
      if (!q || ["switch", "nintendo", "swatch", "سويتش", "نينتندو"].some((k) => q.includes(k))) return true;
      return matchesSearch(g, q);
    };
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

  // ==================== FILTERED GRID (PLATFORM, GENRE, PRICE RANGE, DISCOUNT %) ====================
  function renderGridPage(title, subtitle, baseList, focusStore = null) {
    const tr = t();
    const minP = filterMinPrice !== "" ? Number(filterMinPrice) : null;
    const maxP = filterMaxPrice !== "" ? Number(filterMaxPrice) : null;
    const effStore = filterPlatform !== "all" ? filterPlatform : focusStore;

    let list = baseList.filter((g) => {
      if (filterPlatform !== "all" && !g.offers.some((o) => o.store === filterPlatform)) return false;
      if (activeGenre !== "all" && g.genre !== activeGenre) return false;
      const b = getBestOffer(g, effStore);
      if (!b) return false;
      if (minP !== null && !isNaN(minP) && b.price < minP) return false;
      if (maxP !== null && !isNaN(maxP) && b.price > maxP) return false;
      const disc = getMaxDiscount(g, effStore);
      if (filterMinDisc === "0" && disc !== 0) return false;
      if (["10", "25", "50", "70"].includes(filterMinDisc) && disc < Number(filterMinDisc)) return false;
      if (state.settings.arabicOnly && !g.arabicSupport) return false;
      if (!matchesSearch(g, searchQuery)) return false;
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === "discount") return getMaxDiscount(b, effStore) - getMaxDiscount(a, effStore);
      if (sortBy === "price") return (getBestOffer(a, effStore)?.price ?? 9999) - (getBestOffer(b, effStore)?.price ?? 9999);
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
        <button type="button" class="btn-secondary" data-route="home">${tr.backHome}</button>
      </div>
      <div class="filter-panel">
        <div class="filter-grid">
          <div class="filter-field">
            <label>${tr.filterPlatform}</label>
            <select id="fPlatform">
              <option value="all" ${filterPlatform === "all" ? "selected" : ""}>${tr.allLabel}</option>
              <option value="playstation" ${filterPlatform === "playstation" ? "selected" : ""}>PlayStation</option>
              <option value="switch2" ${filterPlatform === "switch2" ? "selected" : ""}>Nintendo Switch 2</option>
              <option value="switch1" ${filterPlatform === "switch1" ? "selected" : ""}>Nintendo Switch</option>
              <option value="steam" ${filterPlatform === "steam" ? "selected" : ""}>Steam (PC)</option>
              <option value="xbox" ${filterPlatform === "xbox" ? "selected" : ""}>Xbox</option>
            </select>
          </div>
          <div class="filter-field">
            <label>${tr.filterGenre}</label>
            <select id="fGenre">
              ${genres.map((gid) => `<option value="${gid}" ${activeGenre === gid ? "selected" : ""}>${esc(window.GENRE_LABELS[gid][isAr() ? "ar" : "en"])}</option>`).join("")}
            </select>
          </div>
          <div class="filter-field">
            <label>${tr.filterMinPrice}</label>
            <input type="number" id="fMinP" min="0" placeholder="0" value="${esc(filterMinPrice)}" />
          </div>
          <div class="filter-field">
            <label>${tr.filterMaxPrice}</label>
            <input type="number" id="fMaxP" min="0" placeholder="350" value="${esc(filterMaxPrice)}" />
          </div>
          <div class="filter-field">
            <label>${tr.filterDiscount}</label>
            <select id="fDisc">
              <option value="all" ${filterMinDisc === "all" ? "selected" : ""}>${tr.allLabel}</option>
              <option value="10" ${filterMinDisc === "10" ? "selected" : ""}>10%+</option>
              <option value="25" ${filterMinDisc === "25" ? "selected" : ""}>25%+</option>
              <option value="50" ${filterMinDisc === "50" ? "selected" : ""}>50%+</option>
              <option value="70" ${filterMinDisc === "70" ? "selected" : ""}>70%+</option>
              <option value="0" ${filterMinDisc === "0" ? "selected" : ""}>${tr.noDiscOption}</option>
            </select>
          </div>
          <div class="filter-field">
            <label>${isAr() ? "الترتيب" : "Sort"}</label>
            <select id="sortSelect">
              <option value="discount" ${sortBy === "discount" ? "selected" : ""}>${tr.sortDiscount}</option>
              <option value="price" ${sortBy === "price" ? "selected" : ""}>${tr.sortPrice}</option>
              <option value="rating" ${sortBy === "rating" ? "selected" : ""}>${tr.sortRating}</option>
              <option value="newest" ${sortBy === "newest" ? "selected" : ""}>${tr.sortNewest}</option>
              <option value="likes" ${sortBy === "likes" ? "selected" : ""}>${tr.sortLikes}</option>
            </select>
          </div>
        </div>
      </div>
      ${["playstation", "steam", "xbox"].includes(activeTab) ? `
        <div class="pill-strip" style="margin-bottom:16px">
          <button type="button" class="filter-pill ${storeSubTab === "all" ? "active" : ""}" data-store-sub="all">${isAr() ? "كل الألعاب" : "All Games"}</button>
          <button type="button" class="filter-pill ${storeSubTab === "deals" ? "active" : ""}" data-store-sub="deals">${isAr() ? "التخفيضات" : "Deals"}</button>
          <button type="button" class="filter-pill ${storeSubTab === "subs" ? "active" : ""}" data-store-sub="subs">${isAr() ? "كتالوج الاشتراكات" : "Subscriptions"}</button>
        </div>
      ` : ""}
      ${storeSubTab === "subs" && ["playstation", "xbox"].includes(activeTab) ? `
        <div class="gp-panel" style="margin-bottom:16px">
          <p style="font-size:13px;color:var(--ink-secondary)">${isAr() ? "ملاحظة: الألعاب أدناه متاحة ضمن الاشتراك الشهري وليست امتلاكاً دائماً." : "Note: Titles below are subscription access, not permanent ownership."}</p>
        </div>
        <div class="free-grid">
          ${(activeTab === "playstation" ? (window.PS_PLUS_FREE_GAMES || []) : (window.OTHER_SUBSCRIPTIONS || []).filter((x) => x.store === "xbox")).map(renderFreeCard).join("")}
        </div>
      ` : (list.length
        ? `<div class="games-grid">${list.map((g) => renderPodCard(g, { focusStore: effStore, showWatchBtn: getMaxDiscount(g, effStore) === 0 })).join("")}</div>`
        : `<div class="empty-state"><h3>${tr.noResults}</h3><p>${tr.emptySub}</p><button type="button" class="btn-primary" id="resetFiltersBtn">${tr.resetFilters}</button></div>`)}
      ${searchQuery.trim().length >= 2 ? `
        <section style="margin-top:28px">
          <div class="shelf-header">
            <div class="shelf-title-wrap">
              <h2 class="shelf-title">${isAr() ? "نتائج البحث العالمي (CheapShark PC)" : "Global Store Search (CheapShark PC)"}</h2>
              <p class="shelf-subtitle">${isAr() ? "بحث مباشر خارج القائمة المحفوظة — قد لا يشمل متاجر الكونسول المغلقة" : "Live search beyond the local catalog (PC stores via CheapShark)"}</p>
            </div>
          </div>
          ${globalSearchLoading ? `<p style="color:var(--ink-secondary)">${isAr() ? "جاري البحث العالمي..." : "Searching global stores..."}</p>` :
            globalSearchError ? `<p style="color:var(--like)">${esc(globalSearchError)}</p>` :
            globalSearchResults.length ? `
              <div class="games-grid">
                ${globalSearchResults.map((r) => `
                  <article class="pod-card">
                    <div class="pod-art">
                      ${r.thumb ? `<img class="fg-art" src="${esc(r.thumb)}" alt="${esc(r.title)}" loading="lazy" />` : ""}
                      <div class="media-badges"><span class="badge badge-discount">CheapShark</span></div>
                    </div>
                    <div class="pod-info">
                      <div class="pod-title" title="${esc(r.title)}">${esc(r.title)}</div>
                      <div class="pod-price-row">
                        <span class="pod-price discounted num-rtl">${formatPrice(r.cheapestSAR)}</span>
                        <span class="src-badge live dot">${tr.liveBadge}</span>
                      </div>
                      ${r.dealURL ? `<a class="plat-card-link" style="margin-top:6px" href="${esc(r.dealURL)}" target="_blank" rel="noopener noreferrer">${tr.openStore}</a>` : ""}
                    </div>
                  </article>
                `).join("")}
              </div>
            ` : `<p style="color:var(--ink-secondary)">${isAr() ? "لا توجد نتائج إضافية في CheapShark." : "No additional CheapShark results."}</p>`}
        </section>
      ` : ""}
    `;
  }

  function renderSaved() {
    const tr = t();
    const savedGames = games.filter((g) => state.saved.includes(g.id));
    const totalSavings = savedGames.reduce((s, g) => { const b = getBestOffer(g); return s + (b ? Math.max(0, b.original - b.price) : 0); }, 0);
    const list = games.filter((g) => savedSubTab === "saved" ? state.saved.includes(g.id) : savedSubTab === "liked" ? state.likes.includes(g.id) : g.id in state.alerts);

    return `
      <div class="podcasts-title-row">
        <div>
          <h1 class="podcasts-h1">${tr.savedTitle}</h1>
          <p class="podcasts-sub">${tr.savedSubLocal}</p>
        </div>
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
      ${list.length ? `<div class="games-grid">${list.map((g) => renderPodCard(g, { showWatchBtn: true })).join("")}</div>` : `<div class="empty-state"><h3>${tr.emptyTitle}</h3><p>${tr.emptySub}</p><button type="button" class="btn-primary" data-route="home">${tr.backHome}</button></div>`}
    `;
  }

  function isNinSearch(q) {
    const s = (q || "").toLowerCase();
    return s.includes("nintendo") || s.includes("switch") || s.includes("swatch") || s.includes("سويتش") || s.includes("نينتندو");
  }

  function renderMain() {
    syncChrome();
    const tr = t();
    const main = document.getElementById("appMain");
    if (activeTab === "game" && activeGameId) main.innerHTML = renderDedicatedGamePage(activeGameId);
    else if (activeTab === "free") main.innerHTML = renderFreeGamesPage();
    else if (activeTab === "upcoming") main.innerHTML = renderUpcomingPage();
    else if (activeTab === "watch") main.innerHTML = renderWatchPage();
    else if (activeTab === "saved") main.innerHTML = renderSaved();
    else if (activeTab === "nintendo" || (activeTab !== "saved" && isNinSearch(searchQuery))) main.innerHTML = renderNintendoHub();
    else if (["playstation", "steam", "xbox"].includes(activeTab)) {
      main.innerHTML = renderGridPage(storeMeta(activeTab).full, tr.discoverSub, games.filter((g) => g.offers.some((o) => o.store === activeTab)), activeTab);
    } else if (activeTab === "catalog" || searchQuery.trim()) {
      const ttl = searchQuery.trim() ? `${isAr() ? "نتائج البحث:" : "Search:"} ${searchQuery}` : (window.GENRE_LABELS[activeGenre]?.[isAr() ? "ar" : "en"] || tr.tabs.home);
      main.innerHTML = renderGridPage(ttl, `${games.length} ${isAr() ? "لعبة في الكتالوج" : "games in catalog"}`, games);
    } else {
      main.innerHTML = renderHome();
    }
    bindDynamic();
  }

  // ==================== REAL ALERT MODAL (EMAIL ONLY) ====================
  function openAlertModal(gameId) {
    const g = games.find((x) => x.id === gameId);
    if (!g) return;
    alertTargetGameId = gameId;
    renderAlertModal();
    document.getElementById("alertModal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function isValidEmail(email) {
    return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function renderAlertModal() {
    const g = games.find((x) => x.id === alertTargetGameId);
    if (!g) return;
    const tr = t();
    const best = getBestOffer(g);
    const existing = state.alerts[g.id];
    const targetVal = existing?.targetSAR ?? Math.max(10, Math.round(best.price * 0.8));
    const contactVal = existing?.contact || "";
    const isLive = !!best.verified;

    document.getElementById("alertModalTitle").textContent = tr.alertModalTitle;
    const body = document.getElementById("alertModalBody");
    body.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
        <img src="${getImg(g.slug, 0)}" alt="${esc(g.title)}" style="width:74px;height:44px;object-fit:cover;border-radius:9px" />
        <div>
          <div style="font-weight:700">${esc(g.title)}</div>
          <div style="font-size:12px;color:var(--ink-secondary);display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:2px">
            <span>${isAr() ? "السعر الحالي" : "Current"}: <strong class="num-rtl">${formatPrice(best.price)}</strong> · ${storeMeta(best.store).name}</span>
            <span class="src-badge ${isLive ? "live" : "est"} dot">${isLive ? tr.liveBadge : tr.estBadge}</span>
          </div>
        </div>
      </div>

      <div class="field">
        <label>${tr.alertContactEmail} *</label>
        <input id="alContact" type="email" dir="ltr" required placeholder="you@gmail.com" value="${esc(contactVal)}" />
      </div>
      <div class="field">
        <label>${tr.alertTarget} (SAR)</label>
        <input id="alTarget" type="number" min="1" dir="ltr" value="${targetVal}" />
      </div>
      <div id="alErr" class="form-error"></div>
      <button type="button" class="btn-primary" style="width:100%;height:42px;margin-bottom:8px" id="alSaveBtn">${tr.alertSaveBtn}</button>
      <button type="button" class="btn-secondary" style="width:100%;height:38px;margin-bottom:6px" id="alTestBtn">${tr.alertTestBtn}</button>
      ${existing ? `<button type="button" class="btn-ghost" style="width:100%;justify-content:center;color:var(--like)" id="alDelBtn">${tr.alertRemoveBtn}</button>` : ""}
      <p class="form-note">${tr.alertHintLocal}</p>
    `;

    document.getElementById("alSaveBtn").addEventListener("click", async () => {
      const contact = document.getElementById("alContact").value.trim();
      const targetSAR = Math.max(1, Number(document.getElementById("alTarget").value) || Math.round(best.price * 0.8));
      const errEl = document.getElementById("alErr");
      if (!isValidEmail(contact)) {
        errEl.textContent = isAr() ? "يرجى إدخال بريد إلكتروني صحيح (حقل الإيميل إجباري)." : "Please enter a valid email address (required).";
        return;
      }
      errEl.textContent = "";
      state.alerts[g.id] = {
        targetSAR,
        channel: "email",
        contact,
        baselineSAR: best.price,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      if (!state.saved.includes(g.id)) state.saved.push(g.id);
      saveState();

      if (state.settings.workerUrl) {
        try {
          await fetch(`${state.settings.workerUrl.replace(/\/$/, "")}/subscribe`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ gameId: g.id, title: g.title, channel: "email", contact, targetPriceSAR: targetSAR, currentPriceSAR: best.price, gameUrl: getGameUrl(g.id) }),
          });
        } catch {}
      }

      closeAllModals();
      renderMain();
      showToast(tr.alertSavedMsg);
    });

    document.getElementById("alTestBtn").addEventListener("click", async () => {
      const contact = document.getElementById("alContact").value.trim();
      const targetSAR = Math.max(1, Number(document.getElementById("alTarget").value) || Math.round(best.price * 0.8));
      const errEl = document.getElementById("alErr");
      if (!isValidEmail(contact)) {
        errEl.textContent = isAr() ? "يرجى إدخال بريد إلكتروني صحيح أولاً." : "Please enter a valid email address first.";
        return;
      }
      errEl.textContent = "";

      if (!state.settings.workerUrl) {
        showToast(isAr() ? "الإرسال الحقيقي يحتاج Worker URL، التنبيه محفوظ في متصفحك فقط" : "Real email delivery requires a Worker URL; alert is saved in your browser only.");
        return;
      }

      try {
        const res = await fetch(`${state.settings.workerUrl.replace(/\/$/, "")}/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ gameId: g.id, title: g.title, channel: "email", contact, targetPriceSAR: targetSAR, currentPriceSAR: best.price, gameUrl: getGameUrl(g.id) }),
        });
        if (res.ok) {
          showToast(isAr() ? "تم إرسال رسالة تأكيد (Double Opt-In) عبر الخادم!" : "Verification email sent via Worker!");
          return;
        }
      } catch {}
      showToast(isAr() ? "تعذّر الاتصال بالخادم (Worker URL). تحقق من الرابط." : "Could not reach Worker URL.");
    });

    const del = document.getElementById("alDelBtn");
    if (del) del.addEventListener("click", () => { delete state.alerts[g.id]; saveState(); closeAllModals(); renderMain(); });
  }

  // ==================== SETTINGS & PRIVACY MODALS ====================
  function openSettings() {
    const tr = t(), s = state.settings;
    document.getElementById("settingsModalTitle").textContent = tr.settingsTitle;
    const body = document.getElementById("settingsModalBody");
    body.innerHTML = `
      <div class="setting-card" style="margin-bottom:14px">
        <div class="setting-row"><div><div class="setting-label">${tr.setLang}</div><div class="setting-desc">${tr.setLangDesc}</div></div><div class="lang-seg"><button type="button" class="lang-btn ${s.lang === "ar" ? "active" : ""}" data-sl="ar">العربية</button><button type="button" class="lang-btn ${s.lang === "en" ? "active" : ""}" data-sl="en">EN</button></div></div>
        <div class="setting-row"><div><div class="setting-label">${tr.setCur}</div><div class="setting-desc">${tr.setCurDesc}</div></div><select class="sort-select" id="setCur">${Object.entries(window.CURRENCIES).map(([k, v]) => `<option value="${k}" ${s.currency === k ? "selected" : ""}>${isAr() ? v.labelAr : v.labelEn}</option>`).join("")}</select></div>
        <div class="setting-row"><div><div class="setting-label">${tr.setDark}</div><div class="setting-desc">${tr.setDarkDesc}</div></div><label class="switch"><input type="checkbox" id="setDark" ${s.theme === "dark" ? "checked" : ""} /><span class="switch-track"></span></label></div>
        <div class="setting-row"><div><div class="setting-label">${tr.setArabic}</div><div class="setting-desc">${tr.setArabicDesc}</div></div><label class="switch"><input type="checkbox" id="setArOnly" ${s.arabicOnly ? "checked" : ""} /><span class="switch-track"></span></label></div>
      </div>
      <div class="setting-card" style="padding:13px 15px;margin-bottom:14px">
        <div class="field" style="margin-bottom:0"><label>${tr.setWorker}</label><input id="setWorker" dir="ltr" placeholder="https://lootdrop-alerts.workers.dev" value="${esc(s.workerUrl || "")}" /><div class="setting-desc" style="margin-top:3px">${tr.setWorkerDesc}</div></div>
      </div>
      <div class="setting-card">
        <div class="setting-row"><div><div class="setting-label">${tr.privacyBtn}</div></div><button type="button" class="btn-secondary" id="setPrivacyBtn" style="height:32px">${tr.privacyBtn}</button></div>
        <div class="setting-row"><div><div class="setting-label">${tr.setExport}</div></div><button type="button" class="btn-secondary" id="setExportBtn" style="height:32px">${tr.setExportBtn}</button></div>
        <div class="setting-row"><div><div class="setting-label">${tr.setReset}</div></div><button type="button" class="btn-secondary" id="setResetBtn" style="height:32px;color:var(--like)">${tr.setResetBtn}</button></div>
      </div>
    `;
    document.getElementById("settingsModal").classList.add("open");
    document.body.style.overflow = "hidden";
    body.querySelectorAll("[data-sl]").forEach((b) => b.addEventListener("click", () => { state.settings.lang = b.dataset.sl; saveState(); openSettings(); renderMain(); }));
    document.getElementById("setCur").addEventListener("change", (e) => { state.settings.currency = e.target.value; saveState(); renderMain(); });
    document.getElementById("setDark").addEventListener("change", (e) => { state.settings.theme = e.target.checked ? "dark" : "light"; saveState(); syncChrome(); });
    document.getElementById("setArOnly").addEventListener("change", (e) => { state.settings.arabicOnly = e.target.checked; saveState(); renderMain(); });
    document.getElementById("setWorker").addEventListener("change", (e) => { state.settings.workerUrl = e.target.value.trim(); saveState(); });
    document.getElementById("setPrivacyBtn").addEventListener("click", () => { closeAllModals(); openPrivacyModal(); });
    document.getElementById("setExportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({ user: state.user, saved: state.saved, likes: state.likes, alerts: state.alerts, upcomingWatch: state.upcomingWatch }, null, 2)], { type: "application/json" });
      const u = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = u; a.download = "lootdrop-watchlist.json"; a.click(); URL.revokeObjectURL(u);
    });
    document.getElementById("setResetBtn").addEventListener("click", () => { localStorage.removeItem(STORAGE_KEY); state = structuredClone(DEFAULT_STATE); closeAllModals(); renderMain(); });
  }

  function openPrivacyModal() {
    const tr = t();
    document.getElementById("settingsModalTitle").textContent = tr.privacyTitle;
    const body = document.getElementById("settingsModalBody");
    body.innerHTML = `
      ${tr.privacyBody}
      <button type="button" class="btn-secondary" style="width:100%;color:var(--like)" id="privWipeBtn">${tr.setReset}</button>
    `;
    document.getElementById("settingsModal").classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("privWipeBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      state = structuredClone(DEFAULT_STATE);
      closeAllModals();
      renderMain();
      showToast(isAr() ? "تم مسح جميع بياناتك المحلية بنجاح" : "All local data wiped");
    });
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
    document.body.style.overflow = "";
  }

  // ==================== MUTATIONS ====================
  function toggleLike(id) { const i = state.likes.indexOf(id); if (i >= 0) state.likes.splice(i, 1); else state.likes.push(id); saveState(); renderMain(); }
  function toggleSave(id) { const i = state.saved.indexOf(id); if (i >= 0) state.saved.splice(i, 1); else state.saved.push(id); saveState(); renderMain(); }
  function toggleUpcoming(id) {
    const i = state.upcomingWatch.indexOf(id);
    if (i >= 0) { state.upcomingWatch.splice(i, 1); showToast(isAr() ? "أُزيلت من قائمة المتابعة" : "Removed from watchlist"); }
    else { state.upcomingWatch.push(id); showToast(isAr() ? "أُضيفت اللعبة القادمة لقائمة المتابعة!" : "Added upcoming release to watchlist!"); }
    saveState(); renderMain();
  }

  // ==================== BIND EVENTS ====================
  function bindDynamic() {
    document.querySelectorAll("[data-open-game]").forEach((el) => el.addEventListener("click", (e) => {
      if (e.target.closest("[data-like],[data-save],[data-open-alert]")) return;
      navigateTo(`game/${el.dataset.openGame}`);
    }));
    document.querySelectorAll("[data-route]").forEach((b) => b.addEventListener("click", () => {
      activeGenre = "all"; filterPlatform = "all"; filterMinPrice = ""; filterMaxPrice = ""; filterMinDisc = "all";
      navigateTo(b.dataset.route);
    }));
    document.querySelectorAll("[data-open-genre]").forEach((b) => b.addEventListener("click", () => {
      activeGenre = b.dataset.openGenre; filterPlatform = "all"; navigateTo("catalog");
    }));
    document.querySelectorAll("[data-like]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); toggleLike(b.dataset.like); }));
    document.querySelectorAll("[data-save]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); toggleSave(b.dataset.save); }));
    document.querySelectorAll("[data-open-alert]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); openAlertModal(b.dataset.openAlert); }));
    document.querySelectorAll("[data-track-upcoming]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); toggleUpcoming(b.dataset.trackUpcoming); }));
    document.querySelectorAll("[data-nin-filter]").forEach((b) => b.addEventListener("click", () => { nintendoFilter = b.dataset.ninFilter; renderMain(); }));
    document.querySelectorAll("[data-saved-tab]").forEach((b) => b.addEventListener("click", () => { savedSubTab = b.dataset.savedTab; renderMain(); }));
    document.querySelectorAll("[data-store-sub]").forEach((b) => b.addEventListener("click", () => {
      storeSubTab = b.dataset.storeSub;
      if (storeSubTab === "deals") filterMinDisc = "10";
      else if (storeSubTab === "all") filterMinDisc = "all";
      renderMain();
    }));
    document.querySelectorAll("[data-copy-url]").forEach((b) => b.addEventListener("click", () => {
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copyUrl).catch(() => {});
      showToast(t().copied);
    }));

    // Dedicated Game Page gallery
    document.querySelectorAll("[data-gp-shot]").forEach((b) => b.addEventListener("click", () => { activeShotIdx = Number(b.dataset.gpShot); renderMain(); }));
    document.querySelectorAll("[data-media-mode]").forEach((b) => b.addEventListener("click", () => { activeMediaMode = b.dataset.mediaMode; renderMain(); }));
    document.querySelectorAll("[data-gp-clip]").forEach((b) => b.addEventListener("click", () => { activeClipIdx = Number(b.dataset.gpClip); renderMain(); }));
    const gpPrev = document.getElementById("gpPrev"), gpNext = document.getElementById("gpNext");
    if (gpPrev || gpNext) {
      const g = games.find((x) => x.id === activeGameId);
      const cnt = g ? getShotsCount(g) : 1;
      if (gpPrev) gpPrev.addEventListener("click", () => { activeShotIdx = (activeShotIdx - 1 + cnt) % cnt; renderMain(); });
      if (gpNext) gpNext.addEventListener("click", () => { activeShotIdx = (activeShotIdx + 1) % cnt; renderMain(); });
    }

    // Horizontal shelf arrows
    document.querySelectorAll("[data-scroll-shelf]").forEach((btn) => btn.addEventListener("click", () => {
      const track = document.getElementById("shelf-" + btn.dataset.scrollShelf);
      if (!track) return;
      const step = Math.max(300, track.clientWidth * 0.72);
      const dirSign = btn.dataset.dir === "end" ? 1 : -1;
      track.scrollBy({ left: isAr() ? -dirSign * step : dirSign * step, behavior: "smooth" });
    }));

    // Filter controls
    const bindVal = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener("change", (e) => { fn(e.target.value); renderMain(); }); };
    bindVal("fPlatform", (v) => { filterPlatform = v; });
    bindVal("fGenre", (v) => { activeGenre = v; });
    bindVal("fMinP", (v) => { filterMinPrice = v; });
    bindVal("fMaxP", (v) => { filterMaxPrice = v; });
    bindVal("fDisc", (v) => { filterMinDisc = v; });
    bindVal("sortSelect", (v) => { sortBy = v; });

    const dsb = document.getElementById("dockSettingsBtn");
    if (dsb) dsb.addEventListener("click", openSettings);
    const upSt = document.getElementById("upStatusSel");
    if (upSt) upSt.addEventListener("change", (e) => { upStatusFilter = e.target.value; renderMain(); });
    const upPl = document.getElementById("upPlatSel");
    if (upPl) upPl.addEventListener("change", (e) => { upPlatFilter = e.target.value; renderMain(); });
    document.querySelectorAll("[data-route='search']").forEach((b) => b.addEventListener("click", () => {
      sp.classList.add("open");
      setTimeout(() => si.focus(), 100);
    }));
    const rf = document.getElementById("resetFiltersBtn");
    if (rf) rf.addEventListener("click", () => { activeGenre = "all"; filterPlatform = "all"; filterMinPrice = ""; filterMaxPrice = ""; filterMinDisc = "all"; searchQuery = ""; document.getElementById("globalSearch").value = ""; renderMain(); });
  }

  function init() {
    document.getElementById("brandHome").addEventListener("click", () => { searchQuery = ""; document.getElementById("globalSearch").value = ""; navigateTo("home"); });
    document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => { state.settings.lang = b.dataset.lang; saveState(); renderMain(); }));
    document.getElementById("topCurrencySelect").addEventListener("change", (e) => {
      const regCode = e.target.value;
      state.settings.region = regCode;
      state.settings.currency = (window.REGION_STORES?.[regCode]?.currency) || "SAR";
      saveState();
      renderMain();
    });
    document.getElementById("topSyncBtn").addEventListener("click", () => fetchLiveDataJson(true));
    document.getElementById("themeToggleBtn").addEventListener("click", () => { state.settings.theme = state.settings.theme === "dark" ? "light" : "dark"; saveState(); syncChrome(); });
    const tsb = document.getElementById("topSavedBtn"); if (tsb) tsb.addEventListener("click", () => navigateTo("saved"));

    const sp = document.getElementById("searchPanel"), si = document.getElementById("globalSearch");
    document.getElementById("searchClearBtn").addEventListener("click", () => { searchQuery = ""; si.value = ""; sp.classList.remove("open"); renderMain(); });
    let searchTimer = null;
    si.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      if (activeTab === "game" || activeTab === "search") activeTab = "catalog";
      renderMain();
      clearTimeout(searchTimer);
      const q = searchQuery.trim();
      if (q.length >= 2 && window.StoreService && q !== globalSearchLastQ) {
        globalSearchLoading = true;
        globalSearchError = null;
        searchTimer = setTimeout(async () => {
          globalSearchLastQ = q;
          const res = await window.StoreService.searchCheapSharkGlobal(q);
          globalSearchLoading = false;
          globalSearchResults = res.results || [];
          globalSearchError = res.error;
          renderMain();
        }, 380);
      }
    });

    document.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", closeAllModals));
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m) closeAllModals(); }));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAllModals(); });
    window.addEventListener("hashchange", applyRouteFromHash);

    applyRouteFromHash();
    // Auto-fetch live prices immediately on load (non-blocking!)
    fetchLiveDataJson(false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
