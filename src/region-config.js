/* ==========================================================
   LootDrop / mo24ad — Regional Store Configuration & Gregorian Dates
   Strictly separates store regions so prices from different
   regions are never mixed.
   ========================================================== */

window.REGION_STORES = {
  SA: {
    code: "SA",
    currency: "SAR",
    steamCC: "sa",
    labelAr: "السعودية (SAR)",
    labelEn: "Saudi Arabia (SAR)",
    flag: "🇸🇦",
    rateFromSAR: 1,
    prefix: false,
    symbolAr: "ر.س",
    symbolEn: "SAR",
  },
  US: {
    code: "US",
    currency: "USD",
    steamCC: "us",
    labelAr: "أمريكا (USD)",
    labelEn: "United States (USD)",
    flag: "🇺🇸",
    rateFromSAR: 0.2667,
    prefix: true,
    symbolAr: "$",
    symbolEn: "$",
  },
  AE: {
    code: "AE",
    currency: "AED",
    steamCC: "ae",
    labelAr: "الإمارات (AED)",
    labelEn: "UAE (AED)",
    flag: "🇦🇪",
    rateFromSAR: 0.979,
    prefix: false,
    symbolAr: "د.إ",
    symbolEn: "AED",
  },
  KW: {
    code: "KW",
    currency: "KWD",
    steamCC: "kw",
    labelAr: "الكويت (KWD)",
    labelEn: "Kuwait (KWD)",
    flag: "🇰🇼",
    rateFromSAR: 0.082,
    prefix: false,
    symbolAr: "د.ك",
    symbolEn: "KWD",
  },
  EU: {
    code: "EU",
    currency: "EUR",
    steamCC: "de",
    labelAr: "أوروبا (EUR)",
    labelEn: "Europe (EUR)",
    flag: "🇪🇺",
    rateFromSAR: 0.246,
    prefix: true,
    symbolAr: "€",
    symbolEn: "€",
  },
  GB: {
    code: "GB",
    currency: "GBP",
    steamCC: "gb",
    labelAr: "بريطانيا (GBP)",
    labelEn: "United Kingdom (GBP)",
    flag: "🇬🇧",
    rateFromSAR: 0.211,
    prefix: true,
    symbolAr: "£",
    symbolEn: "£",
  },
};

/* Force Gregorian calendar (never Hijri) in both Arabic & English */
window.formatGregorianDate = function (isoOrDate, lang = "ar", includeTime = false) {
  if (!isoOrDate) return lang === "ar" ? "غير محدد" : "TBA";
  try {
    const dt = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
    if (isNaN(dt.getTime())) return String(isoOrDate);
    const locale = lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-US-u-ca-gregory";
    const opts = includeTime
      ? { calendar: "gregory", year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }
      : { calendar: "gregory", year: "numeric", month: "short", day: "numeric" };
    return dt.toLocaleString(locale, opts);
  } catch {
    return String(isoOrDate);
  }
};

window.formatRegionalPrice = function (sarValue, regionCode = "SA", lang = "ar") {
  if (sarValue === null || sarValue === undefined || isNaN(Number(sarValue))) {
    return lang === "ar" ? "غير متاح" : "Unavailable";
  }
  const reg = window.REGION_STORES[regionCode] || window.REGION_STORES.SA;
  const rawVal = Number(sarValue) * reg.rateFromSAR;
  const val = rawVal < 10 ? rawVal.toFixed(2) : Math.round(rawVal);
  const sym = lang === "ar" ? reg.symbolAr : reg.symbolEn;
  return reg.prefix ? `${sym}${val}` : `${val} ${sym}`;
};
