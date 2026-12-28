// lead.mjs: the only door the outreach agents have to the lead store.
// It can read and write leads. It cannot send mail and cannot switch the service mode: those calls are not in this file.
// Credentials: ~/.config/digidog/outreach.env (never printed).
import fs from "node:fs";
import path from "node:path";

const HOME = process.env.HOME;
const env = Object.fromEntries(fs.readFileSync(path.join(HOME, ".config/digidog/outreach.env"), "utf8").split("\n").map((l) => l.replace(/^export\s+/, "").match(/^([A-Z_]+)=["']?(.*?)["']?\s*$/)).filter(Boolean).map((m) => [m[1], m[2]]));
const BASE = env.BASE_URL.replace(/\/$/, "");
const api = async (p, body) => {
  const r = await fetch(BASE + p, { method: body ? "POST" : "GET", headers: { authorization: "Bearer " + env.OUTREACH_TOKEN, "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  if (!r.ok) throw new Error(`lead store answered ${r.status}`);
  return r.json();
};
const die = (m) => { console.error("REFUSED: " + m); process.exit(2); };

// Where a cold email to a company is allowed without prior consent, and where only a paper letter is.
const EMAIL = ["US", "UK", "IE", "SE"];
const LETTER = ["DE", "AT", "CH"];
const ISO = { germany: "DE", deutschland: "DE", austria: "AT", "österreich": "AT", switzerland: "CH", schweiz: "CH", "united kingdom": "UK", gb: "UK", usa: "US", "united states": "US", ireland: "IE", sweden: "SE" };
const iso = (c) => ISO[String(c || "").trim().toLowerCase()] || String(c || "").trim().toUpperCase();
const FREE = /@(gmail|googlemail|yahoo|hotmail|outlook|live|icloud|aol|gmx|web|t-online|proton(mail)?)\./i;
const norm = (s) => String(s || "").toLowerCase().replace(/\(.*?\)/g, " ").replace(/\b(gmbh|co|kg|ag|ltd|limited|inc|llc|plc|corp|corporation|company|mbh|se|group|gruppe|holding)\b/g, " ").replace(/[^a-z0-9äöüß]+/g, "");
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Yerevan" }).format(new Date());
const host = (u) => { try { return new URL(/^https?:/.test(u) ? u : "https://" + u).hostname.replace(/^www\./, ""); } catch { return ""; } };
const root = (h) => h.split(".").slice(/\.(co|org|com)\.[a-z]{2}$/.test(h) ? -3 : -2).join(".");

const args = process.argv.slice(2);
const cmd = args[0];
const opt = (n) => { const i = args.indexOf("--" + n); return i > 0 ? args[i + 1] : ""; };
const all = async () => (await api("/api/leads?limit=5000")).leads;
const byId = async (id) => (await all()).find((l) => l.id === id) || die("no lead with id " + id);
const input = (f) => { if (!f || !fs.existsSync(f)) die("no input file " + f); return JSON.parse(fs.readFileSync(f, "utf8")); };
const addNote = (l, n) => [l.notes, n].filter(Boolean).join(" | ").slice(-3900);

function checkContact(l) {
  const c = iso(l.country);
  if (l.channel === "email") {
    if (!EMAIL.includes(c)) return `cold email is not allowed for ${c}; use channel "letter" for DE, AT, CH`;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(l.contact || "")) return "contact must be an email address";
    if (FREE.test(l.contact)) return "private mailbox address";
    if (root(l.contact.split("@")[1]) !== root(host(l.website))) return `email domain ${l.contact.split("@")[1]} is not the company site ${host(l.website)}`;
  } else if (l.channel === "letter") {
    if (!LETTER.includes(c)) return "letters only for DE, AT, CH";
    if (!/\d{4,5}\s+\S+/.test(l.contact || "") || (l.contact || "").split(",").length < 3) return "contact must be: Company, Street Number, ZIP City";
  } else return 'channel must be "email" or "letter"';
  return "";
}

if (cmd === "list") {
  const st = opt("status").split(",").filter(Boolean), ch = opt("channel").split(",").filter(Boolean), co = opt("country").split(",").filter(Boolean);
  let r = (await all()).filter((l) => (!st.length || st.includes(l.status)) && (!ch.length || ch.includes(l.channel)) && (!co.length || co.includes(iso(l.country))));
  if (opt("limit")) r = r.slice(0, Number(opt("limit")));
  const f = (opt("fields") || "id,created,status,channel,country,company,person,role,contact,website,finding,case,notes,draft_subject,draft_text,next_step").split(",");
  console.log(JSON.stringify(r.map((l) => Object.fromEntries(f.map((k) => [k, k === "country" ? iso(l.country) : l[k] || ""]))), null, 1));
} else if (cmd === "companies") {
  console.log((await all()).map((l) => `${l.company} | ${host(l.website || "")}`).join("\n"));
} else if (cmd === "add") {
  const rows = [].concat(input(args[1])), have = await all();
  const stop = (await api("/api/suppressions")).suppress.map((s) => s.email);
  let n = have.filter((l) => String(l.created).slice(0, 10) === today).length;
  for (const l of rows) {
    const miss = ["company", "country", "role", "channel", "contact", "website", "finding", "notes"].filter((k) => !l[k]);
    let e = miss.length ? "missing " + miss.join(", ") : checkContact(l);
    if (!e && !/segment:\s*[AB]/.test(l.notes)) e = 'notes must hold "segment: A" or "segment: B" and the size with its source';
    if (!e && have.some((h) => norm(h.company) === norm(l.company) || (host(h.website || "") && host(h.website || "") === host(l.website)))) e = "company is already in the store";
    if (!e && l.channel === "email" && stop.some((s) => s === l.contact.toLowerCase() || s === "@" + l.contact.split("@")[1].toLowerCase())) e = "on the stop list";
    if (!e && n >= 40) e = "daily limit of 40 new leads";
    if (e) { console.log(`- ${l.company || "?"}: NOT saved, ${e}`); continue; }
    const rec = { niche: l.niche || "", company: l.company, country: iso(l.country), person: l.person || "", role: l.role, channel: l.channel, contact: l.contact, website: l.website, finding: l.finding, case: l.case || "", notes: `${l.notes}${l.channel === "letter" ? ` | ADDR: ${l.contact}` : ""} [FOUND ${today}]`, status: "new" };
    const r = (await api("/api/leads", rec)).results[0];
    if (r.skipped) { console.log(`- ${l.company}: NOT saved, ${r.skipped}`); continue; }
    have.push(rec); n++; console.log(`+ ${l.company}: saved ${r.id}`);
  }
} else if (cmd === "convert") {
  // an old LinkedIn draft becomes an email or a letter lead; the profile link stays in the notes
  const l = await byId(args[1]), i = input(args[2]);
  if (l.channel !== "linkedin" || !["new", "draft"].includes(l.status)) die("only LinkedIn leads with status new or draft can be converted");
  const nx = { ...l, channel: i.channel, contact: i.contact, website: i.website || l.website };
  const e = checkContact(nx); if (e) die(e);
  await api("/api/leads", { id: l.id, channel: nx.channel, contact: nx.contact, website: nx.website, country: iso(l.country), person: i.person || l.person, status: "new", notes: addNote(l, `${nx.channel === "letter" ? `ADDR: ${i.contact} | ` : ""}LinkedIn: ${l.contact} [CONVERTED ${today} to ${nx.channel}]`) });
  console.log("converted " + l.id);
} else if (cmd === "draft") {
  const l = await byId(args[1]), i = input(args[2]);
  if (!["new", "draft"].includes(l.status) || !["email", "letter"].includes(l.channel)) die("only new or draft leads with channel email or letter");
  const words = String(i.draft_text || "").split(/\s+/).filter(Boolean).length, max = l.channel === "email" ? 118 : 170;
  if (!i.draft_subject || !i.draft_text) die("draft_subject and draft_text are required");
  if (l.channel === "email" && !/your own (server|hardware|machine|computers?)|in-house|on site|on-site/i.test(i.draft_text)) die("the local-model sentence is missing");
  if (words > max) die(`text has ${words} words, max ${max}`);
  if (/\[(first name|company|name|firma|vorname)\]|\{\{/i.test(i.draft_text + i.draft_subject)) die("a placeholder is still in the text");
  await api("/api/leads", { id: l.id, status: "draft", draft_subject: i.draft_subject, draft_text: i.draft_text, next_step: i.next_step || "", notes: addNote(l, `[WRITTEN ${today}]`) });
  console.log(`draft saved ${l.id} (${words} words)`);
} else if (cmd === "check") {
  const l = await byId(args[1]), v = args[2], why = (args[3] || "").replace(/[\[\]|]/g, " ").slice(0, 300);
  if (!["ok", "rework", "reject"].includes(v)) die("verdict must be ok, rework or reject");
  if (l.status !== "draft") die("only drafts can be checked");
  if (v !== "ok" && !why) die("a reason is required");
  const e = v === "ok" ? checkContact(l) : ""; if (e) die(e);
  await api("/api/leads", { id: l.id, status: v === "ok" ? "draft" : v === "rework" ? "new" : "no", notes: addNote(l, `[CHECK ${today} ${v}${why ? ": " + why : ""}]`) });
  console.log(`${v} ${l.id}`);
} else if (cmd === "addr") {
  // keep the exact spelling of a postal address (the store writes contacts in lower case)
  const l = await byId(args[1]), i = input(args[2]);
  if (l.channel !== "letter" || String(i.contact || "").toLowerCase() !== l.contact) die("address does not match this lead");
  if (!/ADDR: /.test(l.notes || "")) await api("/api/leads", { id: l.id, notes: addNote(l, `ADDR: ${i.contact}`) });
  console.log("address kept " + l.id);
} else if (cmd === "stats") {
  const r = await all(), c = (f) => r.filter(f).length, has = (l, m) => String(l.notes || "").includes(`[${m} ${today}`);
  console.log(JSON.stringify({ today, found: c((l) => has(l, "FOUND")), converted: c((l) => has(l, "CONVERTED")), written: c((l) => has(l, "WRITTEN")), ok: c((l) => String(l.notes || "").includes(`[CHECK ${today} ok`)), rework: c((l) => String(l.notes || "").includes(`[CHECK ${today} rework`)), reject: c((l) => String(l.notes || "").includes(`[CHECK ${today} reject`)), ready: c((l) => l.status === "draft" && /\[CHECK \S+ ok/.test(l.notes || "")), ready_email: c((l) => l.channel === "email" && l.status === "draft" && /\[CHECK \S+ ok/.test(l.notes || "")), ready_letter: c((l) => l.channel === "letter" && l.status === "draft" && /\[CHECK \S+ ok/.test(l.notes || "")), status: r.reduce((a, l) => ((a[l.channel + "/" + l.status] = (a[l.channel + "/" + l.status] || 0) + 1), a), {}) }));
} else die("commands: list, companies, add <file>, convert <id> <file>, draft <id> <file>, check <id> ok|rework|reject \"reason\", stats");
