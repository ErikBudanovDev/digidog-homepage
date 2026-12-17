# Scorecard

One row per finished task. `edits` = how many times Erik had to correct or redo something. `errors` = failed steps (build, deploy, tool) that needed a retry. `effort` = S (<15 tool calls) / M (15–40) / L (>40).

| date | task | edits | errors | effort | note |
|---|---|---|---|---|---|
| 2026-11-12 | audit v2 fixes + 3 post rewrites (PR #22) | 0 | 3 | L | Mac bridge dropped; rotator CSS inside h1; duplicate inLanguage |
| 2026-11-16 | footer address → Yerevan (PR #23) | 0 | 0 | S | asked one question first (which address) |
| 2026-11-17 | sales analysis from Upwork data | 0 | 0 | M | — |
| 2026-11-17 | traffic report from GSC | 0 | 0 | M | Ahrefs API units at 0, used GSC in Chrome |
| 2026-11-17 | DE Mittelstand post rewrite (PR #24) | 0 | 1 | M | Ahrefs keyword data unavailable; title too long first try |
| 2026-11-23 | AI-client search on Upwork (contracts + live jobs) | 1 | 0 | M | first answer pushed web dev; corrected to AI systems |
| 2026-11-24 | daily run: found digidog.org DNS → Hostinger, expired cert; alerted Erik | 0 | 2 | S | no GSC access (no Chrome, no Ahrefs project); no content change while site is down |
| 2026-11-25 | new EN+DE post: Google Ads MCP server (BOT case) | 0 | 1 | M | site back up; still no GSC access; DE table overflowed 9px on mobile, fixed |
| 2026-11-26 | daily run: GSC review + LinkedIn drafts (1 post EN/DE, 5 notes) | 0 | 1 | M | GSC reachable via Control_Chrome (Claude in Chrome needed browser pick; built-in browser not signed in); yesterday's posts already indexed |
| 2026-11-26 | market report → backlog; outreach plan doc (5 agents, LinkedIn DACH/UK, email US/UK) | 0 | 0 | M | plan waits for Erik's answers before scheduling |
| 2026-11-26 | outreach infra: VPS service (send, tracking, unsubscribe, leads, board), dental landing EN/DE, 2 test-mode agents | 0 | 3 | L | mail from container was not DKIM-signed (fixed); test mail lands in Gmail spam (open); no Sheets write access so leads live in the service |
| 2026-11-26 | outreach email: nicer template, postal address removed, logo in signature | 0 | 0 | S | logo served by the outreach service itself; Gmail hides images in Spam |
| 2026-11-26 | outreach target changed: clinics out, industry + energy 50–500 people; ICP file for agents, plan and agent prompts updated | 1 | 0 | M | Erik's correction logged; no AI case in industry yet, proof = industrial web clients + own system |
| 2026-11-26 | test run on 5 companies: industry landing EN+DE, 5 leads researched (4 passed, 1 no contact), drafts, 3 test emails, board | 0 | 2 | L | account email + lead names in one command was refused → service now sends a lead's draft to its own test address; board counted a rejected lead as LinkedIn sent (fixed); test mails now land in Gmail inbox |
| 2026-11-26 | outreach board: activity feed, sent/opened/clicked chips per lead, test counts in test mode, auto-reload | 1 | 0 | S | Erik opened test emails and saw no change: events were recorded but shown only as small grey text, and the weekly table hid test emails |
| 2026-11-26 | first live LinkedIn requests: Researcher run (27 leads), Writer run (31 drafts), 10 notes approved by Erik, facts re-checked, 5 sent | 0 | 2 | L | free LinkedIn account: 200-char notes and 5 notes per month, so only 5 of 10 went out; my shortened UK note said 'four offices' but the page lists more, caught in the re-check and not sent |
| 2026-11-26 | Search Console 403/404 emails + Vercel storage limit: checked all 65 sitemap URLs (200), 2 redirects for old WordPress URLs, builds skipped for marketing/outreach-only commits | 0 | 0 | S | storage filled because every small log/service commit built 4 deployments (2 Vercel projects x branch+master); GSC errors were crawls of Nov 22-23 |
| 2026-11-27 | agents kept running: 3 suspended tasks re-enabled, Researcher + Writer fired (21 leads, all drafted), new Replies agent, new daily site-email flow (Haiku triage → solver task) | 0 | 1 | M | morning runs were skipped and the tasks suspended because the MacBook was not reachable; the daily site run fired at midday left no log entry |
| 2026-12-01 | site inbox: 404 validation failed — re-tested redirects, 65 sitemap URLs, 120 internal links (all 200); failing URLs only visible in Search Console → daily Chrome run | 0 | 0 | S | mail does not name the URLs; the earlier fix did not record the 2 outage URLs, so they cannot be re-checked by name |
| 2026-12-06 | site inbox: Ahrefs audit — own crawl (65 pages, 122 links all 200), OG tags completed on ~56 pages, blog listing meta shortened; Ahrefs limit + Workspace 2SV to Erik | 0 | 1 | S | Ahrefs API shows no digidog.org audit project, so the audit was re-done with an own crawl; first build failed until npm ci |
| 2026-12-13 | site inbox: Ahrefs 12-12 flags — dateModified fixed on 3 posts edited Dec 8, sitemap lastmod uses `updated`; 65 sitemap pages 200 (Googlebot) | 0 | 0 | S | Ahrefs API still shows no digidog.org audit project, so the one page with traffic/ref-domain drop cannot be named |
| 2026-12-14 | site inbox: only open item was the repeat Workspace 2SV notice → needs Erik (security setting); live spot check 200 for normal + Googlebot UA | 0 | 0 | S | no site issue in today's mails; nothing to fix in the repo |
| 2026-12-15 | Traffic check (GSC+GA4) + Reddit research vs site content → content plan and LinkedIn ads view | 0 | 2 | M | Plan doc: https://claude.ai/artifact/XfJk6oymqZewYCjrFb8NKL; Vercel analytics and Ahrefs GSC API unavailable, used Chrome |
| 2026-12-15 | GA4 fixed (humans only, SPA page_view, consent banner), PDF→ERP post live + indexing requested, invented savings removed | 0 | 1 | M | Root cause: GTM consent default denied with no banner. Vercel analytics toggle needs Erik (Chrome logged into another Vercel account) |
| 2026-12-17 | Campaign plan for mid-size and larger companies: state check (board, repo, mail), segments, pages, daily agent tasks and checks | 0 | 0 | M | Plan doc https://claude.ai/artifact/UjpxpyS4vjJJ1Kjk4a9KBT; pipeline had stalled: 53 unsent drafts, 2 messages waiting for ok |
