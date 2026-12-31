# Daily log (marketing agent)

One entry per morning run: date, data seen, task done, links. Read the last entries before picking today's task so it is not repeated.

## 2026-11-24
- Data: Chrome / Search Console not reachable from the cloud run; Ahrefs has no digidog.org project (only Be Original Tours sites). No GSC numbers today.
- Found: **digidog.org is down for visitors.** DNS (Hostinger nameservers, SOA serial 2026112105 → zone changed 2026-11-21) points the apex to Hostinger IPs (77.37.x, 179.61.x, 148.135.x) and www to `www.digidog.org.cdn.hstgr.net`. Hostinger serves a Let's Encrypt cert that expired 2026-04-18 → browsers show a certificate error. Vercel `get_domain_config`: misconfigured, recommends A @ → 76.76.21.21, CNAME www → cname.vercel-dns.com. Vercel deployment itself is fine (digidog-homepage.vercel.app = 200).
- Task (c, technical): diagnosed the outage, sent Erik the fix. No content changes today — they could not be verified live and Google cannot crawl the site until DNS is fixed.
- Next run: re-check `curl https://digidog.org/` (200 + valid cert). If fixed: request indexing for home, /services/ai-integration, /de/dienstleistungen/ki-integration; then check GSC for crawl/coverage errors since 2026-11-21.

## 2026-11-25
- Data: digidog.org is back up. DNS now A @ → 76.76.21.21 (Vercel), www → cname.vercel-dns.com; `curl https://digidog.org/` = 200 from Vercel. Search Console still not reachable from the cloud run (no Chrome), Ahrefs has no digidog.org project → no GSC numbers again.
- Task (b, new EN+DE post from real work): "Google Ads MCP Server: Connect Claude to Google Ads and GA4 (Real Case)" — Be Original Tours case (51-tool MCP server, MCC view, €18,099 duplicate ad spend, 6,850 reviews / 12 cities, 76 bookings / 148 guests screenshot). Official Google Ads + GA4 MCP servers compared, FAQ schema, hreflang pair, llms.txt, links from the "What is MCP" posts (EN+DE). New cover from our own screenshot.
  - EN: https://digidog.org/blog/google-ads-mcp-server-claude
  - DE: https://digidog.org/de/blog/google-ads-mcp-server-claude-verbinden
- Mobile (iPhone 13): no page overflow; DE table header shortened to fit.
- Next run: request indexing for both URLs + home if GSC reachable; check coverage errors from the 2026-11-21…24 outage. Rotation next: (d) LinkedIn drafts — the Google Ads post is a good first LinkedIn post.

## 2026-11-26
- Data (Search Console via Erik's Chrome, first time since the outage): last 7 days vs previous 7 — clicks 3 vs 4, impressions 335 vs 369, CTR 0.9% vs 1.1%, avg position 23.1 vs 20.5. All 3 clicks are brand ("digidog"). Non-brand rising: "ki automatisierung mittelstand" 26 imp (13 before), "playwright mcp server" 12 (4), new "claude consulting services" 7, "claude ai consulting" 5, "ai and gpt integration services" 4 — all 0 clicks.
- 28 days, pages at positions 5–20 with 0 clicks: /de/blog/claude-skills-vs-mcp-server (42 imp, pos 6.7), /blog/vibe-coding-vps-build-deploy-app-with-ai (86 imp, pos 12.1; query "can i self-host a vibe-coded application platform inside my vpc" pos 10.9), /about (34 imp, pos 7.6). DE Mittelstand post: 139 imp but pos 69.
- Indexing (report last updated 2026-11-16): 56 indexed, 61 not (33 redirect, 13 crawled-not-indexed, 9 discovered-not-indexed, 4 noindex, 2 × 404). Both Google Ads MCP posts (EN+DE) from yesterday are already indexed — no request needed.
- Task (d, LinkedIn): drafted 1 post (EN + DE variant, 3 hooks, first-comment link) on the Google Ads MCP / €18,099 case, and 5 connection-note templates for UK, DE, AT, CH, US decision-makers → marketing/agent/linkedin-drafts.md. Drafts only, nothing posted or sent.
- Next run: (a) improve /de/blog/claude-skills-vs-mcp-server title/meta for CTR (pos 6.7, 0 clicks) and the vibe-coding post for the self-host/VPC query; check the 2 × 404 in the Pages report. Note: "claude consulting services" / "claude ai consulting" appear — candidate for a page or a better /services/ai-integration title.

## 2026-12-01 (site issues task)
- Search Console mail 2026-11-29: validation of the 404 fix failed. Re-tested now: /seo-sea-analytics and /de/der-goldrausch-der-ki-ara (with and without trailing slash) redirect to 200 pages; all 65 sitemap URLs and 120 internal links = 200 (normal + Googlebot UA). Nothing broken found from the cloud.
- **Validation to request** (needs Chrome): Search Console → Pages → "Not found (404)" → note the listed URLs in this log; if any of them still 404, add a redirect; then "Validate fix" again.

## 2026-12-06 (site issues task)
- Ahrefs audit mail (71 URLs): own crawl of the live site — 65 sitemap pages + 122 internal links all 200, no broken links or redirects now. Fixed incomplete Open Graph tags (~56 pages) and the too-long, off-positioning blog listing descriptions (EN+DE), PR #59.
- Waits for Erik: Ahrefs project page limit (1-URL crawls); Workspace 2-step verification mail (check in admin.google.com directly).

## 2026-12-13 (site issues task)
- Ahrefs audit mail 12-12 (Health 100): 3 posts edited on Dec 8 (link fixes) kept the old dateModified → set `updated` 2026-12-08; sitemap lastmod now uses `updated` for all posts. All 65 sitemap pages 200 for Googlebot. Title/meta changes were our own PRs #57/#59.

## 2026-12-20 (site issues task)
- Ahrefs audit mail 12-19 (75 URLs, 1 error): orphan /for/n8n-make-automation now linked from /services/ai-integration (row with all EN landings; DE page links the 2 DE landings). Removed `inLanguage` from Service schema on 7 pages (the validation error). All 69 sitemap URLs 200 for Googlebot.
- Validation to request: none needed. Open idea: ~50 titles >60 chars / ~35 metas >160 chars — shorten in a later content run, top-traffic pages first.

## 2026-12-21 (site issues task)
- Google Workspace 2-step verification notice (3rd time): genuine Google mail (DKIM + DMARC pass for google.com); the odd "google.com / 2017" text sits only in its plain-text part. Real deadline 16 Feb 2028; Erik turns it on himself, not urgent. Further repeats = info.
- Site check: all 69 sitemap URLs 200 (normal + Googlebot UA), old redirects fine, no Vercel runtime errors in 7 days, yesterday's Service schema fix is live on all pages. Domain registry expiry 2027-01-19, renewal mail says auto-renew on 12 Jan.
- No code change. Validation to request: none.

## 2026-12-31
- Data: Erik's Chrome not reachable → no Search Console numbers today (no clicks/impressions, no Generative AI report). Worked from the repo. First morning run since 11-26 (runs were paused); outreach runs on the Mac mini are separate.
- Task (backlog #1, wording pass, EN only, URLs kept): home title → "AI Agents & AI Automation for Business | DigiDog", H1 "AI agents & AI automation for your business.", hero names the tools (Claude, OpenAI, n8n, Make) and the work (CRM, email, bookings, databases, dashboards). /services/ai-integration title → "AI Integration Services: AI Agents & AI Automation | DigiDog" (60 chars), meta 151 chars with Claude, OpenAI, n8n, Make, HubSpot, MCP; H1 + badge + hero text + Service schema + keywords updated. RAG left out (no real case yet). DE pages unchanged.
- Checks: build ok; iPhone 13 — no horizontal overflow on both pages.
- Links: https://digidog.org/ · https://digidog.org/services/ai-integration
- Open: request indexing for both URLs when Chrome is on (not done today). Compare CTR of both pages in GSC after ~14 days (from 2027-01-14). Next rotation: LinkedIn day (last drafts 11-26), then backlog #2 (Claude/ChatGPT rollout for teams).

## 2026-12-31 (second run, Erik asked "do it again")
- Data: Chrome still not reachable → no Search Console numbers, no indexing requests (home and /services/ai-integration still to request).
- Task (d, LinkedIn): 1 post drafted (EN + DE, 3 hooks, first-comment link) on our own AI-operated stack ($1,200 → $210/month, 35-endpoint CRM, what broke) → marketing/agent/linkedin-drafts.md. No connection notes: no Premium, requests go without a note (feedback 2026-12-02). Draft only, nothing posted.
- Next run: request indexing for / and /services/ai-integration if Chrome is on; then backlog #2 (Claude/ChatGPT rollout for teams).
