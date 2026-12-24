/* ==========================================================
   LootDrop — كتالوج 55 لعبة بأسعار وصور رسمية
   Prices include real Steam Saudi Arabia (SAR) snapshots +
   curated PlayStation, Xbox, Nintendo Switch 2 & Switch data.
   ========================================================== */

window.CURRENCIES = {
  SAR: { symbolAr: "ر.س", symbolEn: "SAR", labelAr: "ريال سعودي (SAR)", labelEn: "Saudi Riyal (SAR)", rate: 1, prefix: false },
  USD: { symbolAr: "$", symbolEn: "$", labelAr: "دولار أمريكي (USD)", labelEn: "US Dollar (USD)", rate: 0.2667, prefix: true },
  AED: { symbolAr: "د.إ", symbolEn: "AED", labelAr: "درهم إماراتي (AED)", labelEn: "UAE Dirham (AED)", rate: 0.979, prefix: false },
  KWD: { symbolAr: "د.ك", symbolEn: "KWD", labelAr: "دينار كويتي (KWD)", labelEn: "Kuwaiti Dinar (KWD)", rate: 0.082, prefix: false },
  EUR: { symbolAr: "€", symbolEn: "€", labelAr: "يورو (EUR)", labelEn: "Euro (EUR)", rate: 0.246, prefix: true },
  GBP: { symbolAr: "£", symbolEn: "£", labelAr: "جنيه إسترليني (GBP)", labelEn: "British Pound (GBP)", rate: 0.211, prefix: true },
};

window.STORE_META = {
  playstation: { name: "PlayStation", full: "PlayStation Store", colorVar: "var(--st-ps)" },
  switch2:     { name: "Switch 2",    full: "Nintendo eShop · Switch 2", colorVar: "var(--st-sw2)" },
  switch1:     { name: "Switch",      full: "Nintendo eShop · Switch", colorVar: "var(--st-sw1)" },
  steam:       { name: "Steam",       full: "Steam Store (PC)", colorVar: "var(--st-steam)" },
  xbox:        { name: "Xbox",        full: "Xbox Store", colorVar: "var(--st-xbox)" },
};

window.GENRE_LABELS = {
  all:        { ar: "الكل", en: "All" },
  action:     { ar: "أكشن ومغامرات", en: "Action & Adventure" },
  rpg:        { ar: "تقمّص أدوار RPG", en: "RPG" },
  indie:      { ar: "إندي", en: "Indie" },
  racing:     { ar: "سباقات", en: "Racing" },
  sports:     { ar: "رياضة", en: "Sports" },
  fighting:   { ar: "قتال", en: "Fighting" },
  coop:       { ar: "تعاوني", en: "Co-op" },
  platformer: { ar: "منصات", en: "Platformer" },
  strategy:   { ar: "استراتيجية", en: "Strategy" },
};

window.GAMES_DATA = [
  {
    "id": "elden-ring",
    "slug": "elden-ring",
    "title": "Elden Ring",
    "titleAr": "إلدن رينج",
    "genre": "rpg",
    "developer": "FromSoftware",
    "releaseDate": "2022-02-24",
    "releaseEn": "Feb 24, 2022",
    "releaseAr": "24 فبراير 2022",
    "isNew": false,
    "portrait": false,
    "criticScore": 94,
    "playerScore": 4.9,
    "baseLikes": 2206,
    "arabicSupport": false,
    "summaryAr": "عالم مفتوح ملحمي من تصميم هيديتاكا ميازاكي وجورج مارتن، مع قتال عميق واستكشاف لا محدود.",
    "summaryEn": "An epic open-world action RPG crafted by Hidetaka Miyazaki and George R.R. Martin.",
    "resolution": "4K / 60fps · Switch 2 1080p",
    "size": "60 GB",
    "age": "+16",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Xbox One",
      "Steam / PC",
      "Nintendo Switch 2"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 249,
        "price": 162,
        "discount": 35
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 269,
        "price": 196,
        "discount": 27
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 261,
        "price": 183,
        "discount": 30
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 264,
        "price": 224,
        "discount": 15
      }
    ]
  },
  {
    "id": "cyberpunk-2077",
    "slug": "cyberpunk-2077",
    "title": "Cyberpunk 2077",
    "titleAr": "سايبربانك 2077",
    "genre": "rpg",
    "developer": "CD Projekt Red",
    "releaseDate": "2020-12-09",
    "releaseEn": "Dec 9, 2020",
    "releaseAr": "9 ديسمبر 2020",
    "isNew": false,
    "portrait": false,
    "criticScore": 86,
    "playerScore": 4.5,
    "baseLikes": 2191,
    "arabicSupport": true,
    "summaryAr": "تقمّص أدوار مستقبلي في مدينة نايت سيتي مع ترجمة عربية كاملة وتتبع أشعة مذهل.",
    "summaryEn": "Open-world sci-fi RPG set in Night City with ray tracing and rich narrative branching.",
    "resolution": "4K / 60fps · DLSS / Switch 2",
    "size": "70 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch 2"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 229,
        "price": 69,
        "discount": 70
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 247,
        "price": 94,
        "discount": 62
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 240,
        "price": 84,
        "discount": 65
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 243,
        "price": 170,
        "discount": 30
      }
    ]
  },
  {
    "id": "gow-ragnarok",
    "slug": "gow-ragnarok",
    "title": "God of War Ragnarök",
    "titleAr": "إله الحرب: راغناروك",
    "genre": "action",
    "developer": "Santa Monica Studio",
    "releaseDate": "2024-09-19",
    "releaseEn": "Sep 19, 2024",
    "releaseAr": "19 سبتمبر 2024",
    "isNew": false,
    "portrait": false,
    "criticScore": 90,
    "playerScore": 4.7,
    "baseLikes": 2404,
    "arabicSupport": true,
    "summaryAr": "رحلة سينمائية عبر العوالم الإسكندنافية مع دبلجة وترجمة عربية رسمية وأداء سلس.",
    "summaryEn": "Kratos and Atreus journey across the Nine Realms as Ragnarök approaches.",
    "resolution": "4K / 60–120fps VRR",
    "size": "95 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "PS4",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 259,
        "price": 155,
        "discount": 40
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 280,
        "price": 190,
        "discount": 32
      }
    ]
  },
  {
    "id": "forza-horizon-5",
    "slug": "forza-horizon-5",
    "title": "Forza Horizon 5",
    "titleAr": "فورزا هورايزن 5",
    "genre": "racing",
    "developer": "Playground Games",
    "releaseDate": "2021-11-08",
    "releaseEn": "Nov 8, 2021",
    "releaseAr": "8 نوفمبر 2021",
    "isNew": false,
    "portrait": false,
    "criticScore": 92,
    "playerScore": 4.8,
    "baseLikes": 2579,
    "arabicSupport": true,
    "summaryAr": "مهرجان سباقات عالم مفتوح يضم أكثر من 800 سيارة مع لعب مشترك بين المنصات.",
    "summaryEn": "Open-world racing festival across vibrant deserts, coasts, and mountain roads.",
    "resolution": "4K / 60fps",
    "size": "125 GB",
    "age": "+3",
    "compatibility": [
      "Xbox Series X|S",
      "Xbox One",
      "Steam / PC",
      "PS5"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 249,
        "price": 100,
        "discount": 60
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 261,
        "price": 117,
        "discount": 55
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 269,
        "price": 129,
        "discount": 52
      }
    ]
  },
  {
    "id": "rdr2",
    "slug": "rdr2",
    "title": "Red Dead Redemption 2",
    "titleAr": "ريد ديد ريدمبشن 2",
    "genre": "action",
    "developer": "Rockstar Games",
    "releaseDate": "2019-12-05",
    "releaseEn": "Dec 5, 2019",
    "releaseAr": "5 ديسمبر 2019",
    "isNew": false,
    "portrait": false,
    "criticScore": 93,
    "playerScore": 4.9,
    "baseLikes": 2735,
    "arabicSupport": false,
    "summaryAr": "ملحمة الغرب الأمريكي من Rockstar بأدق تفاصيل العالم المفتوح وسرد قصصي لا يُنسى.",
    "summaryEn": "Rockstar's critically acclaimed Western epic with unmatched open-world detail.",
    "resolution": "4K / 60fps (PC) · 30fps (Console)",
    "size": "119 GB",
    "age": "+18",
    "compatibility": [
      "PS4",
      "Xbox One",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 229,
        "price": 57,
        "discount": 75
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 247,
        "price": 82,
        "discount": 67
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 240,
        "price": 72,
        "discount": 70
      }
    ]
  },
  {
    "id": "baldurs-gate-3",
    "slug": "baldurs-gate-3",
    "title": "Baldur's Gate 3",
    "titleAr": "بالدرز جيت 3",
    "genre": "rpg",
    "developer": "Larian Studios",
    "releaseDate": "2023-08-03",
    "releaseEn": "Aug 3, 2023",
    "releaseAr": "3 أغسطس 2023",
    "isNew": false,
    "portrait": false,
    "criticScore": 96,
    "playerScore": 5.0,
    "baseLikes": 2929,
    "arabicSupport": false,
    "summaryAr": "لعبة العام المتوّجة؛ حرية هائلة في الاختيارات وقتال تكتيكي فردي أو تعاوني.",
    "summaryEn": "Game of the Year party-based RPG offering extraordinary player freedom and co-op.",
    "resolution": "4K / 60fps",
    "size": "145 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 229,
        "price": 149,
        "discount": 35
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 247,
        "price": 180,
        "discount": 27
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 240,
        "price": 168,
        "discount": 30
      }
    ]
  },
  {
    "id": "black-myth-wukong",
    "slug": "black-myth-wukong",
    "title": "Black Myth: Wukong",
    "titleAr": "بلاك ميث: ووكونج",
    "genre": "action",
    "developer": "Game Science",
    "releaseDate": "2024-08-19",
    "releaseEn": "Aug 19, 2024",
    "releaseAr": "19 أغسطس 2024",
    "isNew": false,
    "portrait": false,
    "criticScore": 82,
    "playerScore": 4.3,
    "baseLikes": 2800,
    "arabicSupport": false,
    "summaryAr": "أكشن RPG مستوحاة من الأساطير الصينية برسوم مذهلة ومعارك زعماء ملحمية.",
    "summaryEn": "Action RPG rooted in Chinese mythology featuring breathtaking visuals and boss fights.",
    "resolution": "4K / 60fps · Unreal Engine 5",
    "size": "128 GB",
    "age": "+16",
    "compatibility": [
      "PS5",
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 229,
        "price": 160,
        "discount": 30
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 247,
        "price": 193,
        "discount": 22
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 240,
        "price": 180,
        "discount": 25
      }
    ]
  },
  {
    "id": "expedition-33",
    "slug": "expedition-33",
    "title": "Clair Obscur: Expedition 33",
    "titleAr": "إكسبديشن 33",
    "genre": "rpg",
    "developer": "Sandfall Interactive",
    "releaseDate": "2025-04-24",
    "releaseEn": "Apr 24, 2025",
    "releaseAr": "24 أبريل 2025",
    "isNew": true,
    "portrait": false,
    "criticScore": 91,
    "playerScore": 4.8,
    "baseLikes": 2208,
    "arabicSupport": false,
    "summaryAr": "RPG فنية مذهلة بنظام قتال تفاعلي يجمع بين التخطيط وردود الفعل السريعة.",
    "summaryEn": "Turn-based RPG with real-time reactive mechanics set in a painted Belle Époque world.",
    "resolution": "4K / 60fps",
    "size": "55 GB",
    "age": "+16",
    "compatibility": [
      "PS5",
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 169,
        "price": 118,
        "discount": 30
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 183,
        "price": 143,
        "discount": 22
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 177,
        "price": 133,
        "discount": 25
      }
    ]
  },
  {
    "id": "ac-shadows",
    "slug": "ac-shadows",
    "title": "Assassin's Creed Shadows",
    "titleAr": "أساسنز كريد شادوز",
    "genre": "action",
    "developer": "Ubisoft",
    "releaseDate": "2025-03-19",
    "releaseEn": "Mar 19, 2025",
    "releaseAr": "19 مارس 2025",
    "isNew": true,
    "portrait": false,
    "criticScore": 82,
    "playerScore": 4.3,
    "baseLikes": 2174,
    "arabicSupport": true,
    "summaryAr": "عالم اليابان الإقطاعي المفتوح بشخصيتين مختلفتين وأسلوب تخفي وقتال متطور مع تعريب كامل.",
    "summaryEn": "Feudal Japan open-world adventure with dual protagonists and dynamic seasons.",
    "resolution": "4K / 60fps",
    "size": "105 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 269,
        "price": 108,
        "discount": 60
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 291,
        "price": 140,
        "discount": 52
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 282,
        "price": 127,
        "discount": 55
      }
    ]
  },
  {
    "id": "doom-dark-ages",
    "slug": "doom-dark-ages",
    "title": "DOOM: The Dark Ages",
    "titleAr": "دوم: العصور المظلمة",
    "genre": "action",
    "developer": "id Software",
    "releaseDate": "2025-05-14",
    "releaseEn": "May 14, 2025",
    "releaseAr": "14 مايو 2025",
    "isNew": true,
    "portrait": false,
    "criticScore": 86,
    "playerScore": 4.5,
    "baseLikes": 2387,
    "arabicSupport": false,
    "summaryAr": "تصويب سريع وعنيف في عالم مظلم من العصور الوسطى بأسلحة جديدة وإيقاع حماس لا يتوقف.",
    "summaryEn": "Brutal medieval sci-fi prequel delivering relentless first-person action.",
    "resolution": "4K / 60–120fps",
    "size": "88 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 199,
        "price": 100,
        "discount": 50
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 215,
        "price": 125,
        "discount": 42
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 209,
        "price": 115,
        "discount": 45
      }
    ]
  },
  {
    "id": "kcd2",
    "slug": "kcd2",
    "title": "Kingdom Come: Deliverance II",
    "titleAr": "كينجدم كوم: ديليفرانس 2",
    "genre": "rpg",
    "developer": "Warhorse Studios",
    "releaseDate": "2025-02-04",
    "releaseEn": "Feb 4, 2025",
    "releaseAr": "4 فبراير 2025",
    "isNew": true,
    "portrait": false,
    "criticScore": 89,
    "playerScore": 4.7,
    "baseLikes": 2581,
    "arabicSupport": false,
    "summaryAr": "RPG واقعية من العصور الوسطى بقصة عميقة واستكشاف تاريخي دقيق في بوهيميا.",
    "summaryEn": "Deeply immersive historical medieval RPG set in 15th-century Bohemia.",
    "resolution": "4K / 60fps",
    "size": "82 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 224,
        "price": 67,
        "discount": 70
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 242,
        "price": 92,
        "discount": 62
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 235,
        "price": 82,
        "discount": 65
      }
    ]
  },
  {
    "id": "mh-wilds",
    "slug": "mh-wilds",
    "title": "Monster Hunter Wilds",
    "titleAr": "مونستر هنتر وايلدز",
    "genre": "action",
    "developer": "Capcom",
    "releaseDate": "2025-02-27",
    "releaseEn": "Feb 27, 2025",
    "releaseAr": "27 فبراير 2025",
    "isNew": true,
    "portrait": false,
    "criticScore": 89,
    "playerScore": 4.7,
    "baseLikes": 2718,
    "arabicSupport": false,
    "summaryAr": "صيد وحوش عملاقة عبر بيئات ديناميكية متغيرة الطقس مع لعب تعاوني عبر المنصات.",
    "summaryEn": "Seamless monster-hunting action with dynamic ecosystems and full cross-play.",
    "resolution": "4K / 60fps",
    "size": "75 GB",
    "age": "+12",
    "compatibility": [
      "PS5",
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 149,
        "price": 112,
        "discount": 25
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 161,
        "price": 134,
        "discount": 17
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 156,
        "price": 125,
        "discount": 20
      }
    ]
  },
  {
    "id": "split-fiction",
    "slug": "split-fiction",
    "title": "Split Fiction",
    "titleAr": "سبليت فيكشن",
    "genre": "coop",
    "developer": "Hazelight Studios",
    "releaseDate": "2025-03-06",
    "releaseEn": "Mar 6, 2025",
    "releaseAr": "6 مارس 2025",
    "isNew": true,
    "portrait": false,
    "criticScore": 91,
    "playerScore": 4.8,
    "baseLikes": 2893,
    "arabicSupport": false,
    "summaryAr": "أفضل تجربة تعاونية لشخصين؛ تنقل مبتكر بين عوالم الخيال العلمي والفانتازيا.",
    "summaryEn": "Inventive two-player co-op adventure jumping between sci-fi and fantasy worlds.",
    "resolution": "4K / 60fps · Friend's Pass",
    "size": "65 GB",
    "age": "+12",
    "compatibility": [
      "PS5",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch 2"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 189,
        "price": 189,
        "discount": 0
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 204,
        "price": 204,
        "discount": 0
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 198,
        "price": 198,
        "discount": 0
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 200,
        "price": 200,
        "discount": 0
      }
    ]
  },
  {
    "id": "spiderman-2",
    "slug": "spiderman-2",
    "title": "Marvel's Spider-Man 2",
    "titleAr": "سبايدرمان 2",
    "genre": "action",
    "developer": "Insomniac Games",
    "releaseDate": "2025-01-30",
    "releaseEn": "Jan 30, 2025",
    "releaseAr": "30 يناير 2025",
    "isNew": true,
    "portrait": false,
    "criticScore": 90,
    "playerScore": 4.7,
    "baseLikes": 3011,
    "arabicSupport": true,
    "summaryAr": "تأرجح بين أرجاء نيويورك ببيتر باركر ومايلز موراليس مع دبلجة وترجمة عربية رسمية.",
    "summaryEn": "Swing across an expanded New York as Peter Parker and Miles Morales.",
    "resolution": "4K / 60fps · Ray Tracing",
    "size": "110 GB",
    "age": "+16",
    "compatibility": [
      "PS5",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 259,
        "price": 174,
        "discount": 33
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 280,
        "price": 210,
        "discount": 25
      }
    ]
  },
  {
    "id": "hades-ii",
    "slug": "hades-ii",
    "title": "Hades II",
    "titleAr": "هاديس 2",
    "genre": "indie",
    "developer": "Supergiant Games",
    "releaseDate": "2025-09-25",
    "releaseEn": "Sep 25, 2025",
    "releaseAr": "25 سبتمبر 2025",
    "isNew": true,
    "portrait": false,
    "criticScore": 94,
    "playerScore": 4.9,
    "baseLikes": 2324,
    "arabicSupport": false,
    "summaryAr": "أكشن روجلايك مرسومة باليد بإيقاع سريع وحفظ سحابي مشترك بين PC و Switch 2.",
    "summaryEn": "Hand-painted mythological roguelike with fluid combat and cross-save.",
    "resolution": "4K / 120fps (S2/PC) · 60fps (S1)",
    "size": "10 GB",
    "age": "+12",
    "compatibility": [
      "Steam / PC",
      "Nintendo Switch 2",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 61,
        "price": 37,
        "discount": 40
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 65,
        "price": 52,
        "discount": 20
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 56,
        "price": 34,
        "discount": 40
      }
    ]
  },
  {
    "id": "silksong",
    "slug": "silksong",
    "title": "Hollow Knight: Silksong",
    "titleAr": "هولو نايت: سيلكسونج",
    "genre": "indie",
    "developer": "Team Cherry",
    "releaseDate": "2025-09-04",
    "releaseEn": "Sep 4, 2025",
    "releaseAr": "4 سبتمبر 2025",
    "isNew": true,
    "portrait": false,
    "criticScore": 90,
    "playerScore": 4.7,
    "baseLikes": 2385,
    "arabicSupport": false,
    "summaryAr": "المغامرة المنتظرة طويلاً في مملكة مسكونة بالحرير والألحان بأداء 120 إطاراً.",
    "summaryEn": "The long-awaited sequel in a haunted kingdom of silk and song.",
    "resolution": "4K / 120fps (S2/PC) · 60fps (S1)",
    "size": "9 GB",
    "age": "+7",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch 2",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 41,
        "price": 31,
        "discount": 25
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 44,
        "price": 37,
        "discount": 17
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 43,
        "price": 34,
        "discount": 20
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 43,
        "price": 43,
        "discount": 0
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 38,
        "price": 28,
        "discount": 25
      }
    ]
  },
  {
    "id": "witcher-3",
    "slug": "witcher-3",
    "title": "The Witcher 3: Wild Hunt",
    "titleAr": "ذا ويتشر 3",
    "genre": "rpg",
    "developer": "CD Projekt Red",
    "releaseDate": "2015-05-18",
    "releaseEn": "May 18, 2015",
    "releaseAr": "18 مايو 2015",
    "isNew": false,
    "portrait": false,
    "criticScore": 93,
    "playerScore": 4.9,
    "baseLikes": 2579,
    "arabicSupport": true,
    "summaryAr": "واحدة من أعظم ألعاب تقمّص الأدوار في التاريخ مع ترجمة عربية رسمية وتحديث الجيل الجديد.",
    "summaryEn": "Timeless fantasy RPG masterpiece enhanced with Arabic localization and ray tracing.",
    "resolution": "4K / 60fps · Switch 720p",
    "size": "55 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 149,
        "price": 60,
        "discount": 60
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 161,
        "price": 77,
        "discount": 52
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 156,
        "price": 70,
        "discount": 55
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 137,
        "price": 68,
        "discount": 50
      }
    ]
  },
  {
    "id": "gta-v",
    "slug": "gta-v",
    "title": "Grand Theft Auto V",
    "titleAr": "جراند ثيفت أوتو V",
    "genre": "action",
    "developer": "Rockstar Games",
    "releaseDate": "2015-04-13",
    "releaseEn": "Apr 13, 2015",
    "releaseAr": "13 أبريل 2015",
    "isNew": false,
    "portrait": false,
    "criticScore": 96,
    "playerScore": 5.0,
    "baseLikes": 2773,
    "arabicSupport": false,
    "summaryAr": "تجربة العالم المفتوح الشهيرة في لوس سانتوس مع طور القصة وGTA Online.",
    "summaryEn": "Rockstar's iconic Los Santos sandbox featuring story mode and GTA Online.",
    "resolution": "4K / 60fps",
    "size": "105 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Xbox One",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 129,
        "price": 129,
        "discount": 0
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 139,
        "price": 139,
        "discount": 0
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 135,
        "price": 135,
        "discount": 0
      }
    ]
  },
  {
    "id": "hogwarts-legacy",
    "slug": "hogwarts-legacy",
    "title": "Hogwarts Legacy",
    "titleAr": "هوجورتس ليجاسي",
    "genre": "rpg",
    "developer": "Avalanche Software",
    "releaseDate": "2023-02-10",
    "releaseEn": "Feb 10, 2023",
    "releaseAr": "10 فبراير 2023",
    "isNew": false,
    "portrait": false,
    "criticScore": 83,
    "playerScore": 4.4,
    "baseLikes": 2663,
    "arabicSupport": true,
    "summaryAr": "عش تجربة مدرسة السحر واستكشف القلعة والمناطق المحيطة بها مع ترجمة عربية.",
    "summaryEn": "Open-world action RPG set in the 1800s wizarding world.",
    "resolution": "4K / 60fps · Switch 2 Enhanced",
    "size": "72 GB",
    "age": "+12",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch 2",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 224,
        "price": 22,
        "discount": 90
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 242,
        "price": 44,
        "discount": 82
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 235,
        "price": 35,
        "discount": 85
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 237,
        "price": 166,
        "discount": 30
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 206,
        "price": 103,
        "discount": 50
      }
    ]
  },
  {
    "id": "re4-remake",
    "slug": "re4-remake",
    "title": "Resident Evil 4",
    "titleAr": "رزدنت إيفل 4 ريميك",
    "genre": "action",
    "developer": "Capcom",
    "releaseDate": "2023-03-23",
    "releaseEn": "Mar 23, 2023",
    "releaseAr": "23 مارس 2023",
    "isNew": false,
    "portrait": false,
    "criticScore": 91,
    "playerScore": 4.8,
    "baseLikes": 2952,
    "arabicSupport": true,
    "summaryAr": "إعادة إحياء مثالية لإحدى أشهر ألعاب الرعب والأكشن مع دعم العربية الكامل.",
    "summaryEn": "Masterful remake of the survival-horror classic with modern combat.",
    "resolution": "4K / 60fps",
    "size": "58 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 131,
        "price": 33,
        "discount": 75
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 141,
        "price": 47,
        "discount": 67
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 138,
        "price": 41,
        "discount": 70
      }
    ]
  },
  {
    "id": "ghost-of-tsushima",
    "slug": "ghost-of-tsushima",
    "title": "Ghost of Tsushima",
    "titleAr": "شبح تسوشيما",
    "genre": "action",
    "developer": "Sucker Punch",
    "releaseDate": "2024-05-16",
    "releaseEn": "May 16, 2024",
    "releaseAr": "16 مايو 2024",
    "isNew": false,
    "portrait": false,
    "criticScore": 88,
    "playerScore": 4.6,
    "baseLikes": 2132,
    "arabicSupport": true,
    "summaryAr": "ملحمة ساموراي بصرية آسرة في جزيرة تسوشيما اليابانية مع ترجمة عربية رسمية.",
    "summaryEn": "Gorgeous samurai open-world epic set on feudal Tsushima Island.",
    "resolution": "4K / 60fps+",
    "size": "75 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "PS4",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 259,
        "price": 130,
        "discount": 50
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 280,
        "price": 162,
        "discount": 42
      }
    ]
  },
  {
    "id": "tlou-part-1",
    "slug": "tlou-part-1",
    "title": "The Last of Us Part I",
    "titleAr": "ذا لاست أوف أس بارت 1",
    "genre": "action",
    "developer": "Naughty Dog",
    "releaseDate": "2023-03-28",
    "releaseEn": "Mar 28, 2023",
    "releaseAr": "28 مارس 2023",
    "isNew": false,
    "portrait": false,
    "criticScore": 89,
    "playerScore": 4.7,
    "baseLikes": 2288,
    "arabicSupport": true,
    "summaryAr": "واحدة من أقوى القصص الدرامية في عالم الألعاب بإعادة بناء رسومية مذهلة.",
    "summaryEn": "Emotional survival drama rebuilt from the ground up for modern hardware.",
    "resolution": "4K / 60fps",
    "size": "85 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 259,
        "price": 130,
        "discount": 50
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 280,
        "price": 162,
        "discount": 42
      }
    ]
  },
  {
    "id": "horizon-fw",
    "slug": "horizon-fw",
    "title": "Horizon Forbidden West",
    "titleAr": "هورايزن الغرب المحظور",
    "genre": "action",
    "developer": "Guerrilla Games",
    "releaseDate": "2024-03-21",
    "releaseEn": "Mar 21, 2024",
    "releaseAr": "21 مارس 2024",
    "isNew": false,
    "portrait": false,
    "criticScore": 88,
    "playerScore": 4.6,
    "baseLikes": 2406,
    "arabicSupport": true,
    "summaryAr": "مغامرة ألوي عبر الغرب المحظور المليء بالآلات العملاقة مع ترجمة عربية كاملة.",
    "summaryEn": "Explore a lush post-apocalyptic frontier teeming with colossal machines.",
    "resolution": "4K / 60fps",
    "size": "122 GB",
    "age": "+16",
    "compatibility": [
      "PS5",
      "PS4",
      "Steam / PC"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 229,
        "price": 229,
        "discount": 0
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 247,
        "price": 247,
        "discount": 0
      }
    ]
  },
  {
    "id": "sekiro",
    "slug": "sekiro",
    "title": "Sekiro: Shadows Die Twice",
    "titleAr": "سيكيرو",
    "genre": "action",
    "developer": "FromSoftware",
    "releaseDate": "2019-03-21",
    "releaseEn": "Mar 21, 2019",
    "releaseAr": "21 مارس 2019",
    "isNew": false,
    "portrait": false,
    "criticScore": 88,
    "playerScore": 4.6,
    "baseLikes": 2543,
    "arabicSupport": false,
    "summaryAr": "قتال سيوف دقيق ومكافئ في اليابان القديمة من استوديو FromSoftware.",
    "summaryEn": "Precision samurai combat game awarded Game of the Year 2019.",
    "resolution": "4K / 60fps",
    "size": "25 GB",
    "age": "+18",
    "compatibility": [
      "PS4",
      "Xbox One",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 229,
        "price": 114,
        "discount": 50
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 247,
        "price": 143,
        "discount": 42
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 240,
        "price": 132,
        "discount": 45
      }
    ]
  },
  {
    "id": "dark-souls-3",
    "slug": "dark-souls-3",
    "title": "Dark Souls III",
    "titleAr": "دارك سولز 3",
    "genre": "rpg",
    "developer": "FromSoftware",
    "releaseDate": "2016-04-11",
    "releaseEn": "Apr 11, 2016",
    "releaseAr": "11 أبريل 2016",
    "isNew": false,
    "portrait": false,
    "criticScore": 89,
    "playerScore": 4.7,
    "baseLikes": 2699,
    "arabicSupport": false,
    "summaryAr": "كلاسيكية الصعوبة والتحدي — مثال ممتاز لمتابعة السعر وتفعيل التنبيه عند نزول تخفيض!",
    "summaryEn": "Acclaimed dark fantasy RPG — currently full price, ideal for discount alerts.",
    "resolution": "4K / 60fps (PC)",
    "size": "25 GB",
    "age": "+16",
    "compatibility": [
      "PS4",
      "Xbox One",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 299,
        "price": 299,
        "discount": 0
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 323,
        "price": 323,
        "discount": 0
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 314,
        "price": 314,
        "discount": 0
      }
    ]
  },
  {
    "id": "starfield",
    "slug": "starfield",
    "title": "Starfield",
    "titleAr": "ستارفيلد",
    "genre": "rpg",
    "developer": "Bethesda",
    "releaseDate": "2023-09-05",
    "releaseEn": "Sep 5, 2023",
    "releaseAr": "5 سبتمبر 2023",
    "isNew": false,
    "portrait": false,
    "criticScore": 85,
    "playerScore": 4.5,
    "baseLikes": 2760,
    "arabicSupport": false,
    "summaryAr": "مغامرة فضاء واسعة تتيح لك بناء سفينتك واستكشاف مئات الكواكب.",
    "summaryEn": "Bethesda's expansive sci-fi RPG spanning hundreds of star systems.",
    "resolution": "4K / 60fps (PC/XSX)",
    "size": "125 GB",
    "age": "+18",
    "compatibility": [
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 199,
        "price": 100,
        "discount": 50
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 209,
        "price": 115,
        "discount": 45
      }
    ]
  },
  {
    "id": "halo-infinite",
    "slug": "halo-infinite",
    "title": "Halo Infinite",
    "titleAr": "هالو إنفينيت",
    "genre": "action",
    "developer": "Halo Studios",
    "releaseDate": "2021-11-15",
    "releaseEn": "Nov 15, 2021",
    "releaseAr": "15 نوفمبر 2021",
    "isNew": false,
    "portrait": false,
    "criticScore": 87,
    "playerScore": 4.5,
    "baseLikes": 2935,
    "arabicSupport": false,
    "summaryAr": "قصة ماستر شيف في عالم مفتوح مع طور لعب جماعي تنافسي مجاني.",
    "summaryEn": "Master Chief's open-ended campaign alongside classic arena multiplayer.",
    "resolution": "4K / 60–120fps",
    "size": "50 GB",
    "age": "+16",
    "compatibility": [
      "Xbox Series X|S",
      "Xbox One",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 229,
        "price": 229,
        "discount": 0
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 240,
        "price": 240,
        "discount": 0
      }
    ]
  },
  {
    "id": "it-takes-two",
    "slug": "it-takes-two",
    "title": "It Takes Two",
    "titleAr": "إت تيكس تو",
    "genre": "coop",
    "developer": "Hazelight Studios",
    "releaseDate": "2021-03-25",
    "releaseEn": "Mar 25, 2021",
    "releaseAr": "25 مارس 2021",
    "isNew": false,
    "portrait": false,
    "criticScore": 89,
    "playerScore": 4.7,
    "baseLikes": 2210,
    "arabicSupport": false,
    "summaryAr": "أفضل لعبة تعاونية عائلية على الإطلاق — مخصصة للعب لشخصين.",
    "summaryEn": "Award-winning co-op platformer packed with ever-changing gameplay ideas.",
    "resolution": "4K / 60fps · Switch 720p",
    "size": "43 GB",
    "age": "+12",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 149,
        "price": 30,
        "discount": 80
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 161,
        "price": 45,
        "discount": 72
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 156,
        "price": 39,
        "discount": 75
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 137,
        "price": 68,
        "discount": 50
      }
    ]
  },
  {
    "id": "tekken-8",
    "slug": "tekken-8",
    "title": "Tekken 8",
    "titleAr": "تيكن 8",
    "genre": "fighting",
    "developer": "Bandai Namco",
    "releaseDate": "2024-01-25",
    "releaseEn": "Jan 25, 2024",
    "releaseAr": "25 يناير 2024",
    "isNew": false,
    "portrait": false,
    "criticScore": 91,
    "playerScore": 4.8,
    "baseLikes": 2385,
    "arabicSupport": true,
    "summaryAr": "أقوى عودة لسلسلة القتال الشهيرة برسوم Unreal Engine 5 وقوائم عربية.",
    "summaryEn": "Explosive next-gen fighting game built on Unreal Engine 5.",
    "resolution": "4K / 60fps",
    "size": "100 GB",
    "age": "+12",
    "compatibility": [
      "PS5",
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 131,
        "price": 79,
        "discount": 40
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 141,
        "price": 96,
        "discount": 32
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 138,
        "price": 90,
        "discount": 35
      }
    ]
  },
  {
    "id": "street-fighter-6",
    "slug": "street-fighter-6",
    "title": "Street Fighter 6",
    "titleAr": "ستريت فايتر 6",
    "genre": "fighting",
    "developer": "Capcom",
    "releaseDate": "2023-06-01",
    "releaseEn": "Jun 1, 2023",
    "releaseAr": "1 يونيو 2023",
    "isNew": false,
    "portrait": false,
    "criticScore": 92,
    "playerScore": 4.8,
    "baseLikes": 2541,
    "arabicSupport": true,
    "summaryAr": "أيقونة ألعاب القتال مع طور World Tour وتوافق جديد على Nintendo Switch 2.",
    "summaryEn": "Modernized fighting classic with World Tour mode and Switch 2 support.",
    "resolution": "4K / 60fps · Switch 2 Cross-Play",
    "size": "60 GB",
    "age": "+12",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch 2"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 130,
        "price": 65,
        "discount": 50
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 140,
        "price": 81,
        "discount": 42
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 136,
        "price": 75,
        "discount": 45
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 138,
        "price": 97,
        "discount": 30
      }
    ]
  },
  {
    "id": "fc-25",
    "slug": "fc-25",
    "title": "EA SPORTS FC 25",
    "titleAr": "إي إيه سبورتس FC 25",
    "genre": "sports",
    "developer": "EA Sports",
    "releaseDate": "2024-09-26",
    "releaseEn": "Sep 26, 2024",
    "releaseAr": "26 سبتمبر 2024",
    "isNew": false,
    "portrait": false,
    "criticScore": 78,
    "playerScore": 4.1,
    "baseLikes": 2412,
    "arabicSupport": true,
    "summaryAr": "محاكاة كرة القدم الأشهر مع تعليق وقوائم عربية كاملة وطور Rush السريع.",
    "summaryEn": "World's leading football game featuring Rush 5v5 and full Arabic commentary.",
    "resolution": "4K / 60fps · Switch 30fps",
    "size": "52 GB",
    "age": "+3",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch 2",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 269,
        "price": 202,
        "discount": 25
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 291,
        "price": 242,
        "discount": 17
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 282,
        "price": 226,
        "discount": 20
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 285,
        "price": 285,
        "discount": 0
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 247,
        "price": 185,
        "discount": 25
      }
    ]
  },
  {
    "id": "persona-5-royal",
    "slug": "persona-5-royal",
    "title": "Persona 5 Royal",
    "titleAr": "بيرسونا 5 رويال",
    "genre": "rpg",
    "developer": "Atlus",
    "releaseDate": "2022-10-20",
    "releaseEn": "Oct 20, 2022",
    "releaseAr": "20 أكتوبر 2022",
    "isNew": false,
    "portrait": false,
    "criticScore": 95,
    "playerScore": 5.0,
    "baseLikes": 2872,
    "arabicSupport": false,
    "summaryAr": "واحدة من أروع ألعاب JRPG في التاريخ بموسيقى وتصميم فني لا مثيل له.",
    "summaryEn": "Stylish, unforgettable JRPG with over 100 hours of story and music.",
    "resolution": "4K / 60–120fps · Switch 30fps",
    "size": "41 GB",
    "age": "+16",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 250,
        "price": 75,
        "discount": 70
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 270,
        "price": 103,
        "discount": 62
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 262,
        "price": 92,
        "discount": 65
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 230,
        "price": 115,
        "discount": 50
      }
    ]
  },
  {
    "id": "metaphor",
    "slug": "metaphor",
    "title": "Metaphor: ReFantazio",
    "titleAr": "ميتافور: ريفانتازيو",
    "genre": "rpg",
    "developer": "Atlus",
    "releaseDate": "2024-10-10",
    "releaseEn": "Oct 10, 2024",
    "releaseAr": "10 أكتوبر 2024",
    "isNew": false,
    "portrait": false,
    "criticScore": 92,
    "playerScore": 4.8,
    "baseLikes": 2952,
    "arabicSupport": false,
    "summaryAr": "فانتازيا ملحمية جديدة من مبدعي Persona 5 حصدت إشادة نقدية استثنائية.",
    "summaryEn": "Acclaimed high-fantasy RPG from the creators of Persona 5.",
    "resolution": "4K / 60fps",
    "size": "85 GB",
    "age": "+16",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 150,
        "price": 120,
        "discount": 20
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 162,
        "price": 143,
        "discount": 12
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 158,
        "price": 134,
        "discount": 15
      }
    ]
  },
  {
    "id": "diablo-iv",
    "slug": "diablo-iv",
    "title": "Diablo IV",
    "titleAr": "ديابلو 4",
    "genre": "rpg",
    "developer": "Blizzard",
    "releaseDate": "2023-10-17",
    "releaseEn": "Oct 17, 2023",
    "releaseAr": "17 أكتوبر 2023",
    "isNew": false,
    "portrait": false,
    "criticScore": 86,
    "playerScore": 4.5,
    "baseLikes": 2075,
    "arabicSupport": false,
    "summaryAr": "أكشن RPG مظلمة بعالم مشترك ومواسم متجددة مع دعم اللعب المشترك.",
    "summaryEn": "Dark shared-world action RPG packed with loot and seasonal content.",
    "resolution": "4K / 60fps",
    "size": "90 GB",
    "age": "+18",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 188,
        "price": 113,
        "discount": 40
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 203,
        "price": 138,
        "discount": 32
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 197,
        "price": 128,
        "discount": 35
      }
    ]
  },
  {
    "id": "no-mans-sky",
    "slug": "no-mans-sky",
    "title": "No Man's Sky",
    "titleAr": "نو مانز سكاي",
    "genre": "indie",
    "developer": "Hello Games",
    "releaseDate": "2016-08-12",
    "releaseEn": "Aug 12, 2016",
    "releaseAr": "12 أغسطس 2016",
    "isNew": false,
    "portrait": false,
    "criticScore": 61,
    "playerScore": 4.1,
    "baseLikes": 1737,
    "arabicSupport": false,
    "summaryAr": "استكشف كوناً لانهائياً مع عشرات التحديثات المجانية ودعم نسخة Switch 2 المطوّرة.",
    "summaryEn": "Infinite sci-fi exploration game enhanced with years of free expansions.",
    "resolution": "4K / 60fps · Switch 2 Upgraded",
    "size": "18 GB",
    "age": "+7",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch 2",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 115,
        "price": 46,
        "discount": 60
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 124,
        "price": 60,
        "discount": 52
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 121,
        "price": 54,
        "discount": 55
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 122,
        "price": 85,
        "discount": 30
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 106,
        "price": 53,
        "discount": 50
      }
    ]
  },
  {
    "id": "hollow-knight",
    "slug": "hollow-knight",
    "title": "Hollow Knight",
    "titleAr": "هولو نايت",
    "genre": "indie",
    "developer": "Team Cherry",
    "releaseDate": "2017-02-24",
    "releaseEn": "Feb 24, 2017",
    "releaseAr": "24 فبراير 2017",
    "isNew": false,
    "portrait": false,
    "criticScore": 87,
    "playerScore": 4.5,
    "baseLikes": 2368,
    "arabicSupport": false,
    "summaryAr": "تحفة إندي مرسومة باليد تجمع الاستكشاف العميق والتحدي المتقن بسعر رائع.",
    "summaryEn": "Hand-drawn indie classic of exploration, atmosphere, and tight combat.",
    "resolution": "1080p / 60fps",
    "size": "9 GB",
    "age": "+7",
    "compatibility": [
      "PS4",
      "Xbox One",
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 33,
        "price": 16,
        "discount": 50
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 36,
        "price": 21,
        "discount": 42
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 35,
        "price": 19,
        "discount": 45
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 30,
        "price": 15,
        "discount": 50
      }
    ]
  },
  {
    "id": "hades",
    "slug": "hades",
    "title": "Hades",
    "titleAr": "هاديس",
    "genre": "indie",
    "developer": "Supergiant Games",
    "releaseDate": "2020-09-17",
    "releaseEn": "Sep 17, 2020",
    "releaseAr": "17 سبتمبر 2020",
    "isNew": false,
    "portrait": false,
    "criticScore": 93,
    "playerScore": 4.9,
    "baseLikes": 2619,
    "arabicSupport": false,
    "summaryAr": "أفضل مدخل لعالم الروجلـايك بقصة ممتعة وأداء مذهل على جميع الأجهزة.",
    "summaryEn": "Award-winning mythological roguelike built for endless replayability.",
    "resolution": "4K / 60fps · Switch 60fps",
    "size": "15 GB",
    "age": "+12",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 51,
        "price": 13,
        "discount": 75
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 55,
        "price": 18,
        "discount": 67
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 54,
        "price": 16,
        "discount": 70
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 47,
        "price": 24,
        "discount": 50
      }
    ]
  },
  {
    "id": "stardew-valley",
    "slug": "stardew-valley",
    "title": "Stardew Valley",
    "titleAr": "ستاردو فالي",
    "genre": "indie",
    "developer": "ConcernedApe",
    "releaseDate": "2016-02-26",
    "releaseEn": "Feb 26, 2016",
    "releaseAr": "26 فبراير 2016",
    "isNew": false,
    "portrait": false,
    "criticScore": 89,
    "playerScore": 4.7,
    "baseLikes": 2680,
    "arabicSupport": false,
    "summaryAr": "مزرعة هادئة ومحبوبة للعب الفردي أو مع الأصدقاء على الجهاز المحمول أو الكمبيوتر.",
    "summaryEn": "Beloved cozy farming sim playable solo or in online co-op.",
    "resolution": "1080p / 60fps",
    "size": "1 GB",
    "age": "+7",
    "compatibility": [
      "PS4",
      "Xbox One",
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 47,
        "price": 28,
        "discount": 40
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 51,
        "price": 35,
        "discount": 32
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 49,
        "price": 32,
        "discount": 35
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 43,
        "price": 26,
        "discount": 40
      }
    ]
  },
  {
    "id": "balatro",
    "slug": "balatro",
    "title": "Balatro",
    "titleAr": "بالاترو",
    "genre": "indie",
    "developer": "LocalThunk",
    "releaseDate": "2024-02-20",
    "releaseEn": "Feb 20, 2024",
    "releaseAr": "20 فبراير 2024",
    "isNew": false,
    "portrait": false,
    "criticScore": 90,
    "playerScore": 4.7,
    "baseLikes": 2836,
    "arabicSupport": false,
    "summaryAr": "لعبة البطاقات الإدمانية التي فازت بجوائز عالمية وتعمل بسلاسة على كل جهاز.",
    "summaryEn": "Hypnotic poker-inspired deckbuilder crowned Indie Game of the Year.",
    "resolution": "1080p / 60fps",
    "size": "500 MB",
    "age": "+12",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 33,
        "price": 26,
        "discount": 20
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 36,
        "price": 32,
        "discount": 12
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 35,
        "price": 30,
        "discount": 15
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 30,
        "price": 24,
        "discount": 20
      }
    ]
  },
  {
    "id": "cuphead",
    "slug": "cuphead",
    "title": "Cuphead",
    "titleAr": "كب هيد",
    "genre": "indie",
    "developer": "Studio MDHR",
    "releaseDate": "2017-09-29",
    "releaseEn": "Sep 29, 2017",
    "releaseAr": "29 سبتمبر 2017",
    "isNew": false,
    "portrait": false,
    "criticScore": 88,
    "playerScore": 4.6,
    "baseLikes": 2935,
    "arabicSupport": false,
    "summaryAr": "رسوم كرتونية يدوية مستوحاة من الثلاثينيات وتحديات زعماء ممتعة لشخص أو اثنين.",
    "summaryEn": "1930s cartoon-style run-and-gun action game crafted frame by frame.",
    "resolution": "1080p / 60fps",
    "size": "4 GB",
    "age": "+7",
    "compatibility": [
      "PS4",
      "Xbox One",
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 56,
        "price": 39,
        "discount": 30
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 60,
        "price": 47,
        "discount": 22
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 59,
        "price": 44,
        "discount": 25
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 52,
        "price": 36,
        "discount": 30
      }
    ]
  },
  {
    "id": "celeste",
    "slug": "celeste",
    "title": "Celeste",
    "titleAr": "سيليست",
    "genre": "indie",
    "developer": "Maddy Makes Games",
    "releaseDate": "2018-01-25",
    "releaseEn": "Jan 25, 2018",
    "releaseAr": "25 يناير 2018",
    "isNew": false,
    "portrait": false,
    "criticScore": 88,
    "playerScore": 4.6,
    "baseLikes": 2172,
    "arabicSupport": false,
    "summaryAr": "واحدة من أدق وأجمل ألعاب المنصات مع موسيقى مؤثرة وقصة ملهمة.",
    "summaryEn": "Precision platformer celebrated for tight controls and heartfelt story.",
    "resolution": "1080p / 60fps",
    "size": "1.2 GB",
    "age": "+7",
    "compatibility": [
      "PS4",
      "Xbox One",
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 47,
        "price": 12,
        "discount": 75
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 51,
        "price": 17,
        "discount": 67
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 49,
        "price": 15,
        "discount": 70
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 43,
        "price": 22,
        "discount": 50
      }
    ]
  },
  {
    "id": "terraria",
    "slug": "terraria",
    "title": "Terraria",
    "titleAr": "تيراريا",
    "genre": "indie",
    "developer": "Re-Logic",
    "releaseDate": "2011-05-16",
    "releaseEn": "May 16, 2011",
    "releaseAr": "16 مايو 2011",
    "isNew": false,
    "portrait": false,
    "criticScore": 83,
    "playerScore": 4.4,
    "baseLikes": 2214,
    "arabicSupport": false,
    "summaryAr": "عالم بناء ومغامرة ثنائي الأبعاد بمحتوى ضخم جداً مع دعم اللعب الجماعي.",
    "summaryEn": "Massive 2D sandbox adventure of digging, building, and boss battles.",
    "resolution": "1080p / 60fps",
    "size": "1 GB",
    "age": "+12",
    "compatibility": [
      "PS4",
      "Xbox One",
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 22,
        "price": 11,
        "discount": 50
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 24,
        "price": 14,
        "discount": 42
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 23,
        "price": 13,
        "discount": 45
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 20,
        "price": 10,
        "discount": 50
      }
    ]
  },
  {
    "id": "subnautica",
    "slug": "subnautica",
    "title": "Subnautica",
    "titleAr": "سابنوتيكا",
    "genre": "indie",
    "developer": "Unknown Worlds",
    "releaseDate": "2018-01-23",
    "releaseEn": "Jan 23, 2018",
    "releaseAr": "23 يناير 2018",
    "isNew": false,
    "portrait": false,
    "criticScore": 87,
    "playerScore": 4.5,
    "baseLikes": 2427,
    "arabicSupport": false,
    "summaryAr": "نجاة واستكشاف مدهش في أعماق محيط فضائي غامض مليء بالأسرار.",
    "summaryEn": "Atmospheric underwater survival adventure set on an alien ocean planet.",
    "resolution": "4K / 60fps · Switch 30fps",
    "size": "20 GB",
    "age": "+7",
    "compatibility": [
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 128,
        "price": 32,
        "discount": 75
      },
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 138,
        "price": 46,
        "discount": 67
      },
      {
        "store": "xbox",
        "edition": "Series X|S / One",
        "editionAr": "نسخة Xbox",
        "original": 134,
        "price": 40,
        "discount": 70
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 118,
        "price": 59,
        "discount": 50
      }
    ]
  },
  {
    "id": "factorio",
    "slug": "factorio",
    "title": "Factorio",
    "titleAr": "فاكتوريو",
    "genre": "strategy",
    "developer": "Wube Software",
    "releaseDate": "2020-08-14",
    "releaseEn": "Aug 14, 2020",
    "releaseAr": "14 أغسطس 2020",
    "isNew": false,
    "portrait": false,
    "criticScore": 90,
    "playerScore": 4.7,
    "baseLikes": 2621,
    "arabicSupport": false,
    "summaryAr": "لعبة بناء المصانع الأسطورية — لا تحصل على تخفيضات تقريباً، أضفها للمتابعة في حال تغير السعر!",
    "summaryEn": "Legendary factory automation sim — famous for rarely going on sale. Watch it here!",
    "resolution": "4K / 60fps",
    "size": "3 GB",
    "age": "+7",
    "compatibility": [
      "Steam / PC",
      "Nintendo Switch"
    ],
    "shotsCount": 3,
    "offers": [
      {
        "store": "steam",
        "edition": "PC / Steam",
        "editionAr": "نسخة PC / Steam",
        "original": 120,
        "price": 120,
        "discount": 0
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 110,
        "price": 110,
        "discount": 0
      }
    ]
  },
  {
    "id": "mario-kart-world",
    "slug": "mario-kart-world",
    "title": "Mario Kart World",
    "titleAr": "ماريو كارت وورلد",
    "genre": "racing",
    "developer": "Nintendo EPD",
    "releaseDate": "2025-06-05",
    "releaseEn": "Jun 5, 2025",
    "releaseAr": "5 يونيو 2025",
    "isNew": true,
    "portrait": true,
    "criticScore": 88,
    "playerScore": 4.6,
    "baseLikes": 2720,
    "arabicSupport": false,
    "summaryAr": "حصري بالكامل لـ Nintendo Switch 2 — عالم مفتوح وسباقات حتى 24 لاعباً. لا تعمل على Switch الأصلي.",
    "summaryEn": "Switch 2 exclusive open-world kart racer for up to 24 players. Not on original Switch.",
    "resolution": "4K / 60fps (Docked) · 1080p Handheld",
    "size": "24 GB",
    "age": "+3",
    "compatibility": [
      "Nintendo Switch 2"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 299,
        "price": 299,
        "discount": 0
      }
    ]
  },
  {
    "id": "dk-bananza",
    "slug": "dk-bananza",
    "title": "Donkey Kong Bananza",
    "titleAr": "دونكي كونج بانانزا",
    "genre": "platformer",
    "developer": "Nintendo EPD",
    "releaseDate": "2025-07-17",
    "releaseEn": "Jul 17, 2025",
    "releaseAr": "17 يوليو 2025",
    "isNew": true,
    "portrait": true,
    "criticScore": 91,
    "playerScore": 4.8,
    "baseLikes": 2914,
    "arabicSupport": false,
    "summaryAr": "مغامرة منصات ثلاثية الأبعاد حصرية لـ Nintendo Switch 2 ببيئات قابلة للتدمير بالكامل.",
    "summaryEn": "Destructible 3D platforming adventure built exclusively for Nintendo Switch 2.",
    "resolution": "4K / 60fps",
    "size": "19 GB",
    "age": "+7",
    "compatibility": [
      "Nintendo Switch 2"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 269,
        "price": 229,
        "discount": 15
      }
    ]
  },
  {
    "id": "metroid-prime-4",
    "slug": "metroid-prime-4",
    "title": "Metroid Prime 4: Beyond",
    "titleAr": "ميترويد برايم 4: بيوند",
    "genre": "action",
    "developer": "Retro Studios",
    "releaseDate": "2025-12-04",
    "releaseEn": "Dec 4, 2025",
    "releaseAr": "4 ديسمبر 2025",
    "isNew": true,
    "portrait": true,
    "criticScore": 89,
    "playerScore": 4.7,
    "baseLikes": 2113,
    "arabicSupport": false,
    "summaryAr": "تتوفر بنسختين منفصلتين: Switch 2 بدقة 4K/120fps، ونسخة Switch الأصلي بدقة 1080p/60fps.",
    "summaryEn": "Separate editions for Switch 2 (4K/120fps mouse controls) and original Switch.",
    "resolution": "4K/60 or 1080p/120 (S2) · 60fps (S1)",
    "size": "22 GB",
    "age": "+12",
    "compatibility": [
      "Nintendo Switch 2",
      "Nintendo Switch"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 269,
        "price": 242,
        "discount": 10
      },
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 269,
        "price": 269,
        "discount": 0
      }
    ]
  },
  {
    "id": "zelda-totk",
    "slug": "zelda-totk",
    "title": "The Legend of Zelda: Tears of the Kingdom",
    "titleAr": "زيلدا: دموع المملكة",
    "genre": "action",
    "developer": "Nintendo EPD",
    "releaseDate": "2023-05-12",
    "releaseEn": "May 12, 2023",
    "releaseAr": "12 مايو 2023",
    "isNew": false,
    "portrait": true,
    "criticScore": 96,
    "playerScore": 5.0,
    "baseLikes": 2383,
    "arabicSupport": false,
    "summaryAr": "تحفة Nintendo Switch الأصلية (وتدعم حزمة ترقية مدفوعة للأداء العالي على Switch 2).",
    "summaryEn": "Original Switch masterpiece with an optional Switch 2 Edition performance upgrade.",
    "resolution": "900p/30fps (S1) · 4K/60fps (S2 Pack)",
    "size": "16 GB",
    "age": "+12",
    "compatibility": [
      "Nintendo Switch",
      "Nintendo Switch 2"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 269,
        "price": 269,
        "discount": 0
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 285,
        "price": 285,
        "discount": 0
      }
    ]
  },
  {
    "id": "zelda-botw",
    "slug": "zelda-botw",
    "title": "The Legend of Zelda: Breath of the Wild",
    "titleAr": "زيلدا: نفس البرية",
    "genre": "action",
    "developer": "Nintendo EPD",
    "releaseDate": "2017-03-03",
    "releaseEn": "Mar 3, 2017",
    "releaseAr": "3 مارس 2017",
    "isNew": false,
    "portrait": true,
    "criticScore": 97,
    "playerScore": 5.0,
    "baseLikes": 2539,
    "arabicSupport": false,
    "summaryAr": "العالم المفتوح الذي أعاد تعريف ألعاب المغامرات على Nintendo Switch.",
    "summaryEn": "Genre-defining open-world classic originally launched on Nintendo Switch.",
    "resolution": "900p/30fps (S1) · 4K/60fps (S2 Pack)",
    "size": "14.4 GB",
    "age": "+12",
    "compatibility": [
      "Nintendo Switch",
      "Nintendo Switch 2"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 229,
        "price": 172,
        "discount": 25
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 243,
        "price": 243,
        "discount": 0
      }
    ]
  },
  {
    "id": "mario-odyssey",
    "slug": "mario-odyssey",
    "title": "Super Mario Odyssey",
    "titleAr": "سوبر ماريو أوديسي",
    "genre": "platformer",
    "developer": "Nintendo EPD",
    "releaseDate": "2017-10-27",
    "releaseEn": "Oct 27, 2017",
    "releaseAr": "27 أكتوبر 2017",
    "isNew": false,
    "portrait": true,
    "criticScore": 97,
    "playerScore": 5.0,
    "baseLikes": 2676,
    "arabicSupport": false,
    "summaryAr": "أشهر مغامرات ماريو ثلاثية الأبعاد على Switch الأصلي (وتعمل تلقائياً على Switch 2).",
    "summaryEn": "Joyful globe-trotting 3D Mario platformer for original Switch and compatible on S2.",
    "resolution": "900p / 60fps",
    "size": "5.7 GB",
    "age": "+7",
    "compatibility": [
      "Nintendo Switch"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 229,
        "price": 172,
        "discount": 25
      }
    ]
  },
  {
    "id": "mario-kart-8",
    "slug": "mario-kart-8",
    "title": "Mario Kart 8 Deluxe",
    "titleAr": "ماريو كارت 8 ديلوكس",
    "genre": "racing",
    "developer": "Nintendo EPD",
    "releaseDate": "2017-04-28",
    "releaseEn": "Apr 28, 2017",
    "releaseAr": "28 أبريل 2017",
    "isNew": false,
    "portrait": true,
    "criticScore": 92,
    "playerScore": 4.8,
    "baseLikes": 2718,
    "arabicSupport": false,
    "summaryAr": "أكثر ألعاب Switch الأصلي مبيعاً ومثالية للعب العائلي — منفصلة تماماً عن Mario Kart World.",
    "summaryEn": "Best-selling original Switch party racer — separate from Switch 2's Mario Kart World.",
    "resolution": "1080p / 60fps",
    "size": "6.8 GB",
    "age": "+3",
    "compatibility": [
      "Nintendo Switch"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 229,
        "price": 172,
        "discount": 25
      }
    ]
  },
  {
    "id": "smash-ultimate",
    "slug": "smash-ultimate",
    "title": "Super Smash Bros. Ultimate",
    "titleAr": "سوبر سماش برذرز ألتميت",
    "genre": "fighting",
    "developer": "Bandai Namco / Sora",
    "releaseDate": "2018-12-07",
    "releaseEn": "Dec 7, 2018",
    "releaseAr": "7 ديسمبر 2018",
    "isNew": false,
    "portrait": true,
    "criticScore": 93,
    "playerScore": 4.9,
    "baseLikes": 2874,
    "arabicSupport": false,
    "summaryAr": "أضخم لعبة قتال جماعية تضم أكثر من 80 شخصية محبوبة على Switch الأصلي.",
    "summaryEn": "Monumental crossover fighter featuring over 80 iconic gaming characters.",
    "resolution": "1080p / 60fps",
    "size": "17.3 GB",
    "age": "+12",
    "compatibility": [
      "Nintendo Switch"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 229,
        "price": 229,
        "discount": 0
      }
    ]
  },
  {
    "id": "animal-crossing-nh",
    "slug": "animal-crossing-nh",
    "title": "Animal Crossing: New Horizons",
    "titleAr": "أنيمال كروسينج: نيو هورايزنز",
    "genre": "indie",
    "developer": "Nintendo EPD",
    "releaseDate": "2020-03-20",
    "releaseEn": "Mar 20, 2020",
    "releaseAr": "20 مارس 2020",
    "isNew": false,
    "portrait": true,
    "criticScore": 90,
    "playerScore": 4.7,
    "baseLikes": 2954,
    "arabicSupport": false,
    "summaryAr": "اصنع جزيرتك الهادئة على Switch الأصلي مع تحديث Switch 2 الاختياري للدقة العالية.",
    "summaryEn": "Relaxing island life sim on Switch with optional Switch 2 Edition upgrade.",
    "resolution": "1080p / 30fps (S1) · Upgraded S2",
    "size": "10.2 GB",
    "age": "+3",
    "compatibility": [
      "Nintendo Switch",
      "Nintendo Switch 2"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "switch1",
        "edition": "Original Switch",
        "editionAr": "Switch الأصلي",
        "original": 229,
        "price": 183,
        "discount": 20
      },
      {
        "store": "switch2",
        "edition": "Switch 2 Edition",
        "editionAr": "نسخة Switch 2",
        "original": 243,
        "price": 243,
        "discount": 0
      }
    ]
  },
  {
    "id": "astro-bot",
    "slug": "astro-bot",
    "title": "Astro Bot",
    "titleAr": "أسترو بوت",
    "genre": "platformer",
    "developer": "Team Asobi",
    "releaseDate": "2024-09-06",
    "releaseEn": "Sep 6, 2024",
    "releaseAr": "6 سبتمبر 2024",
    "isNew": true,
    "portrait": true,
    "criticScore": 94,
    "playerScore": 4.9,
    "baseLikes": 2267,
    "arabicSupport": true,
    "summaryAr": "لعبة العام الحصرية لـ PlayStation 5؛ متعة منصات خالصة تستغل قدرات DualSense بالكامل.",
    "summaryEn": "PS5 Game of the Year celebration bursting with DualSense creativity.",
    "resolution": "4K / 60fps",
    "size": "37 GB",
    "age": "+7",
    "compatibility": [
      "PS5"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 269,
        "price": 269,
        "discount": 0
      }
    ]
  },
  {
    "id": "gran-turismo-7",
    "slug": "gran-turismo-7",
    "title": "Gran Turismo 7",
    "titleAr": "جران توريزمو 7",
    "genre": "racing",
    "developer": "Polyphony Digital",
    "releaseDate": "2022-03-04",
    "releaseEn": "Mar 4, 2022",
    "releaseAr": "4 مارس 2022",
    "isNew": false,
    "portrait": true,
    "criticScore": 87,
    "playerScore": 4.5,
    "baseLikes": 2271,
    "arabicSupport": true,
    "summaryAr": "محاكاة قيادة واقعية حصرية لـ PlayStation مع دعم PS VR2 وتعريب كامل.",
    "summaryEn": "PlayStation's flagship driving simulator supporting PS VR2 and 120Hz.",
    "resolution": "4K / 60–120fps",
    "size": "110 GB",
    "age": "+3",
    "compatibility": [
      "PS5",
      "PS4"
    ],
    "shotsCount": 1,
    "offers": [
      {
        "store": "playstation",
        "edition": "PS5 / PS4",
        "editionAr": "نسخة PlayStation",
        "original": 299,
        "price": 179,
        "discount": 40
      }
    ]
  }
];
