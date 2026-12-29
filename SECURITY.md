# Security & Privacy Architecture — LootDrop

## 1. Zero-Server Personal Data by Default
When hosted on GitHub Pages without a custom alert Worker configured:
- All user preferences (name, email, saved games, likes, watchlist, price alerts) remain **strictly inside the user's browser (`localStorage`)**.
- Nothing is transmitted to GitHub or any third-party analytics/tracking service.

## 2. Public Repository Protections
- `.gitignore` explicitly excludes `alerts.json`, `.env*`, `*.key`, `*.pem`, and `.dev.vars`.
- `.github/workflows/update-prices.yml` commits only `live-data.json` (public store prices and Epic freebies).

## 3. Production Alert Worker (`worker/alert-worker.js`)
- **No secrets in client code:** `TELEGRAM_BOT_TOKEN`, `RESEND_API_KEY`, and `SIGNING_SECRET` are stored solely in Cloudflare Worker Secrets.
- **Double Opt-In:** Every Email or Telegram subscription requires clicking an HMAC-SHA256 signed verification link before alerts activate.
- **One-click Unsubscribe:** Every alert includes a signed unsubscribe link that deletes the record from Cloudflare KV.
- **Rate Limiting & Validation:** Limits requests per IP (`429` after 10 requests / 10 min) and validates email, numeric Telegram chat ID, and bounded prices.
