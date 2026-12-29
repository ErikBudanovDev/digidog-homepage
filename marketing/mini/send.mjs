// send.mjs: sends approved first emails. No AI. Erik said "Отправляй" on 2026-12-28 (marketing manager chat).
// Usage: node send.mjs [--country UK|US] [--dry] [--ids L1,L2]. Default country: UK.
// Limits live here, not in a prompt: allowed countries, ramp, checks, pauses. The service adds signature, unsubscribe link and stop list.
import fs from "node:fs";
import path from "node:path";
const HOME = process.env.HOME, D = path.join(HOME, "agents/digidog");
const env = Object.fromEntries(fs.readFileSync(path.join(HOME, ".config/digidog/outreach.env"), "utf8").split("\n").map((l) => l.replace(/^export\s+/, "").match(/^([A-Z_]+)=["']?(.*?)["']?\s*$/)).filter(Boolean).map((m) => [m[1], m[2]]));
const api = async (p, body) => {
  const r = await fetch(env.BASE_URL.replace(/\/$/, "") + p, { method: body ? "POST" : "GET", headers: { authorization: "Bearer " + env.OUTREACH_TOKEN, "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({})); return { ok: r.ok, code: r.status, ...j };
};
const OPEN = { UK: "Великобритания", US: "США" }; // US since 2026-12-29: the postal address is in the footer (CAN-SPAM). IE and SE after their rules are re-checked
const RAMP = [5, 6, 8, 10, 12, 13, 15, 17, 18, 20]; // emails per sending day
const CLOSED = ["2027-01-01"]; // days without sending
const args = process.argv.slice(2), DRY = args.includes("--dry"), CC = args.includes("--country") ? args[args.indexOf("--country") + 1] : "UK", JOB = CC === "UK" ? "sender" : "sender_" + CC.toLowerCase(), IDS = args.includes("--ids") ? args[args.indexOf("--ids") + 1].split(",") : null;
const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Yerevan" }).format(new Date());
const t0 = Date.now();
const stamp = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Yerevan", dateStyle: "short", timeStyle: "medium" }).format(new Date());
const end = (rc, text) => { if (!DRY) fs.appendFileSync(D + "/status.log", `${stamp()} ${JOB} exit=${rc} ${Math.round((Date.now() - t0) / 1000)}s | ${text}\n`); console.log(text); process.exit(rc); };

if (!OPEN[CC]) end(1, `Страна ${CC} не открыта для отправки.`);
if (fs.existsSync(D + "/STOP")) end(0, "Отправка остановлена файлом STOP.");
if (CLOSED.includes(day)) end(0, "Сегодня не отправляем: праздник.");
const st = await api("/api/status");
if (!st.ok) end(1, "НЕ РАБОТАЕТ: сервис отправки не отвечает.");
if (st.mode !== "live") end(0, "Сервис в тестовом режиме, ничего не отправлено.");
const msgs = (await api("/api/messages")).messages.filter((m) => !m.test);
const days = [...new Set(msgs.map((m) => m.ts.slice(0, 10)))].filter((d) => d !== day);
let room = Math.min(RAMP[Math.min(days.length, RAMP.length - 1)], st.daily_cap) - msgs.filter((m) => m.ts.slice(0, 10) === day).length;
const okNow = (n) => { const w = n.lastIndexOf("[WRITTEN "), c = [...n.matchAll(/\[CHECK (\d{4}-\d\d-\d\d) (ok|rework|reject)/g)].pop(); return c && c[2] === "ok" && c.index > w && Date.now() - Date.parse(c[1]) < 14 * 864e5; };
const seen = new Set(msgs.map((m) => m.to));
const ready = (await api("/api/leads?limit=5000")).leads.filter((l) => l.channel === "email" && l.status === "draft" && OPEN[l.country] && okNow(l.notes || "") && !/HOLD/.test(l.notes) && !seen.has(l.contact));
let list = ready.filter((l) => l.country === CC);
if (CC === "UK") room -= Math.min(ready.length - list.length, Math.floor(room / 2)); // the evening US run gets its half of the day
if (IDS) list = list.filter((l) => IDS.includes(l.id));
list = list.sort((a, b) => (a.created < b.created ? -1 : 1)).slice(0, Math.max(0, room));
if (DRY) { console.log(`${CC}, mode ${st.mode}, sending day ${days.length + 1}, room ${room}`); for (const l of list) console.log(`${l.id} ${l.company} <${l.contact}> ${l.draft_subject}`); process.exit(0); }
const done = [], bad = [];
for (const [i, l] of list.entries()) {
  if (i) await new Promise((r) => setTimeout(r, 150000 + Math.random() * 90000)); // 2.5 to 4 minutes apart
  const r = await api("/api/send", { to: l.contact, lead_id: l.id, step: 1, country: l.country, track_open: false });
  if (!r.ok || r.test) { bad.push(`${l.company}: ${r.error || r.code}`); if (bad.length >= 2) break; continue; }
  // the service empties next_step when it marks the lead as sent, so the follow-up text is kept in the notes
  await api("/api/leads", { id: l.id, next_step: l.next_step || "", notes: `${l.notes} | [SENT ${day} ${r.id}]`.slice(-3900) });
  done.push(l.company);
}
end(bad.length ? 1 : 0, `${OPEN[CC]}: отправлено ${done.length}${done.length ? ": " + done.join(", ") : ""}.${bad.length ? " Ошибки: " + bad.join("; ") : ""}${!list.length ? " Одобренных писем больше нет или лимит дня выбран." : ""}`);
