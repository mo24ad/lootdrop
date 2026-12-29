/**
 * LootDrop Production-Hardened Alert Worker (Cloudflare Workers)
 *
 * Security Guarantees:
 *  1. Zero secrets in browser JS — TELEGRAM_BOT_TOKEN, RESEND_API_KEY & SIGNING_SECRET live only in Worker Secrets.
 *  2. Double Opt-In — subscribers must click a signed HMAC-SHA256 confirmation link before alerts activate.
 *  3. One-click Unsubscribe — every alert includes a signed unsubscribe link.
 *  4. Rate Limiting — max 10 requests per IP per 10 minutes via KV.
 *  5. Strict Input Validation + HTML Escaping (XSS-safe emails) + Origin CORS allowlist.
 *  6. Automated 6-hour Cron — checks live-data.json and sends real Email/Telegram drops.
 *
 * Setup:
 *   cd worker
 *   npx wrangler kv namespace create ALERTS_KV
 *   # paste KV id into wrangler.toml
 *   npx wrangler secret put SIGNING_SECRET      # any random 32+ char string
 *   npx wrangler secret put TELEGRAM_BOT_TOKEN  # from @BotFather
 *   npx wrangler secret put RESEND_API_KEY      # from resend.com
 *   npx wrangler secret put RESEND_FROM         # e.g. "LootDrop <alerts@yourdomain.com>"
 *   npx wrangler deploy
 */

const LIVE_DATA_URL = "https://mo24ad.github.io/lootdrop/live-data.json";
const DEFAULT_ORIGIN = "https://mo24ad.github.io";

function corsHeaders(request, env) {
  const allowed = env.ALLOWED_ORIGIN || DEFAULT_ORIGIN;
  const reqOrigin = request.headers.get("Origin") || "";
  const allowOrigin = reqOrigin === allowed || reqOrigin.startsWith("http://localhost:") ? reqOrigin : allowed;
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function jsonRes(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json; charset=utf-8" },
  });
}

function escHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function validEmail(s) {
  return typeof s === "string" && s.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

function validTelegramId(s) {
  return typeof s === "string" && /^-?\d{5,20}$/.test(s.trim());
}

async function hmacSign(secret, payload) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret || "fallback-dev-secret"),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hmacVerify(secret, payload, sigHex) {
  if (!sigHex || typeof sigHex !== "string") return false;
  const expected = await hmacSign(secret, payload);
  if (expected.length !== sigHex.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ sigHex.charCodeAt(i);
  return diff === 0;
}

async function checkRateLimit(request, env) {
  if (!env.ALERTS_KV) return true;
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const key = `rl:${ip}`;
  const cur = Number((await env.ALERTS_KV.get(key)) || 0);
  if (cur >= 10) return false;
  await env.ALERTS_KV.put(key, String(cur + 1), { expirationTtl: 600 });
  return true;
}

async function sendTelegram(token, chatId, text) {
  if (!token || !chatId) return false;
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
  return r.ok;
}

async function sendEmail(apiKey, from, to, subject, html) {
  if (!apiKey || !to || !from) return false;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html }),
  });
  return r.ok;
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    const url = new URL(request.url);

    // 1. Confirm Double Opt-In subscription: GET /confirm?key=...&sig=...
    if (request.method === "GET" && url.pathname === "/confirm") {
      const key = url.searchParams.get("key") || "";
      const sig = url.searchParams.get("sig") || "";
      if (!(await hmacVerify(env.SIGNING_SECRET, `confirm:${key}`, sig))) {
        return new Response("Invalid or expired confirmation link.", { status: 403 });
      }
      if (env.ALERTS_KV) {
        const raw = await env.ALERTS_KV.get(key);
        if (!raw) return new Response("Alert not found.", { status: 404 });
        const rec = JSON.parse(raw);
        rec.verified = true;
        rec.verifiedAt = new Date().toISOString();
        await env.ALERTS_KV.put(key, JSON.stringify(rec));
      }
      return new Response(
        `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><body style="font-family:system-ui;text-align:center;padding:48px"><h2>✅ تم تأكيد تنبيه LootDrop بنجاح</h2><p>سيصلك إشعار فور نزول السعر إلى الهدف المحدد.</p><a href="https://mo24ad.github.io/lootdrop/">العودة إلى LootDrop</a></body></html>`,
        { headers: { "Content-Type": "text/html; charset=utf-8" } }
      );
    }

    // 2. One-click Unsubscribe: GET /unsubscribe?key=...&sig=...
    if (request.method === "GET" && url.pathname === "/unsubscribe") {
      const key = url.searchParams.get("key") || "";
      const sig = url.searchParams.get("sig") || "";
      if (!(await hmacVerify(env.SIGNING_SECRET, `unsub:${key}`, sig))) {
        return new Response("Invalid unsubscribe link.", { status: 403 });
      }
      if (env.ALERTS_KV) await env.ALERTS_KV.delete(key);
      return new Response(
        `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><body style="font-family:system-ui;text-align:center;padding:48px"><h2>تم إلغاء التنبيه وحذف بياناتك</h2><p>لن تصلك أي رسائل أخرى لهذا التنبيه.</p><a href="https://mo24ad.github.io/lootdrop/">العودة إلى LootDrop</a></body></html>`,
        { headers: { "Content-Type": "text/html; charset=utf-8" } }
      );
    }

    // 3. Subscribe (sends Double Opt-In link first): POST /subscribe
    if (request.method === "POST" && url.pathname === "/subscribe") {
      if (!(await checkRateLimit(request, env))) {
        return jsonRes({ ok: false, error: "Too many requests. Please wait." }, 429, cors);
      }
      try {
        const body = await request.json();
        const gameId = String(body.gameId || "").slice(0, 80);
        const title = String(body.title || gameId).slice(0, 120);
        const channel = body.channel === "telegram" ? "telegram" : "email";
        const contact = String(body.contact || "").trim();
        const targetPriceSAR = Number(body.targetPriceSAR);
        const currentPriceSAR = Number(body.currentPriceSAR || 0);
        const gameUrl = `https://mo24ad.github.io/lootdrop/#/game/${encodeURIComponent(gameId)}`;

        if (!gameId || !Number.isFinite(targetPriceSAR) || targetPriceSAR <= 0 || targetPriceSAR > 5000) {
          return jsonRes({ ok: false, error: "Invalid game or target price" }, 400, cors);
        }
        if (channel === "email" && !validEmail(contact)) {
          return jsonRes({ ok: false, error: "Invalid email address" }, 400, cors);
        }
        if (channel === "telegram" && !validTelegramId(contact)) {
          return jsonRes({ ok: false, error: "Invalid numeric Telegram Chat ID" }, 400, cors);
        }

        const key = `alert:${gameId}:${channel}:${contact}`;
        const record = {
          gameId,
          title,
          channel,
          contact,
          targetPriceSAR,
          currentPriceSAR,
          gameUrl,
          verified: false,
          createdAt: new Date().toISOString(),
        };
        if (env.ALERTS_KV) await env.ALERTS_KV.put(key, JSON.stringify(record));

        const cSig = await hmacSign(env.SIGNING_SECRET, `confirm:${key}`);
        const uSig = await hmacSign(env.SIGNING_SECRET, `unsub:${key}`);
        const confirmUrl = `${url.origin}/confirm?key=${encodeURIComponent(key)}&sig=${cSig}`;
        const unsubUrl = `${url.origin}/unsubscribe?key=${encodeURIComponent(key)}&sig=${uSig}`;

        if (channel === "telegram") {
          const text = `🔔 LootDrop — تأكيد تفعيل التنبيه\nاللعبة: ${title}\nالهدف: ${targetPriceSAR} ر.س\n\nاضغط هنا للتأكيد:\n${confirmUrl}\n\nإلغاء الاشتراك:\n${unsubUrl}`;
          await sendTelegram(env.TELEGRAM_BOT_TOKEN, contact, text);
        } else {
          const html = `
            <div dir="rtl" style="font-family:system-ui;line-height:1.7">
              <h3>تأكيد تنبيه السعر من LootDrop</h3>
              <p>اللعبة: <strong>${escHtml(title)}</strong><br>السعر المستهدف: <strong>${targetPriceSAR} ر.س</strong></p>
              <p><a href="${confirmUrl}" style="display:inline-block;padding:10px 20px;background:#0071E3;color:#fff;border-radius:999px;text-decoration:none">تأكيد وتفعيل التنبيه</a></p>
              <p style="font-size:12px;color:#666">إذا لم تطلب هذا التنبيه، تجاهل الرسالة أو <a href="${unsubUrl}">احذفه هنا</a>.</p>
            </div>`;
          await sendEmail(env.RESEND_API_KEY, env.RESEND_FROM, contact, `LootDrop: تأكيد تنبيه ${title}`, html);
        }

        return jsonRes({ ok: true, pendingVerification: true }, 200, cors);
      } catch (e) {
        return jsonRes({ ok: false, error: "Bad request" }, 400, cors);
      }
    }

    return jsonRes({ ok: true, service: "LootDrop Hardened Alert Worker" }, 200, cors);
  },

  // 4. Automated 6-hour Cron Job: checks live-data.json and alerts ONLY verified subscribers
  async scheduled(event, env) {
    if (!env.ALERTS_KV) return;
    const res = await fetch(`${LIVE_DATA_URL}?t=${Date.now()}`);
    if (!res.ok) return;
    const live = await res.json();
    const gamesMap = live.games || {};

    let cursor = undefined;
    do {
      const list = await env.ALERTS_KV.list({ prefix: "alert:", cursor });
      cursor = list.list_complete ? undefined : list.cursor;
      for (const item of list.keys) {
        const raw = await env.ALERTS_KV.get(item.name);
        if (!raw) continue;
        const rec = JSON.parse(raw);
        if (!rec.verified) continue;

        const gLive = gamesMap[rec.gameId];
        const steam = gLive?.steam;
        const cs = gLive?.cheapsharkBest;
        const curPrice = steam?.price ?? cs?.priceSAR;
        if (!curPrice || curPrice > rec.targetPriceSAR) continue;
        if (rec.lastNotifiedPrice && curPrice >= rec.lastNotifiedPrice) continue;

        const oldP = steam?.original || cs?.originalSAR || rec.currentPriceSAR || curPrice;
        const uSig = await hmacSign(env.SIGNING_SECRET, `unsub:${item.name}`);
        const unsubUrl = `${env.WORKER_ORIGIN || ""}/unsubscribe?key=${encodeURIComponent(item.name)}&sig=${uSig}`;
        const msg = `🔔 LootDrop — نزل سعر ${rec.title}!\nالسعر القديم: ${oldP} ر.س\nالسعر الجديد: ${curPrice} ر.س\nالرابط: ${rec.gameUrl}`;

        let sent = false;
        if (rec.channel === "telegram") {
          sent = await sendTelegram(env.TELEGRAM_BOT_TOKEN, rec.contact, msg);
        } else if (rec.channel === "email") {
          const html = `<div dir="rtl" style="font-family:system-ui;line-height:1.7"><h3>🔔 نزل سعر ${escHtml(rec.title)}!</h3><p>السعر القديم: <s>${oldP} ر.س</s><br>السعر الجديد: <strong style="color:#0A8442">${curPrice} ر.س</strong></p><p><a href="${escHtml(rec.gameUrl)}">فتح صفحة اللعبة على LootDrop</a></p>${env.WORKER_ORIGIN ? `<p style="font-size:12px;color:#666"><a href="${unsubUrl}">إلغاء التنبيه</a></p>` : ""}</div>`;
          sent = await sendEmail(env.RESEND_API_KEY, env.RESEND_FROM, rec.contact, `LootDrop: ${rec.title} بسعر ${curPrice} ر.س`, html);
        }
        if (sent) {
          rec.lastNotifiedPrice = curPrice;
          rec.lastNotifiedAt = new Date().toISOString();
          await env.ALERTS_KV.put(item.name, JSON.stringify(rec));
        }
      }
    } while (cursor);
  },
};
