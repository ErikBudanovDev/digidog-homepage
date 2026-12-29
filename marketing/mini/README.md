# Outreach team on the Mac mini

Same pattern as the YerevanEstate agents: launchd starts a headless Claude in the terminal, one line per run in `status.log`, one digest in the evening.

| Time (Yerevan, Mon–Fri) | Job | Model | What |
|---|---|---|---|
| 03:12 | finder | Sonnet | 20 leads: converts old LinkedIn leads, finds new ones (US, UK/IE, DACH) |
| 04:21 | writer | Opus | one message per lead: email or paper letter |
| 05:17 | checker | Opus | opens the page again, approves, returns or rejects |
| 13:23 | sender | none | approved emails, limits in the script |
| 18:12 | sender_us | none | same for the USA (09:12 New York) |
| 20:12 | digest | none | numbers of the day to Erik's Telegram |

Night runs on purpose: they do not eat the usage limit Erik works with during the day.

Agents have no curl, no browser and no mail. They reach the lead store only through `lead.mjs`, which cannot send and cannot switch the service to live. Rules, target and prompts are read from this repo at every run; a merged change is active the next night. The scripts change only when `install.sh` runs again on the Mac mini.

Sending: `send.mjs`, 13:23 Yerevan (09:23 in the UK), no AI. Only texts whose last check is ok, only allowed countries (UK and USA), ramp 5 to 20 a day, 2.5–4 minutes apart, no open pixel. Halt: create `~/agents/digidog/STOP`. The day's limit is shared: up to half is kept for the evening US run.
