# Site inbox

Daily triage of emails about digidog.org (Search Console, Analytics, Vercel, Ahrefs, GitHub, domain and hosting).
Written by the Haiku triage task; solved by the "site issues" task. Technical facts only: no personal mail, no email addresses, no quotes longer than one line.

Line format:
`- DATE · SOURCE · LEVEL · thread:<gmail thread id> · what the mail says · URLs or numbers · status`

LEVEL: `act` (site broken, pages not indexed, build failed, limit reached) · `check` (warning, trend, new report) · `info` (monthly summary, tips, marketing).
status: `new` → `passed to solver` → `fixed DATE` / `no action` / `needs Erik`.

## Log

- 2026-11-26 · Search Console · act · thread:unknown · new reason "Blocked due to access forbidden (403)" · /en (crawled Nov 22) · fixed 2026-11-26 (redirects to /, validation started)
- 2026-11-26 · Search Console · act · thread:unknown · "Not found (404)" in sitemap report · 4 URLs (2 old WordPress URLs, 2 from the Nov 22–23 outage) · fixed 2026-11-26 (redirects added, validation started)
- 2026-11-26 · Vercel · check · thread:1a217ff19bdba5ee · Deployment Storage 100% of 10 GB on the free team, older deployments get deleted · — · fixed 2026-11-26 (builds skipped for marketing/outreach-only commits); duplicate project digidog-homepage-ugnv still to be deleted by Erik
- 2026-11-26 · Vercel · info · thread:1a21749bb6c56b38 · Deployment Storage 75% · — · no action (same issue as above)
- 2026-11-26 · Search Console · info · thread:1a218d85ed705d31 · Google is validating the fixes for the 403 (1 page) and 404 (4 pages) indexing issues; validation takes a few days, Google will send a result · digidog.org · no action
- 2026-11-26 · Search Console · act · thread:1a21809615c041f8 · new reason "Blocked due to access forbidden (403)" (same event as the 403 line above) · digidog.org · no action (already handled on Nov 26)
- 2026-11-26 · Search Console · act · thread:1a218094166fd418 · "Not found (404)" in sitemap report (same event as the 404 line above) · digidog.org · no action (already handled on Nov 26)
- 2026-11-29 · Search Console · act · thread:1a2297654c6e0adb · validation of the "Not found (404)" fix failed: some pages are still affected · digidog.org, URLs not in the mail · no action 2026-12-01 (re-tested: both WordPress redirects, all 65 sitemap URLs and 120 internal links return 200 for normal + Googlebot UA; the URLs Google still sees are only listed in Search Console → daily Chrome run: open the 404 report, note the URLs, run "Validate fix" again)
- 2026-12-01 · Ahrefs · info · thread:1a2332d545ea27b6 · monthly backlink update 1 Nov–1 Dec: 1 new referring domain, 94 new dofollow backlinks (mostly livingencyclopedia.app animal pages with a "Made by DigiDog" footer link), 4 lost backlinks from 1 lost domain (3 "removed from HTML" on client sites) · digidog.org/ · no action
- 2026-12-01 · Google Analytics · info · thread:1a230d62228de1f7 · marketing mail (Armenian) inviting to try Google Ads · — · no action
- 2026-12-02 · Google Analytics · info · thread:1a2348d68d0abf55 · service notice: from 1 Feb 2027 Google Ads can use IP addresses from a linked Analytics property in EEA/UK/Switzerland; Analytics itself unchanged, EU consent policy applies · — · no action
- 2026-12-02 · GitHub (vercel[bot]) · info · thread:1a234f0e4aa1b47c · bot comment on the repo PR #53 (site inbox triage): 2 preview deployments skipped as "Ignored" (digidog-homepage and the duplicate digidog-homepage-ugnv), no failure · PR #53 · no action
- 2026-12-02 · GitHub (vercel[bot]) · info · thread:1a2357cc40bc6033 · bot comment on the repo PR #54 (outreach change): 1 preview deployment skipped as "Ignored", no failure · PR #54 · no action
- 2026-12-03 · Ahrefs · info · thread:1a23a990125f8d93 · marketing mail: invitation to two live webinars (Ahrefs MCP landing page optimization, GEO audit session on 15 Dec) · — · no action
- 2026-12-04 · GitHub (vercel[bot]) · info · thread:1a23f3d531c848d3 · bot comment on the repo PR #55 (site inbox triage): 1 preview deployment skipped as "Ignored", no failure · PR #55 · no action
- 2026-12-05 · Ahrefs · check · crawl analyzed only 1 URL: project limit "Max number of internal pages" reached (site itself fine, robots OK, 200 for Ahrefs UA). Fixed: homepage meta description 180→159 chars (PR #57). Limit change waits for Erik's OK · open
- 2026-12-05 · Ahrefs · check · thread:1a24587da79e66a3 · new site audit crawl of 71 URLs: Health Score 98 (+31), Errors 3 (+2), Warnings 66, Notices 70. New: 3 pages link to a broken page, 3 redirects (3 pages link to redirects), 3 noindex pages, 3 nofollow pages, Open Graph tags incomplete on 56 pages, title too long on 9, meta description too short on 3 and too long on 29, product pages missing Product schema on 4 · digidog.org, URLs not in the mail · fixed 2026-12-06 (live crawl: all 65 sitemap pages + 122 internal links = 200, no broken links or redirects left; noindex/nofollow pages are legal + ad pages on purpose; OG tags completed on ~56 pages (og:url on blog posts, og:image/type on portfolio + DE pages), blog listing meta shortened and on-positioning; PR #59. Product schema: not added, the site sells services, not products)
- 2026-12-05 · Ahrefs · check · thread:1a24571826d99c1a · site audit crawl analyzed only 1 URL (Health Score 67, −12): new orphan page without internal links, hreflang group not fully crawled, word count changed, 1 page dropped from Top 10 · digidog.org, URLs not in the mail · needs Erik (same cause as the 1-URL line: Ahrefs project page limit; raise the limit in Ahrefs or ignore. Orphan/hreflang/word-count flags come from the 1-page crawl, site itself fine)
- 2026-12-05 · Google Workspace · check · thread:1a247d225ce593f3 · notice to enrol in 2-step verification to keep domain access; the text of the mail contradicts itself (body names google.com and 2017, preview names digidog.org and 16 Feb 2028) · digidog.org · needs Erik (not checked from the cloud; do not use the mail's link: open admin.google.com yourself and turn on 2-step verification there if it is off)
- 2026-12-05 · GitHub (vercel[bot]) · info · thread:1a2457ab3c9d06ae · bot comment on PR #57 (shorten homepage meta description): preview deployment of digidog-homepage is building, no failure · PR #57 · no action
- 2026-12-05 · GitHub (vercel[bot]) · info · thread:1a244639d79fa486 · bot comment on PR #56 (site inbox triage): 1 preview deployment skipped as "Ignored", no failure · PR #56 · no action
- 2026-12-06 · GitHub (vercel[bot]) · info · thread:1a24989e90179144 · bot comment on PR #58 (site inbox triage): 1 preview deployment skipped as "Ignored", no failure · PR #58 · no action
- 2026-12-06 · GitHub (vercel[bot]) · info · thread:1a2498c798d8ff45 · bot comment on PR #59 (Open Graph tags, blog listing meta): preview deployment of digidog-homepage is building, no failure · PR #59 · no action
- 2026-12-07 · Search Console · info · thread:1a24e3d45287e8ee · Google validated the fix for "Blocked due to access forbidden (403)": 1 page validated as fixed · digidog.org, URLs not in the mail · no action
- 2026-12-07 · GitHub (vercel[bot]) · info · thread:1a24eb0821146d44 · bot comment on PR #60 (site inbox triage): 1 preview deployment skipped as "Ignored", no failure · PR #60 · no action
- 2026-12-07 · GitHub (vercel[bot]) · info · thread:1a24f115f3665997 · bot comment on PR #61 (agent weekly review): 1 preview deployment skipped as "Ignored", no failure · PR #61 · no action
- 2026-12-08 · GitHub (vercel[bot]) · info · thread:1a2542917eaee528 · bot comment on PR #63 (fix 3 broken outbound links): preview deployment of digidog-homepage is building, no failure · PR #63 · no action
- 2026-12-09 · GitHub (vercel[bot]) · info · thread:1a258fcc648a21f4 · bot comment on PR #64 (site inbox triage): 1 preview deployment skipped as "Ignored", no failure · PR #64 · no action
- 2026-12-10 · GitHub (vercel[bot]) · info · thread:1a25e233d57d5cc5 · bot comment on PR #65 (site inbox triage): 1 preview deployment skipped as "Ignored", no failure · PR #65 · no action
- 2026-12-11 · GitHub (vercel[bot]) · info · thread:1a2634bf99fb6e13 · bot comment on PR #66 (site inbox triage): 1 preview deployment skipped as "Ignored", no failure · PR #66 · no action
- 2026-12-12 · Ahrefs · check · thread:1a26981f6c894a89 · new site audit crawl of 71 URLs: Health Score 100 (+2), Errors 0 (−3), Warnings 43 (−23), Notices 31 (−39). New flags: 1 page "organic traffic dropped", 1 page "referring domains dropped", 1 page "date modified missing or not updated after content change", 1 "title tag changed"; meta description changed on 2 pages · digidog.org, URLs not in the mail · passed to solver
- 2026-12-12 · GitHub (vercel[bot]) · info · thread:1a26872761b89258 · bot comment on PR #67 (site inbox triage): 1 preview deployment skipped as "Ignored", no failure · PR #67 · no action
