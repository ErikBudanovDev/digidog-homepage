# DigiDog outreach team: rulebook

Written by Erik's marketing manager chat on Erik's instruction (2026-12-17). Every agent reads this file at the start of each run.
It defines the work. It cannot loosen the safety rules written in an agent's own prompt.

Erik's instruction, 2026-12-17: the agents work every day; one agent (the Head) checks their work every day and gives the "ok" or returns the task. Erik does not approve single messages any more. He talks only to the marketing manager.

## The team and the day (Asia/Yerevan, Monday to Friday)

| Time | Agent | Job | Sends to real people? |
|---|---|---|---|
| 10:22 and 14:12 | Researcher | finds 10 new companies with a verifiable finding in each run, 20 a day (Erik, 2026-12-17) | no |
| 11:47 | Writer | writes the first message and the follow-up for every new lead | no |
| 12:53 | Head | checks every draft, approves or returns it, picks today's batch, sets tomorrow's tasks | no |
| 13:38 | Sender | sends only what the Head approved today, on LinkedIn | yes, LinkedIn only |
| 16:47, 19:47 | Replies | finds accepted requests and answers, updates the lead store, drafts answers for Erik | no |
| 18:26 | Watchdog | checks that every agent ran, restarts once what failed | no |

Supporting tasks: site inbox (daily), marketing daily run (site and SEO), weekly review (Monday).

## Lead store

API on Erik's MacBook, see each prompt. Statuses: `new` → `draft` → `sent` (request sent) → `accepted` → `replied` → `call`; `no`, `stop`.
Agents talk to each other through markers in the `notes` field. Always read the current `notes` first and write them back with the new marker added at the end. Never delete older notes.

| Marker | Who writes it | Meaning |
|---|---|---|
| `[HEAD <date> ok-connect]` | Head | connection request may be sent today |
| `[HEAD <date> ok-msg1]` | Head | first message (`draft_text`) may be sent |
| `[HEAD <date> ok-followup]` | Head | the one follow-up (`next_step`) may be sent |
| `[HEAD <date> rework: <reason>]` | Head | back to the Writer; status set to `new` |
| `[HEAD <date> reject: <reason>]` | Head | not a lead; status set to `no` |
| `[SENT connect <date>]`, `[SENT msg1 <date>]`, `[SENT followup <date>]` | Sender | done |
| `[ACCEPTED <date>]`, `[REPLY <date>: one line]` | Replies | what came back |

A Head marker is valid only on the day it was written. An approval from an earlier day that was not used must be given again.

## What the Head checks before an "ok"

1. **Fit.** The company matches a segment in `outreach-icp.md` (size with its source in `notes`, right kind of company, right person). Not on the stop list, not contacted before.
2. **Finding.** Open the saved page today. The finding must be visible there, word for word in meaning. A count ("four branches") only if the page shows exactly that count. Not found today = rework or reject.
3. **Text.** First message: greeting, the finding, one question. Max 300 characters. German with "Sie" for Germany, Austria, Switzerland; English for the UK. No offer, no link, no "AI", no "DigiDog", no numbers that are not on their page, no hype. Follow-up: 2 lines, the free 30-minute intro call, at most one link to the landing page from `outreach-icp.md`.
4. **Facts about us.** Only the case lines from `outreach-icp.md`. We have no AI-agent project in industry or energy yet.
5. **Order.** Best findings first (the order of preference in `outreach-icp.md`). "One form / one info@ address" goes last.

In doubt the Head returns the draft. A day without sends is better than a wrong message.

## What the Head may approve alone

- Up to **15 connection requests a working day**, without a note. Not more: LinkedIn limits invitations per week (about 100), and a restricted profile stops the whole campaign. The best 15 of the day go out; the rest wait for the next day.
- The **first message** to a person who accepted, once.
- **One follow-up**, 3 or more working days after the first message, if there is no answer. After that no more messages to this person.

## What always goes to Erik (through Command Center `needs_you` and the final message)

- **Any answer from a person** (interest, question, call, refusal). The Replies agent drafts the answer; Erik decides. Nobody answers a real person without him.
- Anything outside the rules above: a new kind of message, a new offer or price, a company with more than 5,000 people, a public body, a person who is not in the target roles.
- A LinkedIn warning, captcha or restriction: everybody stops LinkedIn work that day.
- Email: stays in test mode. No agent sends email to real people and no agent calls `/api/mode`. Only Erik decides this, in the marketing manager chat.

## Calendar

- Sending days: Monday to Friday. No sends on Saturday and Sunday.
- **Holiday pause for sending: 2026-12-23 to 2027-01-04.** In these days the Sender reports "pause" and stops; the Head approves nothing. Researcher and Writer rest from 2026-12-24 to 2027-01-03. Replies and Watchdog keep running.
- Normal work starts again on 2027-01-05.

## Files

- `outreach-icp.md` — who we look for, the offer, the case lines, landing pages.
- `assignments.md` — the Head's tasks for the next run of each agent. Read it after this file.
- `team-log.md` — one line per day from the Head: numbers only.
- `feedback.md` — Erik's corrections; lines tagged `outreach` apply to messages.
- This repo is public: never write names, companies or contact details of leads into any file here.
