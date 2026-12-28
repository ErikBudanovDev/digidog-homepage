// digest.mjs: one evening message to Erik's Telegram about the DigiDog outreach team. No AI, no computer switches.
// Usage: node digest.mjs --dry (print only) | node digest.mjs (send). Uses the same Telegram helper as the YerevanEstate digest.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
const HOME = process.env.HOME, D = path.join(HOME, "agents/digidog"), DRY = process.argv.includes("--dry");
const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Yerevan" }).format(new Date());
const NAMES = { finder: "Поиск", writer: "Автор", checker: "Проверка", sender: "Отправка" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const runs = {};
for (const l of fs.existsSync(D + "/status.log") ? fs.readFileSync(D + "/status.log", "utf8").split("\n") : []) {
  const m = l.match(/^(\S+) (\d\d:\d\d):\d\d (\w+) (.*)$/); if (!m || m[1] !== day || !NAMES[m[3]] || m[4].startsWith("NOTE")) continue;
  const e = m[4].match(/^exit=(\d+) (\d+)s \| ?(.*)$/); runs[m[3]] = e ? { ok: e[1] === "0", hm: m[2], text: e[3] } : { ok: false, hm: m[2], text: m[4] };
}
let s = null; try { s = JSON.parse(execFileSync(process.execPath, [D + "/lead.mjs", "stats"], { encoding: "utf8" })); } catch {}
const out = [`<b>DigiDog, ${day.slice(8)}.${day.slice(5, 7)}</b>`];
if (s) {
  const ch = (c, k) => s.status[c + "/" + k] || 0;
  const ready = {}; // approved, not on hold, by country
  try {
    for (const l of JSON.parse(execFileSync(process.execPath, [D + "/lead.mjs", "list", "--status", "draft", "--channel", "email", "--limit", "500", "--fields", "country,notes"], { encoding: "utf8", maxBuffer: 2e7 }))) {
      const w = l.notes.lastIndexOf("[WRITTEN "), c = [...l.notes.matchAll(/\[CHECK \S+ (ok|rework|reject)/g)].pop();
      if (c && c[1] === "ok" && c.index > w && !/HOLD/.test(l.notes)) { const n = { UK: "Великобритания", US: "США" }[l.country] || l.country; ready[n] = (ready[n] || 0) + 1; }
    }
  } catch {}
  out.push(`Найдено ${s.found}, переделано из старых ${s.converted}, написано ${s.written}`, `Одобрено ${s.ok}, возвращено ${s.rework}, отклонено ${s.reject}`, `Готово: писем ${Object.entries(ready).map(([c, n]) => `${c} ${n}`).join(", ") || 0}${ready["США"] ? " (США ждут адреса в подписи)" : ""}, бумажных ${s.ready_letter}`, `Email всего: отправлено ${ch("email", "sent") + ch("email", "accepted") + ch("email", "replied") + ch("email", "call") + ch("email", "no")}, ответов ${ch("email", "replied") + ch("email", "call")}`);
} else out.push("⚠️ База лидов не отвечает");
out.push("");
for (const n of ["finder", "writer", "checker", "sender"]) { const r = runs[n]; out.push(!r ? `⚠️ ${NAMES[n]}: сегодня не запускался` : `${r.ok ? "✅" : "❌"} ${NAMES[n]} ${r.hm}: ${esc(r.text.slice(0, 220))}`); }
for (const n of Object.keys(runs)) { const f = `${D}/logs/${n}.last.txt`; if (!fs.existsSync(f)) continue; for (const l of fs.readFileSync(f, "utf8").split("\n")) { const i = l.indexOf("НУЖЕН ЭРИК:"); if (i >= 0) out.push(`<b>Нужно от вас:</b> ${esc(l.slice(i + 11).trim().slice(0, 300))}`); } }
const msg = out.join("\n").slice(0, 3900);
fs.writeFileSync(D + "/logs/digest-last.txt", msg);
if (DRY) { console.log(msg); process.exit(0); }
const L = path.join(HOME, "Desktop/Projects/Hobby/ListV2");
createRequire(L + "/package.json")("dotenv").config({ path: L + "/.env", quiet: true });
const { sendTelegram } = await import(L + "/util/telegram.js");
const r = await sendTelegram(msg, { html: true });
console.log(`${day} sent=${Boolean(r && r.ok)}`); process.exit(r && r.ok ? 0 : 1);
