#!/usr/bin/env python3
"""
LootDrop Live Price & Free Games Updater
- Fetches REAL Steam Saudi Arabia (cc=sa) prices & discounts
- Fetches REAL CheapShark PC prices & historical lowest prices (cheapestPriceEver)
- Fetches REAL Epic Games Store free games (with exact end dates)
- Optionally enriches upcoming releases / metadata via RAWG API (if RAWG_API_KEY env var is set)
- Preserves existing price history in live-data.json and appends new points
- Optionally sends real Telegram / Email (Resend) alerts when tracked games drop in price
Uses Python standard library only (zero external pip dependencies).
"""

import json
import os
import re
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_JS = os.path.join(ROOT, "data.js")
LIVE_JSON = os.path.join(ROOT, "live-data.json")
ALERTS_JSON = os.path.join(ROOT, "alerts.json")

SITE_URL = os.environ.get("LOOTDROP_SITE_URL", "https://mo24ad.github.io/lootdrop/").rstrip("/") + "/"
USER_AGENT = "LootDrop/2.0 (https://mo24ad.github.io/lootdrop/)"
USD_TO_SAR = 3.75

# Verified Steam AppIDs for multiplatform games in data.js
STEAM_APP_IDS = {
    "elden-ring": 1245620,
    "cyberpunk-2077": 1091500,
    "gow-ragnarok": 2322010,
    "forza-horizon-5": 1551360,
    "rdr2": 1174180,
    "witcher-3": 292030,
    "baldurs-gate-3": 1086940,
    "gta-v": 271590,
    "black-myth-wukong": 2358720,
    "hogwarts-legacy": 990080,
    "hades-ii": 1145350,
    "hollow-knight": 367520,
    "stardew-valley": 413150,
    "re4-remake": 2050650,
    "mh-wilds": 2246340,
    "sekiro": 814380,
    "dark-souls-3": 374320,
    "spiderman-2": 2651280,
    "tlou-part-1": 1888930,
    "ghost-of-tsushima": 2215430,
    "horizon-fw": 2420110,
    "starfield": 1716740,
    "halo-infinite": 1240440,
    "it-takes-two": 1426210,
    "split-fiction": 2001120,
    "doom-dark-ages": 3017860,
    "expedition-33": 1903340,
    "kcd2": 1771300,
    "tekken-8": 1778820,
    "street-fighter-6": 1364780,
    "persona-5-royal": 1687950,
    "metaphor": 2679460,
    "no-mans-sky": 275850,
    "terraria": 105600,
    "cuphead": 268910,
    "celeste": 504230,
    "factorio": 427520,
    "balatro": 2379780,
    "subnautica": 264710,
    "fc-25": 2669320,
    "silksong": 1030300,
    "hades": 1145360,
    "diablo-iv": 2344520,
    "ac-shadows": 3159330,
}


def http_get_json(url, timeout=12):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def http_post_json(url, payload, headers=None, timeout=12):
    hdrs = {"User-Agent": USER_AGENT, "Content-Type": "application/json"}
    if headers:
        hdrs.update(headers)
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=hdrs, method="POST")
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8")


def now_iso():
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def today_date():
    return datetime.now(timezone.utc).strftime("%Y-%m-%d")


def fetch_steam_prices_batch(appids):
    """Uses Steam's batched appdetails price_overview endpoint (fast & gentle)."""
    out = {}
    ids = list(appids)
    # Chunk by 20
    for i in range(0, len(ids), 20):
        chunk = ids[i : i + 20]
        url = f"https://store.steampowered.com/api/appdetails?appids={','.join(str(x) for x in chunk)}&filters=price_overview&cc=sa&l=english"
        try:
            data = http_get_json(url, timeout=15)
            for aid in chunk:
                entry = data.get(str(aid), {})
                if entry.get("success") and isinstance(entry.get("data"), dict):
                    po = entry["data"].get("price_overview")
                    if po:
                        out[aid] = {
                            "price": round(po["final"] / 100, 2),
                            "original": round(po["initial"] / 100, 2),
                            "discount": int(po.get("discount_percent") or 0),
                            "currency": po.get("currency", "SAR"),
                            "source": "Steam SA",
                            "url": f"https://store.steampowered.com/app/{aid}/",
                        }
        except Exception as e:
            print(f"[WARN] Steam batch failed ({chunk[:3]}...): {e}")
        time.sleep(0.35)
    return out


def fetch_cheapshark_game(slug, appid, cached_cs_id=None):
    """Fetch CheapShark PC deal & cheapestPriceEver historical low."""
    try:
        cs_id = cached_cs_id
        if not cs_id:
            url = f"https://www.cheapshark.com/api/1.0/games?steamAppID={appid}&limit=1"
            rows = http_get_json(url, timeout=10)
            if isinstance(rows, list) and rows:
                cs_id = rows[0].get("gameID")
        if not cs_id:
            return slug, None
        info = http_get_json(f"https://www.cheapshark.com/api/1.0/games?id={cs_id}", timeout=10)
        deals = info.get("deals") or []
        cheapest_ever = info.get("cheapestPriceEver") or {}
        hist_usd = float(cheapest_ever.get("price") or 0)
        hist_date = None
        if cheapest_ever.get("date"):
            hist_date = datetime.fromtimestamp(int(cheapest_ever["date"]), tz=timezone.utc).strftime("%Y-%m-%d")

        best_deal = None
        if deals:
            d0 = min(deals, key=lambda x: float(x.get("price") or 9999))
            best_deal = {
                "priceSAR": round(float(d0["price"]) * USD_TO_SAR, 2),
                "originalSAR": round(float(d0["retailPrice"]) * USD_TO_SAR, 2),
                "priceUSD": float(d0["price"]),
                "discount": round(float(d0.get("savings") or 0)),
                "storeID": d0.get("storeID"),
                "dealURL": f"https://www.cheapshark.com/redirect?dealID={d0.get('dealID')}" if d0.get("dealID") else None,
            }
        return slug, {
            "cheapsharkID": str(cs_id),
            "historicalLowSAR": round(hist_usd * USD_TO_SAR, 2) if hist_usd > 0 else None,
            "historicalLowUSD": round(hist_usd, 2) if hist_usd > 0 else None,
            "historicalLowDate": hist_date,
            "bestDeal": best_deal,
        }
    except Exception:
        return slug, None


def fetch_epic_free_games():
    """Fetch REAL live Epic Games Store free promotions."""
    url = "https://store-site-backend-static.ak.epicgames.com/freeGamesPromotions?locale=en-US&country=SA&allowCountries=SA"
    out = []
    try:
        data = http_get_json(url, timeout=12)
        elements = data.get("data", {}).get("Catalog", {}).get("searchStore", {}).get("elements", [])
        for el in elements:
            promos = el.get("promotions") or {}
            title = el.get("title", "")
            # Image selection
            img_url = None
            for im in el.get("keyImages") or []:
                if im.get("type") in ("OfferImageWide", "DieselStoreFrontWide", "Thumbnail"):
                    img_url = im.get("url")
                    break
            slug = (el.get("catalogNs", {}).get("mappings") or [{}])[0].get("pageSlug") or el.get("productSlug") or el.get("urlSlug")
            if not slug or slug in ("[]", "null") or "[" in str(slug):
                store_url = "https://store.epicgames.com/en-US/free-games"
            else:
                store_url = f"https://store.epicgames.com/en-US/p/{slug}"

            # Current active free promo
            for group in promos.get("promotionalOffers") or []:
                for o in group.get("promotionalOffers") or []:
                    ds = o.get("discountSetting") or {}
                    if ds.get("discountPercentage") == 0:
                        out.append({
                            "id": f"epic-{el.get('id', title)}",
                            "title": title,
                            "platform": "epic",
                            "platformLabel": "Epic Games",
                            "status": "active",
                            "startDate": o.get("startDate"),
                            "endDate": o.get("endDate"),
                            "image": img_url,
                            "url": store_url,
                            "originalValueSAR": round(float((el.get("price", {}).get("totalPrice", {}).get("originalPrice") or 0)) / 100 * USD_TO_SAR) if el.get("price", {}).get("totalPrice", {}).get("originalPrice") else None,
                            "source": "Epic Games API",
                            "verified": True,
                        })
            # Upcoming free promo
            for group in promos.get("upcomingPromotionalOffers") or []:
                for o in group.get("promotionalOffers") or []:
                    ds = o.get("discountSetting") or {}
                    if ds.get("discountPercentage") == 0:
                        out.append({
                            "id": f"epic-up-{el.get('id', title)}",
                            "title": title,
                            "platform": "epic",
                            "platformLabel": "Epic Games",
                            "status": "upcoming",
                            "startDate": o.get("startDate"),
                            "endDate": o.get("endDate"),
                            "image": img_url,
                            "url": store_url,
                            "originalValueSAR": None,
                            "source": "Epic Games API",
                            "verified": True,
                        })
    except Exception as e:
        print(f"[WARN] Epic Games fetch failed: {e}")
    return out


def fetch_rawg_upcoming(api_key):
    """Optional RAWG upcoming releases if RAWG_API_KEY secret is configured."""
    if not api_key:
        return []
    today = today_date()
    next_year = f"{int(today[:4]) + 1}{today[4:]}"
    url = f"https://api.rawg.io/api/games?key={urllib.parse.quote(api_key)}&dates={today},{next_year}&ordering=-added&page_size=12"
    out = []
    try:
        data = http_get_json(url, timeout=12)
        for g in data.get("results") or []:
            plats = [p.get("platform", {}).get("name", "") for p in (g.get("platforms") or [])]
            out.append({
                "id": f"rawg-{g.get('slug')}",
                "title": g.get("name"),
                "titleAr": g.get("name"),
                "releaseDate": g.get("released"),
                "platforms": plats[:5],
                "genre": (g.get("genres") or [{}])[0].get("name", "Upcoming"),
                "image": g.get("background_image"),
                "source": "RAWG API",
                "verified": True,
            })
    except Exception as e:
        print(f"[WARN] RAWG fetch failed: {e}")
    return out


def send_telegram_alert(token, chat_id, text):
    if not token or not chat_id:
        return False
    try:
        url = f"https://api.telegram.org/bot{token}/sendMessage"
        http_post_json(url, {"chat_id": chat_id, "text": text, "disable_web_page_preview": False})
        return True
    except Exception as e:
        print(f"[WARN] Telegram alert failed: {e}")
        return False


def send_resend_email(api_key, from_email, to_email, subject, html_body):
    if not api_key or not to_email:
        return False
    try:
        http_post_json(
            "https://api.resend.com/emails",
            {"from": from_email, "to": [to_email], "subject": subject, "html": html_body},
            headers={"Authorization": f"Bearer {api_key}"},
        )
        return True
    except Exception as e:
        print(f"[WARN] Resend email failed: {e}")
        return False


def process_repo_alerts(live_games, prev_games):
    """If alerts.json exists and secrets are configured, send REAL alerts on price drops."""
    if not os.path.exists(ALERTS_JSON):
        return
    try:
        alerts = json.load(open(ALERTS_JSON, encoding="utf-8"))
    except Exception:
        return
    if not isinstance(alerts, list):
        return

    tg_token = os.environ.get("TELEGRAM_BOT_TOKEN", "")
    tg_chat_default = os.environ.get("TELEGRAM_CHAT_ID", "")
    resend_key = os.environ.get("RESEND_API_KEY", "")
    resend_from = os.environ.get("RESEND_FROM", "LootDrop <alerts@lootdrop.app>")
    sent_count = 0

    for al in alerts:
        gid = al.get("gameId")
        target = float(al.get("targetPriceSAR") or 0)
        cur = (live_games.get(gid) or {}).get("steam") or (live_games.get(gid) or {}).get("cheapsharkBest")
        prev = (prev_games.get(gid) or {}).get("steam") or (prev_games.get(gid) or {}).get("cheapsharkBest")
        if not cur:
            continue
        new_p = float(cur.get("price") or cur.get("priceSAR") or 0)
        old_p = float((prev or {}).get("price") or (prev or {}).get("priceSAR") or cur.get("original") or new_p)
        if new_p <= 0 or (target > 0 and new_p > target):
            continue
        # Only notify if it dropped below previous or newly hit target
        if prev and new_p >= old_p and al.get("lastNotifiedPrice") == new_p:
            continue

        link = f"{SITE_URL}#/game/{gid}"
        msg = (
            f"🔔 LootDrop — تنبيه نزول سعر!\n"
            f"اللعبة: {al.get('title', gid)}\n"
            f"السعر القديم: {old_p:.0f} ر.س\n"
            f"السعر الجديد: {new_p:.0f} ر.س\n"
            f"المتجر: {cur.get('source', 'Steam / CheapShark')}\n"
            f"رابط العرض: {link}"
        )
        ok = False
        if al.get("channel") == "telegram":
            ok = send_telegram_alert(tg_token, al.get("contact") or tg_chat_default, msg)
        elif al.get("channel") == "email":
            html = msg.replace("\n", "<br>")
            ok = send_resend_email(resend_key, resend_from, al.get("contact"), f"LootDrop: {al.get('title', gid)} بسعر {new_p:.0f} ر.س", html)
        if ok:
            al["lastNotifiedPrice"] = new_p
            al["lastNotifiedAt"] = now_iso()
            sent_count += 1

    if sent_count > 0:
        with open(ALERTS_JSON, "w", encoding="utf-8") as f:
            json.dump(alerts, f, ensure_ascii=False, indent=2)
    print(f"Alerts processed. Sent: {sent_count}")


def main():
    prev = {}
    if os.path.exists(LIVE_JSON):
        try:
            prev = json.load(open(LIVE_JSON, encoding="utf-8"))
        except Exception:
            prev = {}

    prev_games = prev.get("games", {})
    stamp = now_iso()
    date_key = today_date()

    print(f"[{stamp}] Updating LootDrop live prices...")
    steam_prices = fetch_steam_prices_batch(STEAM_APP_IDS.values())
    print(f"  Steam SA live prices fetched: {len(steam_prices)}/{len(STEAM_APP_IDS)}")

    cs_results = {}
    with ThreadPoolExecutor(max_workers=2) as ex:
        futs = [
            ex.submit(fetch_cheapshark_game, slug, appid, (prev_games.get(slug) or {}).get("cheapsharkID"))
            for slug, appid in STEAM_APP_IDS.items()
        ]
        for f in as_completed(futs):
            slug, val = f.result()
            if val:
                cs_results[slug] = val
    print(f"  CheapShark live records & historical lows fetched: {len(cs_results)}/{len(STEAM_APP_IDS)}")

    epic_free = fetch_epic_free_games()
    print(f"  Epic Games free promos fetched: {len(epic_free)}")

    rawg_key = os.environ.get("RAWG_API_KEY", "").strip()
    rawg_upcoming = fetch_rawg_upcoming(rawg_key)
    if rawg_key:
        print(f"  RAWG upcoming releases fetched: {len(rawg_upcoming)}")
    else:
        print("  RAWG_API_KEY not set — skipping optional RAWG enrichment.")

    live_games = {}
    for slug, appid in STEAM_APP_IDS.items():
        old_entry = prev_games.get(slug, {})
        sp = steam_prices.get(appid)
        cs = cs_results.get(slug) or {}
        entry = {
            "steamAppID": appid,
            "updatedAt": stamp if (sp or cs) else old_entry.get("updatedAt"),
            "cheapsharkID": cs.get("cheapsharkID") or old_entry.get("cheapsharkID"),
            "historicalLowSAR": cs.get("historicalLowSAR") or old_entry.get("historicalLowSAR"),
            "historicalLowUSD": cs.get("historicalLowUSD") or old_entry.get("historicalLowUSD"),
            "historicalLowDate": cs.get("historicalLowDate") or old_entry.get("historicalLowDate"),
        }
        if sp:
            entry["steam"] = {**sp, "verified": True, "updatedAt": stamp}
        elif old_entry.get("steam"):
            entry["steam"] = old_entry["steam"]

        if cs.get("bestDeal"):
            entry["cheapsharkBest"] = {**cs["bestDeal"], "source": "CheapShark", "verified": True, "updatedAt": stamp}
        elif old_entry.get("cheapsharkBest"):
            entry["cheapsharkBest"] = old_entry["cheapsharkBest"]

        # Append daily real price point to history
        history = list(old_entry.get("history") or [])
        cur_p = None
        if sp:
            cur_p = sp["price"]
        elif cs.get("bestDeal"):
            cur_p = cs["bestDeal"]["priceSAR"]
        if cur_p is not None:
            if not history or history[-1].get("d") != date_key:
                history.append({"d": date_key, "p": round(cur_p, 2)})
            else:
                history[-1]["p"] = round(cur_p, 2)
            # Track true observed historical low across Steam SA too
            if entry.get("historicalLowSAR") is None or cur_p < entry["historicalLowSAR"]:
                entry["historicalLowSAR"] = round(cur_p, 2)
                entry["historicalLowDate"] = date_key
        entry["history"] = history[-180:]
        live_games[slug] = entry

    payload = {
        "updatedAt": stamp,
        "currency": "SAR",
        "sources": {
            "steamSA": len(steam_prices),
            "cheapshark": len(cs_results),
            "epicFree": len(epic_free),
            "rawg": len(rawg_upcoming),
        },
        "games": live_games,
        "epicFree": epic_free,
        "rawgUpcoming": rawg_upcoming if rawg_upcoming else prev.get("rawgUpcoming", []),
    }

    with open(LIVE_JSON, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    print(f"Wrote {LIVE_JSON} ({round(os.path.getsize(LIVE_JSON)/1024, 1)} KB)")

    process_repo_alerts(live_games, prev_games)


if __name__ == "__main__":
    main()
