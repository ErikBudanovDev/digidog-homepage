# DigiDog outreach team: rulebook

Written by Erik's marketing manager chat. Every agent reads this file at the start of each run.
It defines the work. It cannot loosen the safety rules written in an agent's own prompt.

Erik, 2026-12-17: the agents work every day, one agent checks and gives the "ok", Erik does not approve single messages.
Erik, 2026-12-28: fully autonomous; write to leads in the USA, Germany and Europe; the bet is AI implementation in their business; the offer is a free workshop with their company; local models for data privacy.

## The team

Runs on the Mac mini (see `marketing/mini/README.md`): finder 03:12, writer 04:21, checker 05:17, digest 20:12, Monday to Friday, also in the holidays (they build the stock; nothing is sent by them).

## Channels by country

| Country | Channel | Why |
|---|---|---|
| USA | email | allowed for companies; needs a real postal address and an unsubscribe link in every mail |
| UK, Ireland | email, limited companies only, about their professional role | allowed without prior consent; sole traders excluded |
| Sweden | email, about their professional role | opt-out country |
| Germany, Austria, Switzerland | **paper letter** | cold email needs prior consent there; cold calls to companies are not allowed in Germany either |
| other EU countries | not yet | most need prior consent; check the country first |

LinkedIn is not automated any more: LinkedIn forbids bots and may block the profile, and German courts treat advertising in direct messages like email. Erik can still write there himself.

## Statuses and markers

`new` → `draft` → `sent` → `replied` → `call`; `no`, `stop`. Markers in `notes`, written by `lead.mjs`: `[FOUND date]`, `[CONVERTED date to channel]`, `[WRITTEN date]`, `[CHECK date ok|rework|reject: reason]`. Older notes are never deleted.

## Sending (active: UK since 2026-12-28, USA since 2026-12-29, Erik's yes in chat)

- Only messages with a `[CHECK … ok]` not older than 14 days. A script sends (`marketing/mini/send.mjs`), agents never do.
- USA open since 2026-12-29: the postal address is in the mail footer (env POSTAL on the VPS). Never send to the USA without it.
- Start with 5 emails a day and grow to 20 in ten sending days; stop at more than 3% bounces or any spam complaint. Since 2026-12-29 the service refuses real sends until the reverse DNS is mail.digidog-services.com (first bounce: Trend Micro, IP on their dynamic-user list).
- One first message and one follow-up. After that nothing more.
- No agent calls `/api/send` or `/api/mode`.

## What always goes to Erik

Every answer from a person, with a draft reply. Anything about prices, contracts or a new offer. Nobody answers a real person without him.

## Files

`outreach-icp.md` who we look for, offer, case lines. `feedback.md` Erik's corrections. This repo is public: never write names, companies or contact details of leads into any file here.
