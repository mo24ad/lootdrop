/**
 * LootDrop Real Alerts Serverless Endpoint (Cloudflare Worker template)
 * Optional 2-minute deploy on Cloudflare Workers (Free tier) so users on GitHub Pages
 * can subscribe for REAL 24/7 Email (Resend) and Telegram Bot notifications safely
 * without exposing API tokens in browser JavaScript.
 *
 * Required Worker Secrets:
 *   - TELEGRAM_BOT_TOKEN   (from @BotFather)
 *   - RESEND_API_KEY       (from resend.com)
 *   - RESEND_FROM          (e.g. "LootDrop <alerts@yourdomain.com>")
 *   - ALERTS_KV            (Cloudflare KV namespace binding to store alerts)
 */

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
    const url = new URL(request.url);

    // POST /subscribe -> saves an email or telegram alert
    if (request.method === "POST" && url.pathname === "/subscribe") {
      try {
        const body = await request.json();
        const { gameId, title, channel, contact, targetPriceSAR, currentPriceSAR, gameUrl } = body;
        if (!gameId || !channel || !contact) {
          return new Response(JSON.stringify({ ok: false, error: "Missing fields" }), { status: 400, headers: { ...CORS, "Content-Type": "application/json" } });
        }
        const key = `alert:${gameId}:${channel}:${contact}`;
        const record = { gameId, title, channel, contact, targetPriceSAR, currentPriceSAR, gameUrl, createdAt: new Date().toISOString() };
        if (env.ALERTS_KV) await env.ALERTS_KV.put(key, JSON.stringify(record));

        // Send instant confirmation message
        const text = `✅ LootDrop — تم تفعيل التنبيه بنجاح!\nاللعبة: ${title}\nالسعر الحالي: ${currentPriceSAR} ر.س\nالهدف: ${targetPriceSAR} ر.س\nالرابط: ${gameUrl}`;
        if (channel === "telegram" && env.TELEGRAM_BOT_TOKEN) {
          await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: contact, text }),
          });
        } else if (channel === "email" && env.RESEND_API_KEY) {
          await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
            body: JSON.stringify({ from: env.RESEND_FROM, to: [contact], subject: `LootDrop: تأكيد تنبيه ${title}`, html: text.replace(/\n/g, "<br>") }),
          });
        }
        return new Response(JSON.stringify({ ok: true, record }), { headers: { ...CORS, "Content-Type": "application/json" } });
      } catch (e) {
        return new Response(JSON.stringify({ ok: false, error: String(e) }), { status: 500, headers: { ...CORS, "Content-Type": "application/json" } });
      }
    }

    // POST /notify -> trigger immediate drop alert (used by cron or test button)
    if (request.method === "POST" && url.pathname === "/notify") {
      const { title, oldPriceSAR, newPriceSAR, channel, contact, gameUrl } = await request.json();
      const text = `🔔 LootDrop — نزل سعر ${title}!\nالسعر القديم: ${oldPriceSAR} ر.س\nالسعر الجديد: ${newPriceSAR} ر.س\nرابط العرض: ${gameUrl}`;
      let sent = false;
      if (channel === "telegram" && env.TELEGRAM_BOT_TOKEN) {
        const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: contact, text }),
        });
        sent = r.ok;
      } else if (channel === "email" && env.RESEND_API_KEY) {
        const r = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({ from: env.RESEND_FROM, to: [contact], subject: `LootDrop: نزل سعر ${title} إلى ${newPriceSAR} ر.س`, html: text.replace(/\n/g, "<br>") }),
        });
        sent = r.ok;
      }
      return new Response(JSON.stringify({ ok: sent }), { headers: { ...CORS, "Content-Type": "application/json" } });
    }

    return new Response(JSON.stringify({ ok: true, service: "LootDrop Alert Worker" }), { headers: { ...CORS, "Content-Type": "application/json" } });
  },
};
