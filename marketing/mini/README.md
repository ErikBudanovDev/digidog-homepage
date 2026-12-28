# Outreach team on the Mac mini

Same pattern as the YerevanEstate agents: launchd starts a headless Claude in the terminal, one line per run in `status.log`, one digest in the evening.

| Time (Yerevan, Mon–Fri) | Job | Model | What |
|---|---|---|---|
| 03:12 | finder | Sonnet | 20 leads: converts old LinkedIn leads, finds new ones (US, UK/IE, DACH) |
| 04:21 | writer | Opus | one message per lead: email or paper letter |
| 05:17 | checker | Opus | opens the page again, approves, returns or rejects |
| 20:12 | digest | none | numbers of the day to Erik's Telegram |

Night runs on purpose: they do not eat the usage limit Erik works with during the day.

Agents have no curl, no browser and no mail. They reach the lead store only through `lead.mjs`, which cannot send and cannot switch the service to live. Rules, target and prompts are read from this repo at every run; a merged change is active the next night. The scripts change only when `install.sh` runs again on the Mac mini.

Not here yet: sending. It starts after Erik's decision (postal address, reverse DNS, live mode).
