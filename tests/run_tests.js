const fs = require("fs");
const vm = require("vm");
const assert = require("assert");

const ROOT = "/home/antigravity/gamevault";

function read(rel) {
  return fs.readFileSync(`${ROOT}/${rel}`, "utf8");
}

// 1. Check HTML structure
const html = read("index.html");
assert(!html.includes("searchToggleBtn"), "Search button should be removed from top header");
assert(!html.includes("settingsBtn"), "Settings button should be removed from top header");
assert(!html.includes("authNavBtn"), "Login button should be removed");
assert(html.includes('id="appleDock"'), "Bottom dock missing");
assert(html.includes('id="topSavedBtn"'), "Top saved shortcut missing");
assert(html.includes("src/region-config.js"), "region-config.js not loaded");
assert(html.includes("src/store-service.js"), "store-service.js not loaded");

// 2. Execute all JS modules in a clean VM
const els = {};
function makeEl(id) {
  return {
    id,
    style: {},
    classList: { toggle() {}, add() {}, remove() {} },
    dataset: {},
    innerHTML: "",
    textContent: "",
    placeholder: "",
    value: "",
    addEventListener() {},
    querySelectorAll: () => [],
    querySelector: () => makeEl("q"),
    appendChild() {},
    scrollTop: 0,
  };
}
const ctx = {
  window: { location: { hash: "" }, addEventListener() {}, scrollTo() {} },
  document: {
    readyState: "complete",
    documentElement: { lang: "", dir: "", setAttribute() {} },
    body: { style: {} },
    title: "",
    getElementById: (id) => els[id] || (els[id] = makeEl(id)),
    querySelectorAll: () => [],
    querySelector: () => makeEl("q"),
    createElement: () => makeEl("el"),
    addEventListener() {},
  },
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  structuredClone: global.structuredClone,
  fetch: () => Promise.resolve({ ok: false }),
  console, setTimeout, clearTimeout, Date, Math, Number, String, Array, Object, JSON, Set, Map,
  encodeURIComponent, decodeURIComponent, isNaN, AbortController,
};
ctx.window.window = ctx.window;
ctx.window.document = ctx.document;
vm.createContext(ctx);

for (const file of ["data.js", "extras.js", "videos.js", "src/region-config.js", "src/store-service.js", "app.js"]) {
  vm.runInContext(read(file), ctx);
}

// 3. Verify Gregorian date formatting (never Hijri)
const gDateAr = ctx.window.formatGregorianDate("2027-01-15", "ar", false);
assert(gDateAr.includes("2027"), `Expected Gregorian year 2027 in Arabic date, got: ${gDateAr}`);
assert(!gDateAr.includes("1448"), `Unexpected Hijri year in Arabic date: ${gDateAr}`);

// 4. Verify Regional Pricing
assert.strictEqual(ctx.window.formatRegionalPrice(100, "SA", "ar"), "100 ر.س");
assert.strictEqual(ctx.window.formatRegionalPrice(100, "US", "en"), "$27");

// 5. Verify StoreService normalization
const rec = ctx.window.StoreService.normalizePriceRecord({ gameId: "elden-ring", store: "steam", price: 162, original: 249, verified: true }, "SA");
assert.strictEqual(rec.discountPercent, 35);
assert.strictEqual(rec.currency, "SAR");
assert.strictEqual(rec.region, "SA");

// 6. Verify Bottom Dock has Search & Settings, and NO Calendar
const dockHtml = els.appleDock.innerHTML;
assert(dockHtml.includes('data-route="search"'), "Bottom dock missing Search");
assert(dockHtml.includes('id="dockSettingsBtn"'), "Bottom dock missing Settings");
assert(dockHtml.includes('data-route="upcoming"'), "Bottom dock missing Upcoming");
assert(!dockHtml.includes('data-route="calendar"'), "Calendar should be removed from bottom dock");

// 7. Verify Security: no secrets, no Telegram, no Notification
const appCode = read("app.js");
assert(!appCode.includes("new Notification"), "Browser Notification should be removed");
assert(!appCode.includes("tgBotToken"), "tgBotToken should not exist in frontend JS");
assert(!appCode.includes("renderCalendarPage"), "renderCalendarPage should be removed");

console.log("ALL 7 AUTOMATED TEST SUITES PASSED!");
