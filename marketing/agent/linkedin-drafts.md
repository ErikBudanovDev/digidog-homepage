# LinkedIn drafts (Erik's profile)

DRAFTS ONLY. Nothing here is posted or sent by the agent. Erik edits, approves and posts himself.
Rules: real facts only · no link in the post body (link goes in the first comment) · max 15 connection requests/day · notes ≤ 300 characters.

---

## 2026-11-26 · Post 1 — Google Ads MCP case (Be Original Tours)

Goal: decision-makers who spend on Google Ads across several accounts or brands (UK, DE/AT/CH, US). Source: https://digidog.org/blog/google-ads-mcp-server-claude
Best time: Tue–Thu, 8–9 AM CET.

**Hook options**
1. Every ad account looked fine. Together they were paying twice for the same clicks.
2. €18,099. That's what one AI agent found in a client's Google Ads in its first pass.
3. Nobody on the team had ever looked at both ad accounts side by side. The agent did.

**Post (EN, hook 1)**

Every ad account looked fine.
Together they were paying twice for the same clicks.

We connected Claude to a tour operator's Google Ads, GA4 and booking data: one custom MCP server, 51 tools, every account under the manager account at once.

In the single-account view, every number looked normal.

Side by side, a second account was running the same campaigns again.
Duplicate spend: €18,099.

No one missed it out of carelessness. Comparing accounts line by line is work nobody has time for. For an agent it takes seconds.

Same setup, ordinary Tuesday: "How many bookings did the Berlin walking tour have in the last 10 days?"
Answer: 76 bookings, 148 guests, split by sales channel. No report built.

What I took from it:
→ Google's own MCP servers answer "what happened in Google".
→ The real question is "did the money come back". That needs ads joined with bookings, CRM or sales.
→ Keep the agent read-only on money. It finds and recommends, a person approves budgets and bids.

How many ad accounts does your team run, and when did someone last compare them?

Full case and setup steps in the first comment.

#GoogleAds #MCP #ClaudeAI #AIagents #MarketingOps

**First comment**
The full case, Google's official Ads and GA4 MCP servers compared, and a 6-step setup: https://digidog.org/blog/google-ads-mcp-server-claude

**DE variant (for the DACH network, optional)**

Jedes Werbekonto sah gut aus.
Zusammen haben sie zweimal für dieselben Klicks bezahlt.

Wir haben Claude mit Google Ads, GA4 und den Buchungsdaten eines Tourenanbieters verbunden: ein eigener MCP-Server, 51 Tools, alle Konten unter dem Verwaltungskonto auf einmal.

Einzeln betrachtet war alles normal.
Nebeneinander lief in einem zweiten Konto dieselbe Kampagne noch einmal.
Doppelte Ausgaben: 18.099 €.

Google-eigene MCP-Server beantworten „Was ist in Google passiert?“. Die eigentliche Frage ist: „Kam das Geld zurück?“ Dafür braucht es Anzeigen plus Buchungen, CRM oder Umsatz.

Unsere Regel: Der Agent liest und empfiehlt. Budgets und Gebote gibt ein Mensch frei.

Wie viele Werbekonten laufen bei Ihnen – und wann hat sie zuletzt jemand verglichen?

Link zum Fall im ersten Kommentar: https://digidog.org/de/blog/google-ads-mcp-server-claude-verbinden

#GoogleAds #KI #MCP #Mittelstand #Marketing

---

## 2026-11-26 · Connection notes (5, templates per segment)

Erik picks the person and fills the [brackets] with one fact he has checked on their profile or site. Do not send to direct competitors of Be Original Tours (other city-tour operators).

1. **UK · Head of Marketing / Performance, multi-brand e-commerce or travel (several Google Ads accounts)**
Hi [Name], saw [Company] runs ads for [brands/markets]. We just connected Claude to a client's Google Ads + sales data and it found €18,099 of duplicate spend across two accounts. Curious how your team compares accounts today. Happy to connect.

2. **DE · Geschäftsführer/in Mittelstand (Dienstleistung, 20–200 MA)**
Hallo [Name], ich habe gesehen, dass [Firma] [konkreter Punkt, z. B. an X Standorten arbeitet]. Wir bauen KI-Agenten, die Daten aus CRM, Buchhaltung und Ads zusammenführen und Berichte selbst erstellen. Mich interessiert, welche Auswertung bei Ihnen am meisten Zeit kostet. Gern vernetzen.

3. **AT · COO / Leitung Operations, Hotel- oder Freizeitgruppe**
Hallo [Name], [Gruppe] betreibt [Anzahl] Häuser/Standorte – spannend. Für einen Tourenanbieter haben wir ein Dashboard gebaut, in dem Claude Buchungen, Gäste und Kanäle in einer Frage beantwortet. Wie kommen Sie heute an diese Zahlen? Freue mich auf den Kontakt.

4. **CH · CEO / Head of Digital, KMU mit eigenem Online-Vertrieb**
Hallo [Name], ich habe [konkreter Beitrag/News zu Firma] gelesen. Wir verbinden KI-Agenten mit den eigenen Systemen eines Unternehmens (CRM, Shop, Datenbank), auf Infrastruktur, die dem Kunden gehört. Welche Daten liegen bei Ihnen noch in getrennten Tools? Gern vernetzen.

5. **US · Founder / VP Ops, service business scaling past spreadsheets**
Hi [Name], noticed [Company] [specific fact, e.g. opened a new location / is hiring ops staff]. We build AI agents that work inside a company's own systems: CRM, database, dashboards. One answers "how many bookings last 10 days" in seconds for a client. What report eats most of your team's week?

---

## 2026-12-31 · Post 2 — Our own company on AI agents ($1,200 → $210)

Goal: owners and ops leads of mid-size companies (US/UK first, DACH variant below) who pay for many tools and want agents that do real work. Source: https://digidog.org/blog/replace-saas-with-ai-vps
Best time: Tue–Thu, 8–9 AM in the reader's time zone (first slot: Tue 2027-01-05).
Connection notes: none this time. Erik has no LinkedIn Premium, so requests go without a note (feedback 2026-12-02); the first message after acceptance is written by the outreach team.

**Hook options**
1. We cancelled our CRM, our lead tool and most of our project tool. The AI didn't miss them.
2. $1,200 a month in software. Now $210. The money wasn't the interesting part.
3. The morning Claude created a client that already existed.

**Post (EN, hook 1)**

We cancelled our CRM, our lead tool and most of our project tool.
The AI didn't miss them.

I run two companies: DigiDog and a tour operator in several European cities.
Pipedrive, Apollo, Asana, Make and a few dashboards cost us $800–1,200 a month.

Today: Claude ($200) and one server ($10).
On it: our own CRM with 35 API endpoints, the lead pipeline, email, reports from Google Ads and GA4. Claude works with all of it through MCP.

It was not smooth.
→ Claude once created a client that already existed. We lost a morning to duplicates.
→ We rebuilt the CRM data model after three weeks in production.
→ Two weeks before our emails stopped landing in spam.

What fixed most of it: build tools for the AI, not for people.
No dashboards, no 40 settings. Clear inputs, short answers, small steps that chain.

And one rule we kept: the agent prepares, a person approves anything that goes to a client or touches money.

Most teams use 15% of each tool they pay for. Which one would you switch off first?

#AIagents #ClaudeAI #MCP #AIautomation #Operations

**First comment**
Full write-up with the stack, the costs and what broke: https://digidog.org/blog/replace-saas-with-ai-vps

**DE variant (DACH network, optional)**

Wir haben unser CRM, unser Lead-Tool und den größten Teil unseres Projekt-Tools gekündigt.
Der KI haben sie nicht gefehlt.

Vorher: Pipedrive, Apollo, Asana, Make und ein paar Dashboards, 800–1.200 $ im Monat.
Heute: Claude (200 $) und ein Server (10 $). Darauf laufen unser eigenes CRM, die Lead-Pipeline, E-Mail und Berichte aus Google Ads und GA4, über MCP mit Claude verbunden.

Leicht war es nicht: Claude hat einmal einen Kunden doppelt angelegt, und das Datenmodell des CRM haben wir nach drei Wochen neu gebaut.

Was geholfen hat: Werkzeuge für die KI bauen, nicht für Menschen. Und eine feste Regel: Der Agent bereitet vor, ein Mensch gibt frei, was zum Kunden geht oder Geld betrifft.

Welches Tool würden Sie als Erstes abschalten?

Link im ersten Kommentar: https://digidog.org/blog/replace-saas-with-ai-vps

#KI #KIAgenten #Mittelstand #Automatisierung #Claude
