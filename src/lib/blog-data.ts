/* ─────────────────────────────────────────────
 * Blog Post Data — SEO-optimized content
 * targeting keywords identified in Ahrefs research
 *
 * Each post targets a specific keyword cluster
 * for either DE or US market.
 * ───────────────────────────────────────────── */

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  content: string;
  image: string;
  tag: string;
  category: "ai" | "web" | "software" | "case-study";
  author: string;
  date: string;
  /** Date of the last real content change (YYYY-MM-DD); used for dateModified */
  updated?: string;
  readTime: string;
  keywords: string[];
  faqs?: { question: string; answer: string }[];
  /** Optional YouTube video shown above the article, with clickable chapters */
  video?: {
    youtubeId: string;
    title: string;
    duration: string; // ISO 8601, e.g. "PT1H18M5S"
    chapters: { time: string; title: string }[];
  };
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-ai-agents-fail-in-business",
    title: "Why AI Agents Fail in Real Business Work (and How We Build Them So They Don't)",
    metaTitle: "Why AI Agents Fail in Business — and How to Build Ones That Work",
    metaDescription: "Most AI agent projects stall after the demo. Four reasons they fail in real work, and the way we build agents: process first, AI only for reading and sorting, a person on the approval.",
    excerpt: "Most AI agent projects look great in the demo and stall in real work. Here are the four reasons we see, and how we build agents that keep running.",
    image: "/images/blog/covers/ai-ops.webp",
    tag: "AI agents · Implementation",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-12-15",
    readTime: "7 min read",
    keywords: ["why AI agents fail", "AI agent implementation", "AI agents in business", "AI automation failure", "human in the loop", "AI agent for small business"],
    faqs: [
      { question: "Why do most AI agent projects fail?", answer: "Usually not because of the model. They fail because the process behind them is unclear, the data is scattered, the agent is given decisions it should not make alone, and nobody planned what happens when it is wrong." },
      { question: "Should an AI agent act without a human?", answer: "For reading, sorting and drafting, yes. For anything that goes to a customer, moves money or writes into your ERP, a person should approve. That keeps mistakes cheap and visible." },
      { question: "How do you start an AI agent project with low risk?", answer: "Pick one repetitive process, write the steps down, start with read-only access, measure the result for two to three weeks, and only then give the agent write access or a second process." },
    ],
    content: `
**Short answer:** AI agents rarely fail because the model is weak. They fail because they are put on top of an unclear process, given decisions they should not make alone, and left without a plan for when they are wrong. We build the process first, use AI only for reading, sorting and drafting, and keep a person on every action that matters.

## The numbers behind the doubt

Two figures come up in almost every conversation we have with managing directors:

- In MIT's 2025 study of enterprise AI, only about 5% of AI pilots led to fast revenue growth; most stalled without measurable effect on profit. The authors blame poor integration into daily work, not the quality of the models ([Fortune on MIT NANDA, Aug 2025](https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/)).
- Gartner expects over 40% of agentic AI projects to be cancelled by the end of 2027, because of rising costs, unclear business value or weak risk controls ([Gartner, June 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)).

Both point the same way: the problem is how agents are put into the work, not the AI itself.

## Four reasons agents break in real work

### 1. The process is not written down

If the honest answer to "how do you handle this request?" is "it depends", the agent has nothing solid to follow. It will guess, and every guess looks confident. An agent on top of an unclear process does not fix it; it makes the confusion faster.

### 2. The data has no single source

Prices live in one sheet, customer agreements in emails, exceptions in someone's head. The agent reads one of them and acts on it. Before any agent, there has to be one place the data can be trusted: the ERP, the CRM or one shared sheet.

### 3. The agent makes decisions it should not make alone

Normal software fails loudly: it stops and shows an error. A language model fails quietly: it fills in a wrong discount or a customer number that looks right. When such an agent sends emails or writes into the ERP on its own, the mistake is found weeks later, by the customer.

### 4. Nobody planned for the bad day

What happens when the agent is unsure, the API is down or a new document type arrives? If the answer is "we'll see", the first bad day ends the project.

## How we build agents instead

**The process first, AI second.** We write the steps down with the person who does the work today. The workflow, the rules and the checks are normal software. AI is used only where a person was reading or sorting: understanding an email, pulling fields out of a PDF, drafting a reply.

**Rules check everything AI produces.** Does the customer exist? Does the article number match the price list? Is the date possible? These checks are fixed rules, not AI, so they behave the same way every time.

**A person approves what matters.** Replies to customers, entries in the ERP, anything with money: the agent prepares, a person approves with one click. Fields the agent is unsure about are marked.

**Read-only first.** In the first weeks the agent only reads and reports. Write access comes after the results have been checked on real cases.

**A plan for failure.** Every run is logged. When something fails, a named person gets an alert and the work goes back to manual the same day.

## A simple test before you start

Answer four questions about the process you want to automate:

1. Can someone write the steps down on one page?
2. Is there one source of data you trust?
3. Has the process stayed the same for the last year?
4. If the automation stops, can a person take over the same day?

If one of the answers is no, fix that first. Our [free calculator](/tools/automation-calculator) asks these four questions and adds the yearly cost of the manual work.

## Where this works for us

- Our own company runs on AI agents instead of more than 12 separate tools; tool costs went from $1,200 to $210 a month. [See the system](/portfolio/digidog-ai-operations-system).
- For a jewelry brand, a Make automation reads customer emails and prepares the first sketch; about 70% of the time was saved. [See the case](/portfolio/ai-jewelry-sketch).
- For order entry, see how the same pattern works step by step: [PDF orders into your ERP without retyping](/blog/pdf-orders-into-erp-without-retyping).

## Talk it through

In a **free 30-minute intro call** you show us one process. We tell you plainly whether an agent fits, what it should do, and what it should not.

**[Book a free intro call →](https://calendly.com/erik-budanov/beratungsgespraech)**

## Sources

- [Fortune: MIT report — 95% of generative AI pilots at companies are failing (Aug 18, 2025)](https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/)
- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (June 25, 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

    `,
  },
  {
    slug: "pdf-orders-into-erp-without-retyping",
    title: "PDF Orders Into Your ERP Without Retyping: How an AI Agent Does It",
    metaTitle: "PDF Orders Into ERP Without Retyping | AI Order Entry",
    metaDescription: "Purchase orders and invoices arrive as PDF and someone types them into the ERP. How an AI agent reads them, checks them against your data and leaves the approval to a person.",
    excerpt: "Orders and invoices arrive as PDF, and someone types them into the ERP. Here is how an AI agent takes over the typing while your team keeps the final check.",
    image: "/images/blog/covers/agent-desk.webp",
    tag: "AI agents · Order processing",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-12-15",
    readTime: "6 min read",
    keywords: ["PDF to ERP automation", "automate order entry", "AI order processing", "manual data entry automation", "purchase order automation", "AI agent for manufacturing"],
    faqs: [
      { question: "Can an AI agent enter PDF orders into an ERP?", answer: "Yes. The agent reads the PDF or email, extracts customer, article numbers, quantities, prices and dates, checks them against your ERP data and prepares the entry. A person approves it before it is written to the ERP." },
      { question: "Does the agent write into the ERP on its own?", answer: "Not in our setups. The agent prepares the entry and marks every field it is unsure about. Your team approves, and only then is the order written to the ERP." },
      { question: "Which ERP systems does this work with?", answer: "Any ERP with an API or a file import, for example SAP, Microsoft Dynamics or a sector ERP. If the system has neither, the first step is to check what interface is possible." },
      { question: "When is order entry not worth automating?", answer: "When you receive only a few documents a day, when the process changed in the last year, or when your main customers already send orders through EDI. Calculate hours per week times internal hourly cost times 52 before you decide." },
    ],
    content: `
**Short answer:** an AI agent can read purchase orders, delivery notes and invoices from PDF or email, check every field against your ERP data and prepare the entry. A person approves it, and only then is it written to the ERP. The typing goes away; the control stays with your team.

## Where the hours go

In most mid-size industrial companies, orders still arrive the same way: a PDF attached to an email. Someone in the back office opens it, reads the customer number, the article numbers, quantities, prices and delivery dates, and types them into the ERP. The same happens with delivery notes and supplier invoices.

Nothing about this work is difficult. It is slow, it has to be done every day, and a typing mistake in an article number or a quantity becomes a wrong delivery two weeks later.

## Why "we check it by eye" is not a control

Most teams catch typing mistakes by looking over the entry once more. A study on data entry methods found that checking by eye was not significantly better than not checking at all. Entering the data twice and comparing was far more accurate, but nobody has time to type every order twice ([Barchard & Pace, 2011](https://doi.org/10.1016/j.chb.2011.04.004)).

That is the opening for an agent: it does the first entry, and your person does the second look with the original next to it.

## How the agent works, step by step

1. **It watches the inbox.** Orders that arrive by email or through a form are picked up as they come in.
2. **It reads the document.** Customer, order number, article numbers, quantities, prices, delivery date and address are pulled out of the PDF.
3. **Rules check every field against your ERP.** Does this customer exist? Does the article number exist? Does the price match the price list? Is the delivery date possible? These checks are fixed rules, not AI.
4. **A person approves.** Your colleague sees the original PDF next to the prepared entry. Fields the agent is unsure about are marked. One click approves, or the field is corrected.
5. **The order is written to the ERP** through the API or an import file, and every step is logged.

The order matters. The process and the rules come first; AI does only the reading. This is what keeps the result predictable: AI is good at reading a messy PDF, and bad at deciding on its own what should happen to your order book.

## What we need from you to build it

- 30 to 50 real documents from the last months, including the ugly ones
- Access to the ERP interface (API or import), in a test environment first
- One person who knows the exceptions: the customer who always writes old article numbers, the supplier whose invoices have two pages

## When you should not automate this

Automation is not always the right answer. Leave the process as it is if:

- **You receive only a few documents a day.** The saving will not pay for the build.
- **The process changed in the last year.** Fix and settle the process first; automating a moving target is expensive.
- **Your main customers can send orders through EDI.** That is the better solution for them. The agent is for everyone else.

A quick check: hours per week spent on typing × internal hourly cost × 52. As an example, 10 hours a week at €35 is €18,200 a year. Put in your own numbers. If the result is small, a better spreadsheet may be enough.

## What we have built so far

We have not yet built order entry for an ERP in a manufacturing company, and we say so. The same pattern (read the document, check it, let a person approve) runs in systems we built:

- For a jewelry brand, an automation in Make reads customer emails, extracts the requirements and prepares the first sketch. About 70% of the time was saved. [See the case](/portfolio/ai-jewelry-sketch).
- For a multi-branch company, we connected HubSpot CRM to their specialist software through its API. [See the case](/portfolio/hubspot-dental-crm).
- Our own company runs on AI agents instead of more than 12 separate tools. [See the system](/portfolio/digidog-ai-operations-system).

That is why we start small: one document type, a fixed-price pilot of 2 to 3 weeks, on your real documents.

## Show us one document flow

In a **free 30-minute intro call** you show us how one order travels from the inbox into your ERP. We tell you plainly whether an agent fits, and what it should not do.

**[See how we work with industrial companies →](/for/industrial-companies)**

## Sources

- [Barchard, K. A., & Pace, L. A. (2011). Preventing human error: The impact of data entry methods on data accuracy and statistical results. Computers in Human Behavior, 27(5)](https://doi.org/10.1016/j.chb.2011.04.004)

    `,
  },
  {
    slug: "google-ads-mcp-server-claude",
    title: "Google Ads MCP Server: Connect Claude to Google Ads and GA4 (Real Case)",
    metaTitle: "Google Ads MCP Server for Claude: Setup + Real Case",
    metaDescription: "How a Google Ads MCP server connects Claude to your ad accounts, GA4 and sales data. Google's official servers vs a custom one, and a real case: €18,099 duplicate ad spend found.",
    excerpt: "One Claude chat that reads Google Ads, GA4 and your booking data together. What the official Google servers can do, where a custom server helps, and what we found for a real client.",
    image: "/images/blog/covers/google-ads-mcp.webp",
    tag: "MCP · Google Ads",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-11-25",
    readTime: "7 min read",
    keywords: ["google ads mcp server", "google ads mcp", "claude google ads", "google analytics mcp server", "ga4 mcp", "mcp server marketing", "ai agent google ads"],
    faqs: [
      { question: "What is a Google Ads MCP server?", answer: "It is a small program that connects an AI assistant such as Claude to the Google Ads API through the Model Context Protocol (MCP). You ask in plain language, the server runs the query against your ad accounts and Claude answers with the real numbers." },
      { question: "Is there an official Google Ads MCP server?", answer: "Yes. Google publishes an open-source Google Ads API MCP server (github.com/googleads/google-ads-mcp). It reads account data with Google Ads queries and can create assets and manage labels. It does not create or change campaigns, ad groups, ads, budgets or bids." },
      { question: "Can Claude read Google Analytics 4 too?", answer: "Yes. Google also publishes a Google Analytics MCP server. It is read-only and can run standard, realtime, funnel and conversion reports on your GA4 properties." },
      { question: "When do I need a custom MCP server instead?", answer: "When the answer needs data from more than Google: bookings, CRM, revenue or stock. A custom server joins these sources, so Claude can compare ad spend with real sales instead of only clicks and conversions." },
      { question: "Is it safe to let an AI agent touch my ad budget?", answer: "Start read-only. Let the agent find and report problems, and keep budget, bid and campaign changes with a person who approves them." },
    ],
    content: `
Most marketing questions need three tabs: Google Ads, Google Analytics and the system where the money actually lands. A Google Ads MCP server puts them into one conversation. You ask "Which campaigns brought bookings last week?" and Claude answers from your real accounts.

We built this for a client, a tour operator in Europe. In this post: what a Google Ads MCP server does, what Google's official servers can and can't do, and what we found when one chat could see all the data at once.

## What a Google Ads MCP server does

MCP (Model Context Protocol) is the standard way to connect an AI assistant to a tool. If you are new to it, start with [What is MCP?](/blog/what-is-mcp-model-context-protocol).

A Google Ads MCP server sits between Claude and the Google Ads API:

1. You ask a question in plain language.
2. Claude picks the right tool on the server and writes the query.
3. The server runs it against your ad accounts and returns the data.
4. Claude reads the result and answers, or asks the next question itself.

No exports, no copying numbers into a spreadsheet.

## Google's official servers

Google now publishes two open-source servers that matter for marketing:

| Server | What it can do | What it can't do |
|---|---|---|
| Google Ads MCP | read all account data, create assets, manage labels | change campaigns, ads, budgets or bids |
| Google Analytics MCP | GA4 reports: standard, realtime, funnels, conversions | change any GA4 settings |

Both run on your own computer or server and log in with your Google account. For a team that only needs answers from Google data, this is a good, free start.

## Our setup: one chat for ads, analytics and bookings

[Be Original Tours](/portfolio/beoriginaltours-operations) sells walking, day and night tours in several European cities. Their ad spend runs through Google Ads, traffic is measured in GA4, and the real result, a booked tour, lives in their own booking data.

So we built one custom MCP server with **51 tools**. It reads:

- **Google Ads**: all accounts under the manager account (MCC) at once
- **GA4**: traffic and conversions per page and source
- **Booking data**: tours, bookings, guests and sales channels

![Claude answering a bookings question from live business data](/images/blog/building-with-ai/claude-analytics.webp)

In the screenshot, a manager asks how many bookings the Berlin walking tour had in the last 10 days. Claude runs the query and answers: 76 bookings, 148 guests, with the busiest days and the split by sales channel. That used to mean opening the booking system and building a report.

## What we found: €18,099 of duplicate ad spend

Because the agent saw every ad account at once, it noticed something nobody had seen in the single-account view: **a second ad account was running the same campaigns again**. Two accounts were paying for the same clicks. The duplicate spend added up to **€18,099**.

Inside one account, every number looked normal. The problem only showed up when the accounts were compared side by side, which is exactly what a person rarely has time to do and an agent does in seconds.

The same agent also pulled **6,850 customer reviews from 12 cities** onto the website, so every tour page shows real reviews.

## Official server or custom server?

| You need | Use |
|---|---|
| answers from Google Ads only | official Google Ads MCP |
| answers from GA4 only | official Google Analytics MCP |
| ads compared with real sales, CRM or bookings | custom MCP server |
| reports, alerts and checks that run on their own | custom server plus a scheduled agent |

The official servers answer "what happened in Google". A custom server answers "did the money come back", because it joins ad data with the system where revenue is recorded.

## How to set it up

1. **Pick the questions first.** Write down the 5 to 10 questions you ask every week. They decide which data the server needs.
2. **Create a Google Cloud project** and an OAuth login for the Google Ads and Analytics APIs. Check Google's current requirements for Google Ads API access.
3. **Use the manager account (MCC)** if you have more than one ad account, so the agent sees them all.
4. **Start read-only.** For the first weeks the agent only reads and reports.
5. **Connect Claude.** Add the server to Claude Desktop, Claude Code or your team's Claude workspace.
6. **Add your own data.** Bookings, CRM or shop data turn ad reports into revenue reports.

## Keep a person in charge of the money

An agent that finds €18,099 of waste is useful. An agent that changes budgets on its own is a risk. Our rule: the agent reads, compares and recommends; a person approves every change to budgets, bids and campaigns.

## Want this for your ad accounts?

We run a **free 45-minute AI process walk-through**. We look at how you report on ads and sales today and show where one connected agent could take that work over. You leave with concrete next steps, whether or not you work with us.

**[Book your free AI process walk-through →](https://calendly.com/erik-budanov/beratungsgespraech)**

More on what we build: [AI integration services](/services/ai-integration) · [Claude Code for business](/blog/claude-code-for-business)

## Sources

- [Google Ads API: MCP server developer guide](https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server)
- [Google Ads MCP on GitHub](https://github.com/googleads/google-ads-mcp)
- [Google Analytics: MCP server](https://developers.google.com/analytics/devguides/MCP)
    `,
  },
  {
    slug: "claude-code-for-business",
    title: "Claude Code for Business: What It Can Do in Your Company",
    metaTitle: "Claude Code for Business: 5 Real Uses in Companies",
    metaDescription: "Claude Code doesn't only write code, it runs it. 5 real uses from operations, CRM, marketing and DevOps, the building blocks explained, and how to start without risk.",
    excerpt: "Claude Code doesn't only write code, it runs it. Here is what that means for operations, CRM, marketing and servers, with real examples.",
    image: "/images/blog/building-with-ai/claude-analytics.webp",
    tag: "Claude Code · AI integration",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-10-28",
    readTime: "7 min read",
    keywords: ["Claude Code for business", "Claude Code", "AI integration", "AI agents for business", "MCP", "Claude consulting"],
    faqs: [
      { question: "What is Claude Code?", answer: "Claude Code is Anthropic's agent that works directly on your projects. You describe a goal in plain language; it reads files, plans, writes and runs code, checks the result and fixes problems." },
      { question: "Is Claude Code only for developers?", answer: "No. Because it runs code, it can read business data, use your tools through MCP connectors, build reports and automate workflows in operations, sales, marketing and IT." },
      { question: "How do we start with Claude Code safely?", answer: "Pick one process, plan before building, start with read-only access, and keep a human approving emails, payments and anything public." },
    ],
    content: `
Most people hear "Claude Code" and think of a tool for programmers. That's where it started. But the real shift is something else: Claude Code doesn't only write code, it runs it. And code can read your data, call your tools, send emails, build reports and recalculate numbers. That makes it useful far beyond the IT department.

At DigiDog we use Claude Code every day: for client systems, for our own marketing, for our servers. This post shows what that looks like in practice, what it means for a business, and how to start without risk.

## What Claude Code actually is

Claude Code is Anthropic's agent that works directly on your projects. It runs in the terminal, in your code editor, in the desktop app or in the browser. You describe the goal in plain language. Claude reads the relevant files, makes a plan, writes the code, runs it, checks the result and fixes what doesn't work.

The difference to a chatbot: a chatbot gives you an answer to copy. Claude Code does the work and shows you what it did.

## 5 things Claude Code does in real companies

### 1. Runs daily operations

For [Be Original Tours](/portfolio/beoriginaltours-operations), a tour operator in Europe, bookings arrive by email, guides need schedules and payments need tracking. We connected these pieces. Booking data is pulled from emails automatically, and guides, schedules and payments sit in one dashboard. The managers now ask questions like "How did the Berlin tours do last week?" instead of opening reports.

### 2. Works as a CRM assistant

Our own CRM has an MCP server. That means Claude can create a client, move a deal to the next stage, draft a follow-up or show all communication with a customer, right from the chat. Nobody updates the CRM by hand anymore.

### 3. Does the marketing analysis

Before this post was written, Claude pulled search trends for five countries, checked our Search Console data, compared keywords and suggested the topics. It also publishes posts, requests indexing in Google and prepares the weekly report. A marketing manager used to need ten tabs and half a day for this.

### 4. Takes care of servers and deployments

Our internal task board runs on our own server. Claude Code builds it, runs the tests, deploys new versions and checks that everything is online. If a deploy fails, it reads the logs and fixes the cause.

### 5. Builds internal tools in hours instead of weeks

In a [live workshop](/blog/building-with-ai-claude-workshop), Claude built a QR inventory app for a small shop, from plan to live link, in about 25 minutes. Most companies have dozens of small tools like this they never built because they were "too small for a project". Now they aren't.

## The building blocks, explained for business

You don't need to remember technical names, but it helps to know what's possible:

- **Project memory (CLAUDE.md):** rules Claude follows every time, for example "always write German texts formally" or "never touch the live server without a test".
- **Skills:** saved know-how. After a long session, Claude writes down how your project works. Next time it starts from there.
- **MCP connectors:** the bridge to your tools: CRM, Google Analytics, Gmail, Asana, your database. One chat instead of twenty dashboards.
- **Subagents:** Claude can hand parts of a job to helpers that work in parallel, for example one researches, one checks the result.
- **Hooks:** automatic checks that run every time, for example "run the tests after every change" or "block this command". They are rules Claude can't skip.

## How to start without risk

1. **Pick one process.** Not "AI for everything", but one task that costs time every week: reporting, lead research, booking handling, invoices.
2. **Plan before you build.** Write down what should happen, what must never happen and how you'll check the result. In our experience, planning is the main part.
3. **Start with read-only access.** Let Claude read and report first. Write access comes after you trust the results.
4. **Keep a human in the loop.** Claude prepares, a person approves. Emails, payments and anything public get a final check.

## What it doesn't replace

Claude Code is fast, but it isn't magic. Someone still needs to define the goal, understand how good software is built and check the result. That's why the best setups pair Claude with an experienced engineer who knows your business, not with a blank prompt.

## Where could Claude fit in your business?

We run a **free 45-minute AI process walk-through**. We go through one of your processes with you and show where Claude Code or an AI agent can take over the repetitive work. You leave with concrete next steps, whether or not you work with us.

**[Book your free AI process walk-through →](https://calendly.com/erik-budanov/beratungsgespraech)**

## Sources

- [Anthropic: Extend Claude Code (CLAUDE.md, skills, MCP, subagents, hooks)](https://code.claude.com/docs/en/features-overview)
- [DigiDog: Building with AI, full workshop video](/blog/building-with-ai-claude-workshop)

    `,
  },
  {
    slug: "building-with-ai-claude-workshop",
    title: "Building with AI: From Idea to a Live Business App with Claude (Full Workshop)",
    metaTitle: "Building with AI: A Live Business App with Claude | Full Workshop",
    metaDescription: "Full workshop video: Claude answers marketing questions from live data, MCP connects AI to business apps, and a QR inventory app goes from plan to live on Vercel.",
    excerpt: "A full workshop recording: Claude pulls real business data, writes and tests code, pushes it to GitHub and ships a working app while a person sets the direction.",
    image: "/images/blog/building-with-ai/layers.webp",
    tag: "AI Workshop · Video",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-10-26",
    readTime: "8 min read · 78 min video",
    keywords: ["building with AI", "Claude workshop", "Claude Cowork", "MCP", "AI app development", "AI agents for business"],
    video: {
      youtubeId: "RW-hpB3bRtw",
      title: "Building with AI: From Idea to a Live Business App with Claude",
      duration: "PT1H18M5S",
      chapters: [
        { time: "0:00", title: "Introduction and agenda" },
        { time: "2:58", title: "AI as a new layer of computing" },
        { time: "7:13", title: "Live demo: Claude as a marketing manager" },
        { time: "14:45", title: "MCP: how AI talks to your apps" },
        { time: "18:19", title: "Skills: save context once, reuse it" },
        { time: "19:52", title: "Plan, implement, test" },
        { time: "22:49", title: "The app: QR inventory for a small shop" },
        { time: "23:42", title: "Planning the app with ChatGPT and Claude" },
        { time: "37:29", title: "GitHub and Vercel: from code to a live link" },
        { time: "42:10", title: "Demo: scan in, scan out, watch the numbers" },
        { time: "46:49", title: "Adding a feature live: product categories" },
        { time: "50:31", title: "A second opinion: security audit with Codex" },
        { time: "57:52", title: "How Claude pushed code from the Mac" },
        { time: "1:00:48", title: "Testing the new feature in the live app" },
        { time: "1:04:31", title: "Result: about 25 minutes instead of 1–2 days" },
        { time: "1:06:35", title: "Q&A: investing, lead generation, Cowork vs Code" },
      ],
    },
    faqs: [
      {
        question: "What is MCP in simple words?",
        answer: "MCP (Model Context Protocol) is one standard way for AI to talk to business apps. Instead of custom code for every API, a connector lets Claude read and write data in tools like Gmail, Asana, GitHub or Google Analytics.",
      },
      {
        question: "How long did it take to build the inventory app with Claude?",
        answer: "About 25 minutes from plan to a live app on Vercel, including a new feature added during the workshop. An engineer would normally need one to two days.",
      },
      {
        question: "Do I need to be a developer to build apps with Claude?",
        answer: "You need a basic understanding of engineering to plan, build and test well. Claude does the heavy lifting, but a person still sets the direction and checks the result.",
      },
      {
        question: "What is the difference between Claude Cowork and Claude Code?",
        answer: "Both use the same model and tools. Claude Code is built for developers and works with branches. Cowork is better when you want lots of context, documents and connectors in one place.",
      },
    ],
    content: `
Most AI demos show a chatbot answering questions. This workshop shows something different. Claude pulls real business data, writes and tests code, pushes it to GitHub and ships a working app, while a person sets the direction.

I gave this talk at an event of the [Aibuben](https://aibuben.xyz) AI community. The full recording is above. Click a chapter to jump straight to the part you need.

## What you will learn

- Why natural language is a new layer of computing, and what that changes for your team.
- How Claude answers business questions from Google Analytics, Ahrefs and a booking system in one chat.
- What MCP is, and why it works like a USB-C port for your business apps.
- How to plan, build, test and deploy a small business app with Claude.
- How to use a second AI as an independent reviewer for security and code quality.

## 1. AI is a new layer of computing

Computers started with electricity on and off. Then came assembly, C, and later JavaScript and Python. Each layer let people give commands in a way that was easier to read.

Natural language is the next layer. You no longer tell the machine how to do something step by step. You tell it what you want, and it writes the code, runs it and checks the result.

![Each layer hides the last: from transistors to natural language](/images/blog/building-with-ai/layers.webp)

I use a sailing picture for this. A sailor pulls every rope by hand, watches the wind and reads the stars. A captain sets the destination and decides where the boat should go. With AI, your job moves from sailor to captain.

## 2. Live demo: Claude as a marketing manager

The first demo uses a real business: [Be Original Tours](/portfolio/beoriginaltours-operations), a tour operator in Europe that sells walking, day and night tours online.

An SEO manager used to jump between Google Analytics, Ahrefs and the booking system, export reports, and spend hours joining the numbers. In the demo, I just ask questions in one chat:

- Which pages and keywords drive the most traffic?
- Show me the bookings from the last 10 days.
- Which countries do my visitors come from?

Claude picks the right tool for each question. When the booking system's connector failed, it switched to the API by itself and still returned the numbers.

![Claude answering a bookings question from live business data](/images/blog/building-with-ai/claude-analytics.webp)

The point: you no longer need 20 dashboards. You need one place where you can ask questions and connect the answers.

## 3. MCP: a USB-C port for business apps

Before MCP (Model Context Protocol), every app had its own API. To pull emails from Gmail or events from a calendar, a developer had to read the documentation and write custom code for each service.

MCP is one standard way for AI to talk to apps. In Claude, these are called connectors: Gmail, Asana, ClickUp, Ahrefs, GitHub, Vercel and more. You can also build your own. Read more in our guide: [What is MCP?](/blog/what-is-mcp-model-context-protocol)

One example from the talk: give Claude a spreadsheet with 100 tasks, and it creates all of them in Asana with the right owner and priority.

## 4. Skills: stop repeating yourself

After a long session, for example setting up a server, Claude can write a skill. A skill is a short guide to the project: how the code is organised, where the data lives and what can be changed. Every new session can use it right away.

My advice: when you finish setting up a project, save a skill.

## 5. Plan, implement, test

If you start building without a plan, after five or six prompts the app reaches a state you cannot follow. Then you spend your time debugging.

So spend more time on the plan. Choose the data models, the stack and the API before writing any code. Add tests from day one, because the bigger the app gets, the harder it is to find errors without them.

## 6. The app: QR inventory for a small shop

The live build is a small logistics app:

- Scan a QR code when goods arrive, and the stock goes up.
- Scan it again when you sell, and the stock goes down.
- A dashboard shows revenue, sales and low-stock alerts.

![The workshop app: a small shop's inventory with QR codes](/images/blog/building-with-ai/inventory-app.webp)

**Stack:** Next.js, TypeScript in strict mode, MongoDB Atlas, GitHub and Vercel.

I first asked ChatGPT for an overview, then asked Claude to turn it into a detailed plan: folder structure, data models (product, stock movement, sale), API routes and a test checklist. Claude added a low-stock alert on its own.

Why React and Next.js? They are the most common web technologies online, and the more examples an AI has seen, the more precise its output is. Strict TypeScript also keeps the AI inside clear rules, so it writes less messy code.

## 7. From code to a live link

The code lives on GitHub. Vercel watches the repository, and every time new code is pushed, it rebuilds and publishes the app. You only add the database connection once.

In the demo, I scan a spaghetti package as new stock, sell two, and watch the stock drop from 30 to 28 while the revenue updates on the dashboard.

![Scanning a new product into stock for the first time](/images/blog/building-with-ai/scan-new-product.webp)

## 8. A new feature, live

Next, I ask Claude to let me pick a category when I scan a new product. Claude reads the existing code, proposes how the feature should work and builds it. Then it runs the type check and the build, commits and pushes.

Two moments stand out:

- **A second AI as reviewer.** While Claude builds, Codex reads the same project and writes a security and code-quality audit into a file, without changing any code. A second opinion catches what the first model misses.
- **Solving its own problem.** GitHub refused the push from Claude's sandbox. Claude switched to Desktop Commander, ran the push from my Mac, and Vercel deployed the update.

A few minutes later, the categories were live in the app.

![The new category field, live in the app a few minutes later](/images/blog/building-with-ai/categories.webp)

## 9. The result

The app went from plan to live in about 25 minutes. An engineer would normally need one or two days.

There are limits. You still need a basic understanding of engineering to plan, build and test well. AI does the heavy lifting, but the captain still decides where the ship goes.

## 10. Q&A highlights

- **Screening investments.** An attendee from finance asked about narrowing 1,000 possible investments down to 10. My answer: write your criteria down, let code collect the public data, and let Claude work on top of that data. We run a lead generator the same way: it finds newly registered companies in Zurich and researches who owns them.
- **Cowork or Claude Code?** Same model and the same tools underneath. Claude Code is built for developers and works with branches. Cowork is better when you want lots of context, documents and connectors in one place.
- **Scheduled tasks.** I already use them for SEO work. Claude works through a sheet, notes what it did, and continues in the next session.

## Key takeaways

1. Your role moves from doing the work to setting the direction.
2. MCP connectors turn many dashboards into one conversation.
3. Plan first, test from the start, and use a second AI as a reviewer.
4. Prototypes that took days can now take an afternoon.

## Where could Claude or AI agents fit in your business?

We run a **free 45-minute AI process walk-through**. We go through one of your business processes with you, such as bookings, reporting, lead research or inventory, and show where Claude or an AI agent can take over the repetitive work. You leave with a short list of concrete next steps, whether or not you work with us.

**[Book your free AI process walk-through →](https://calendly.com/erik-budanov/beratungsgespraech)**

Thanks to Aram Adamyan and the Aibuben community for hosting the event.
    `,
  },
  {
    slug: "senior-developers-ai-future-software-engineering",
    title: "Why Senior Developers May Be the Last Generation of Traditional Software Engineers",
    metaTitle: "Senior Developers and the Future of Software Engineering",
    metaDescription: "How AI coding agents could reshape software careers, from junior tasks to technical leadership—with research, a client example, and the limits of automation.",
    excerpt: "AI is moving from helping with individual tasks to organizing whole workflows. The same shift could eventually reach technical leadership.",
    image: "/images/blog/covers/claude-code-team.webp",
    tag: "AI & Software Engineering",
    category: "software",
    author: "Erik Budanov",
    date: "2026-10-14",
    readTime: "7 min read",
    keywords: ["AI coding agents", "senior developers", "future of software engineering"],
    content: `
AI is moving from helping with individual tasks to organizing whole workflows. The same shift could eventually reach technical leadership.

A booking arrives by email. A guide needs a schedule. A payment needs to be tracked. Behind a tour business, there is a constant flow of work that customers never see.

For our client [Be Original Tours](/portfolio/beoriginaltours-operations), we connected those operational pieces. Booking information was extracted from emails and stored alongside guide records. Automation supported scheduling, and a dashboard brought together schedules, guides, and payments. Discord delivered notifications.

The foundation was connected software and business information. Managers could then use that information by asking questions about revenue, outstanding work, and tour performance.

That is a useful example of what is changing. Software still handles the records and workflows, but people can increasingly ask for an answer instead of working through each interface themselves.

This is one business’s shift toward connected systems and conversational access. It opens a broader question: how far can agents reach into the work of building and maintaining software itself?

## From a chat window to a working system

On November 30, 2022, ChatGPT launched with code debugging among its examples. The basic interaction was conversational: describe a problem, get an explanation or code to work with.

By November 2024, Cursor’s early Composer agent could choose relevant project information and use the terminal. AI assistance was moving deeper into the coding environment.

In May 2025, Codex could edit a project’s code and run automated tests and code checks. By September 2025, Cursor offered detailed planning alongside browser tools for screenshots and interface improvements.

The workflow had expanded from asking for a function to planning changes, implementing them, running automated checks, and inspecting the interface. These capabilities still required validation. A screenshot alone cannot establish that every user flow works.

## We are getting better at building with AI

The tools are improving. So is the way we use them.

A vague request such as “build the feature” leaves too much open. A better starting point describes what the user should be able to do, what must never happen, and how the result will be checked. That gives both the agent and the reviewer a clear target.

The work can then be divided into small changes. Automated tests check expected behavior. Browser checks test whether the visible page actually works. A safe release process limits the damage if something was missed.

Separate checks matter. Asking another agent whether the first agent’s work looks correct is not enough. Both can make the same wrong assumption, so the checks need to test the result against the original requirements.

There is also value in making the software simpler. Less repeated setup code and fewer unnecessary moving parts give agents and people less to misunderstand. Better results come from better instructions, stronger checks, and simpler systems, not merely from adding more agents.

## The first pressure is already visible

A June 2026 IZA study found a 14–15% relative decline in junior versus senior US software developer job openings after ChatGPT’s release. That measures advertised positions, not jobs already lost.

Stanford researchers examined employment through June 2026. Among workers aged 22 to 25, employment in jobs most exposed to AI was about 19% below the level implied by trends in less-exposed jobs.

The studies cover different groups. One concerns software job openings; the other covers young workers across occupations. The Stanford finding is descriptive and does not prove AI caused the gap.

These figures do not establish the future of the profession. They do make the question about junior hiring harder to ignore: if fewer beginners get paid experience, where do future seniors come from?

The bigger question is how many seniors companies will need.

## Five stages that could change the career ladder

The Be Original Tours example shows a change in how work can be done. The following stages go further. They describe a possible direction for software teams, not something that the business has already demonstrated.

### 1. Junior work moves to agents

An agent investigates a small bug, changes the code, and adds a test. A human reviews the result.

The company gets the task completed with fewer human hours. But a beginner also loses some of the paid work through which developers traditionally learned.

### 2. Agents build complete features

The next assignment spans several parts of an application: the visible page, the stored data, and a connection to another service. Specialized agents can share the work.

If they complete these larger assignments reliably, fewer people are needed for everyday implementation. Engineers focus on difficult cases and checking outcomes.

### 3. Senior decisions become easier to automate

Senior engineers decide how systems fit together and what could go wrong. They compare approaches, investigate failures, and judge the consequences of a change.

Those activities are harder than producing a small piece of code. But if agents become better at understanding systems and testing alternatives, more of that work can move to them too.

### 4. A technical leader directs the agents

One experienced person could coordinate a team of agents while the business owner sets priorities. The role starts to resemble a CTO, or chief technology officer, organizing technical decisions and delivery.

This creates a powerful transition role. It also creates another set of tasks to automate: assigning work, comparing solutions, checking progress, and deciding what needs another attempt.

### 5. Agents coordinate other agents

A coordinating agent could turn a business goal into tasks, assign specialists, examine their results, and send failed work back for changes. If this becomes dependable, parts of technical leadership move into the system as well.

People and companies would still make business commitments and carry legal responsibility. That is separate from personally performing every technical function of a CTO.

These stages may overlap, stall, or arrive in a different order. The important point is that automation does not have to stop when the work becomes senior or managerial.

## More software does not guarantee more developer jobs

Cheaper development could make custom software affordable for many more businesses. That creates demand for products that would otherwise never get built.

But the outcome for employment depends on who serves that demand. If agents build and maintain much of the additional software, a growing market does not automatically require a growing human workforce.

The same pressure affects prices. Developers can become more productive while customers expect cheaper projects. Competitors have access to the tools too.

## The last traditional generation

Current agents still make mistakes. They can miss security problems, misunderstand a business rule, and produce changes that pass a narrow test while breaking the real workflow. An impressive demonstration is not the same as running a dependable service for months.

For businesses, the practical value comes from defining the right outcome, checking the real workflow, and releasing changes safely. Experienced engineers remain valuable because they can connect those pieces and recognize failures that automated checks miss.

That value does not guarantee a permanent role supervising AI. Supervision itself can become more automated as the systems improve.

Today’s seniors may be a transitional generation. They gained their experience through years of implementation and production problems, and they may now help automate the process that trained them.

There is no reliable date for that outcome. But software could become more abundant while the traditional profession of producing it becomes smaller.

What will you create, manage, or own when writing code is no longer the scarce skill?

## Sources

- [IZA: Generative AI and the Redefinition of Entry-Level Software Work, June 2026](https://www.iza.org/publications/dp/18723/generative-ai-and-the-redefinition-of-entry-level-software-work).
- [Stanford Digital Economy Lab: Canaries in the Coal Mine, August 2026 update, with data through June 2026](https://digitaleconomy.stanford.edu/news/canariesaug26/).
- [OpenAI: Introducing ChatGPT, November 30, 2022](https://openai.com/index/chatgpt/).
- [Cursor: Early Composer agent, November 24, 2024](https://cursor.com/changelog/0-43-x).
- [OpenAI: Introducing Codex, May 16, 2025](https://openai.com/index/introducing-codex/).
- [Cursor: Plan Mode and browser tools, September 29, 2025](https://cursor.com/changelog/1-7).
    `,
  },
  /* ─── AI CLUSTER ─── */
  {
    slug: "ai-automation-for-mid-size-companies",
    title: "AI Automation for Mid-Size Companies: A Practical Guide",
    metaTitle: "AI Automation for Mid-Size Companies — Implementation Guide",
    metaDescription:
      "Learn how mid-size companies (50-200 employees) can implement AI automation to cut repetitive manual work. Real workflows, ROI calculations, and step-by-step implementation roadmap.",
    excerpt:
      "Mid-size companies lose a lot of team time to repetitive tasks. Here's how AI automation changes that — with real workflows, not hype.",
    content: `
## Why Mid-Size Companies Are the Perfect AI Automation Candidates

Large enterprises have dedicated AI teams. Startups move fast but lack processes to automate. Mid-size companies (50–200 employees) sit in the sweet spot: enough repetitive processes to automate, enough budget to invest, and enough pain to justify the change.

At Digidog, we've helped companies in this bracket automate invoice processing, lead qualification, support ticket routing, meeting summaries, and data entry.

## The 5 Highest-ROI Automation Opportunities

### 1. Lead Qualification & CRM Updates
Your sales team spends hours manually scoring leads and updating CRM fields. An AI workflow can qualify inbound leads in seconds, enrich them with company data, score them based on your ideal customer profile, and route them to the right rep — all before your morning coffee.

### 2. Invoice Processing & Data Entry
Every invoice that arrives as a PDF, email attachment, or scan needs to be extracted, validated, matched to a PO, and entered into your accounting system. AI can handle most of this automatically, and unclear cases go to a person for review.

### 3. Support Ticket Triage
Instead of a human reading every support ticket to decide where it goes, AI classifies by urgency, department, and topic — then routes automatically. Complex tickets get escalated; simple ones get auto-responded.

### 4. Meeting Summaries & Action Items
Every meeting generates notes, action items, and follow-ups. AI listens (or reads transcripts), extracts decisions and tasks, and pushes them directly to your project management tool.

### 5. Report Generation
Weekly reports, monthly dashboards, quarterly reviews — all pulling from multiple data sources. AI compiles, formats, and distributes them automatically.

## How to Calculate Your AI Automation ROI

The formula is straightforward:

**Monthly ROI = (Hours Saved × Average Hourly Cost) − AI System Monthly Cost**

An example with round numbers: a company spends €5,000 a month on tasks AI can take over. The build costs €15,000 and maintenance €500 a month. The saving is €4,500 a month, so the build is paid back after a little more than three months. Put in your own numbers.

## Implementation Roadmap: 4 Phases

### Phase 1: Audit & Opportunity Mapping (Week 1-2)
We map your workflows, identify bottlenecks, and calculate the ROI for each automation candidate.

### Phase 2: Pilot Automation (Week 3-6)
We build and deploy the highest-ROI automation first. This proves the concept and generates quick wins.

### Phase 3: Scale & Integrate (Month 2-3)
Based on pilot results, we expand to additional workflows and integrate with your existing tools (CRM, ERP, Slack, email).

### Phase 4: Monitor & Optimize (Ongoing)
AI systems need monitoring. We track accuracy, handle edge cases, and continuously improve the automations.

## What Makes Digidog Different

We don't just "add AI" — we engineer complete workflow systems. Our stack includes Claude and GPT for language tasks, custom ML models for classification, and direct API integrations with your existing tools. Every automation comes with a monitoring dashboard and human fallback.

Ready to see how much time your team could save? See our [AI Integration service](/services/ai-integration) for the menu, or [book a free AI audit](https://calendly.com/erik-budanov/beratungsgespraech) for your specific stack.
    `,
    image: "/images/blog/covers/ai-automation.webp",
    tag: "AI Automation",
    category: "ai",
    author: "Erik Budanov",
    updated: "2026-12-15",
    date: "2026-03-10",
    readTime: "8 min read",
    keywords: ["ai automation agency", "ai automation for business", "ai workflow automation", "business process automation"],
  },

  {
    slug: "what-is-mcp-model-context-protocol",
    title: "What Is MCP (Model Context Protocol) and Why It Matters for Business",
    metaTitle: "What Is MCP (Model Context Protocol)? Business Guide 2026",
    metaDescription:
      "MCP (Model Context Protocol) lets AI assistants connect to your real business tools — CRM, email, databases, and more. Learn how MCP works and why it's the future of AI integration.",
    excerpt:
      "MCP is the protocol that turns AI from a chatbot into a business operator. Here's what it is, how it works, and why your company should care.",
    content: `
## The Problem MCP Solves

You've probably used ChatGPT or Claude. They're impressive — but they can't access your CRM, read your emails, update your project board, or pull data from your database. They're isolated from the tools you actually use to run your business.

**Model Context Protocol (MCP)** changes that. It's an open standard developed by Anthropic that lets AI assistants connect to external tools and data sources through a unified interface.

## How MCP Works — Simply Explained

Think of MCP like a USB standard for AI:

- **Before USB:** Every device needed its own proprietary cable and driver
- **With USB:** One standard port connects everything

MCP works the same way for AI. Instead of building custom integrations for every tool, you build one MCP server, and any AI assistant that supports the protocol can use it.

### The Architecture

1. **MCP Server** — A small service that exposes your tool's capabilities (read emails, create tasks, query database)
2. **MCP Client** — The AI assistant (Claude, etc.) that connects to the server
3. **Protocol** — The standardized communication format between them

## Real Business Use Cases

### CRM Integration
Your AI assistant can read client histories, update deal stages, log activities, and send follow-up emails — all through MCP connections to your CRM.

### Project Management
Create tasks, update statuses, assign team members, and generate reports across Asana, Jira, or any PM tool with an MCP server.

### Email & Communication
Read incoming emails, draft responses, schedule meetings, and update Slack channels — all orchestrated by AI through MCP.

### Data & Analytics
Query your databases, generate reports, and surface insights — without anyone writing SQL or building dashboards manually. Example: our [Google Ads MCP server](/blog/google-ads-mcp-server-claude) lets Claude compare ad spend, GA4 and bookings in one chat.

## Why This Matters for Mid-Size Companies

MCP is the infrastructure layer that makes AI actually useful for daily operations. Without it, AI is just a smart chatbot. With it, AI becomes an operational team member that can interact with every tool in your stack.

At Digidog, we build custom MCP servers that connect AI to your specific business tools. We've built integrations for WordPress, CRM systems, project management tools, email, Slack, and custom databases.

## Getting Started with MCP

The barrier to entry is lower than you think:

1. **Identify your most-used tools** — Which 3-5 tools does your team interact with daily?
2. **Map the operations** — What actions do humans perform in these tools that could be automated?
3. **Build MCP servers** — Each tool gets a lightweight server exposing its capabilities
4. **Connect to AI** — Wire up Claude or another AI assistant as the orchestrator

Want to explore MCP for your business? See how we approach it in our [AI Integration service](/services/ai-integration), or [talk to our team](https://calendly.com/erik-budanov/beratungsgespraech) — we've been building MCP integrations since the protocol launched.
    `,
    image: "/images/blog/covers/what-is-mcp.webp",
    tag: "AI Integration",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-03-05",
    readTime: "7 min read",
    keywords: ["mcp server development", "model context protocol", "ai integration", "claude mcp"],
  },

  /* ─── WEB DEV CLUSTER ─── */

  {
    slug: "custom-software-vs-off-the-shelf",
    title: "Custom Software vs. Off-the-Shelf: When to Build and When to Buy",
    metaTitle: "Custom Software vs Off-the-Shelf — Decision Guide 2026",
    metaDescription:
      "Should you build custom software or buy SaaS? A practical decision framework for mid-size companies, with cost comparisons, timelines, and real examples.",
    excerpt:
      "The build-vs-buy decision can make or break your tech budget. Here's a practical framework for mid-size companies.",
    content: `
## The Eternal Question

Every growing company hits this crossroads: your team has outgrown the tools you're using, but custom software sounds expensive and risky. Meanwhile, there are hundreds of SaaS products promising to solve your exact problem.

How do you decide?

## When to Buy Off-the-Shelf

**Buy when the problem is generic.** If thousands of other companies have the same need — email marketing, basic CRM, project management, accounting — a SaaS solution is almost always better. The development cost has been amortized across thousands of customers, and you get ongoing updates and support.

**Good candidates for SaaS:**
- Email marketing (Mailchimp, Brevo)
- Basic CRM (HubSpot, Pipedrive)
- Accounting (Xero, DATEV)
- Project management (Asana, Linear)
- Communication (Slack, Teams)

## When to Build Custom

**Build when your competitive advantage depends on it.** If the software IS the product, or if your workflows are genuinely unique, custom development gives you control, flexibility, and differentiation.

**Good candidates for custom software:**
- Your core product or platform
- Industry-specific workflows no SaaS covers
- Integration layers connecting multiple systems
- Internal tools handling proprietary processes
- Data pipelines with custom business logic

## The Decision Framework

Ask these 5 questions:

1. **Does a SaaS solution cover 80%+ of our needs?** If yes, buy it and customize the rest.
2. **Is this workflow a competitive differentiator?** If yes, build custom.
3. **Will we need to modify this frequently?** Custom is more flexible for rapid iteration.
4. **What's our 3-year total cost?** SaaS subscriptions add up. Custom has higher upfront cost but lower ongoing cost.
5. **Do we have (or can we hire) the team to maintain it?** Custom software needs ongoing maintenance.

## Cost Comparison: A Real Example

**Scenario:** A logistics company needs a dispatch system.

| Factor | SaaS Solution | Custom Build |
|---|---|---|
| Year 1 cost | €18,000 (subscription) | €45,000 (development) |
| Year 2 cost | €18,000 | €6,000 (maintenance) |
| Year 3 cost | €18,000 | €6,000 |
| 3-Year total | €54,000 | €57,000 |
| 5-Year total | €90,000 | €69,000 |
| Customization | Limited | Unlimited |
| Data ownership | Vendor | You |

The breakeven point is typically 2.5-3 years. After that, custom is cheaper AND more flexible.

## The Hybrid Approach

The smartest strategy is often hybrid: use SaaS for generic functions and build custom for your unique workflows. Then connect everything with API integrations.

At Digidog, we specialize in exactly this approach. We help you identify what to build, what to buy, and how to connect it all.

See how we [connect AI agents to your existing tools](/services/ai-integration), or [let's map your tech stack together](https://calendly.com/erik-budanov/beratungsgespraech).
    `,
    image: "/images/blog/covers/build-vs-buy.webp",
    tag: "Software",
    category: "software",
    author: "Erik Budanov",
    date: "2026-02-10",
    readTime: "7 min read",
    keywords: ["custom software development agency", "custom software vs saas", "build vs buy software", "software development"],
  },

  /* ─── MCP TUTORIALS (SEO GROWTH — Low KD targets) ─── */
  {
    slug: "playwright-mcp-server-complete-guide",
    title: "Playwright MCP Server: Setup with Claude Desktop, Cursor & VS Code (2026)",
    metaTitle: "Playwright MCP Server: Setup for Claude Desktop, Cursor & VS Code",
    metaDescription:
      "Set up Playwright MCP Server in 5 minutes — works with Claude Desktop, Cursor, and VS Code. Step-by-step config, browser automation examples, troubleshooting common errors.",
    excerpt:
      "Set up Playwright MCP Server with Claude Desktop, Cursor, or VS Code in under 5 minutes. Complete config walkthrough, browser automation examples, and fixes for the errors everyone hits.",
    content: `
**Quick answer**: Playwright MCP Server is an open-source bridge built by Microsoft that lets AI assistants like Claude, ChatGPT, and Cursor control real web browsers through structured commands. Installation takes about 5 minutes with \`npx @playwright/mcp@latest\` and a JSON config entry in your AI client. Microsoft [released it on March 22, 2025](https://www.pulsemcp.com/servers/microsoft-playwright) under Apache 2.0 license. It has 33,000+ GitHub stars and ranks as the #1 most-used MCP server on the global leaderboard.

## What Is Playwright MCP Server?

Playwright MCP Server is a bridge between AI assistants and real web browsers. Built by Microsoft on top of their Playwright testing framework, it exposes browser automation capabilities through the Model Context Protocol (MCP) — the open standard that lets AI tools interact with external services.

In plain terms: instead of taking screenshots and guessing what's on screen, your AI assistant sends structured commands to the Playwright MCP Server, which executes them in a real browser and returns structured results. It's faster, more reliable, and works without vision models.

The server enables actions like navigating to pages, clicking elements, filling forms, extracting text, running JavaScript, and taking screenshots — all orchestrated by an AI through natural language prompts.

## The Numbers Behind Playwright MCP

Playwright itself launched on [January 31, 2020](https://en.wikipedia.org/wiki/Playwright_%28software%29) as Microsoft's answer to Puppeteer. By 2025 the underlying framework had accumulated [75,000+ GitHub stars, 20+ million all-time NPM downloads, and 11,000+ Stack Overflow questions](https://en.wikipedia.org/wiki/Playwright_%28software%29) — making it the fastest-growing modern web testing framework.

The MCP server wrapper came later, on [March 22, 2025](https://www.pulsemcp.com/servers/microsoft-playwright). Adoption was unusually fast: within twelve months the official \`microsoft/playwright-mcp\` repository [crossed 33,000 GitHub stars and ranked #1 on PulseMCP's MCP server leaderboard](https://www.pulsemcp.com/servers/microsoft-playwright) — ahead of every other MCP server in the public registry.

Microsoft's own framing of why this design wins, [from the official README](https://github.com/microsoft/playwright-mcp):

> "This server enables LLMs to interact with web pages through structured accessibility snapshots, bypassing the need for screenshots or visually-tuned models. Fast and lightweight. Uses Playwright's accessibility tree, not pixel-based input. LLM-friendly. No vision models needed, operates purely on structured data. Deterministic tool application."

In other words: the AI doesn't squint at pixels. It reads the same accessibility tree screen readers use — the page's actual structure. That's why it's faster, cheaper in tokens, and less prone to hallucinated clicks than vision-based browser agents.

## Why Playwright MCP Matters

Traditional browser automation requires writing detailed scripts with selectors, waits, and error handling. With Playwright MCP, you describe what you want in plain language, and the AI translates that into precise Playwright commands.

This changes the game for:

- **QA and testing teams** who can describe test scenarios instead of coding them
- **Business automation** where AI agents need to interact with web applications that lack APIs
- **Development workflows** where AI assistants verify their code changes in a real browser
- **Data extraction** from websites that require authentication or interaction

## Prerequisites

Before setting up Playwright MCP Server, make sure you have:

- **Node.js 18 or newer** — Check with \`node --version\`
- **A compatible MCP client** — Claude Desktop, VS Code with GitHub Copilot, Cursor, or Windsurf
- **A terminal** — For running installation commands

## Installation Methods

### Method 1: Quick Install with npx (Recommended)

The fastest way to get started — no global installation needed:

\`\`\`bash
npx @playwright/mcp@latest
\`\`\`

This downloads and runs the latest Playwright MCP Server. It works with any MCP-compatible client.

### Method 2: Global Installation via npm

If you want the server permanently available:

\`\`\`bash
npm install -g @playwright/mcp
\`\`\`

### Method 3: Via Smithery (for Claude Desktop)

Smithery provides one-click installation for Claude Desktop:

\`\`\`bash
npx @smithery/cli install @playwright/mcp --client claude
\`\`\`

## Connecting to Your AI Client

### Claude Desktop

Edit your Claude Desktop configuration file (\`claude_desktop_config.json\`):

\`\`\`json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"]
    }
  }
}
\`\`\`

On macOS, this file is at: \`~/Library/Application Support/Claude/claude_desktop_config.json\`

Restart Claude Desktop, and you can now say: "Use Playwright to open example.com and tell me what's on the page."

### VS Code with GitHub Copilot

Run this command in your terminal:

\`\`\`bash
code --add-mcp '{"name":"playwright","command":"npx","args":["@playwright/mcp@latest"]}'
\`\`\`

Or go to VS Code Settings → Extensions → MCP Servers and add it through the UI.

### Cursor

Go to Cursor Settings → MCP → Add new MCP Server. Set the type to "command" and enter:

\`\`\`
npx @playwright/mcp@latest
\`\`\`

### Claude Code (CLI)

For Claude Code users working in the terminal:

\`\`\`bash
claude mcp add playwright npx @playwright/mcp@latest
\`\`\`

This persists per-directory in your \`.claude.json\` configuration.

## Configuration Options

Playwright MCP Server supports extensive configuration through command-line arguments and environment variables:

### Browser Selection

By default, Playwright MCP launches Chromium. You can switch browsers:

\`\`\`json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest", "--browser", "firefox"]
    }
  }
}
\`\`\`

Options: \`chrome\`, \`firefox\`, \`webkit\`, \`msedge\`

### Headless vs. Headed Mode

By default, the browser runs headed (visible). For CI/CD or server environments, use headless:

\`\`\`json
{
  "args": ["-y", "@playwright/mcp@latest", "--headless"]
}
\`\`\`

### Vision Mode

Enable screenshot capabilities alongside accessibility tree data:

\`\`\`json
{
  "args": ["-y", "@playwright/mcp@latest", "--caps", "vision"]
}
\`\`\`

### Custom Port and Host

For remote or multi-client setups:

\`\`\`json
{
  "args": ["-y", "@playwright/mcp@latest", "--port", "3100", "--host", "0.0.0.0"]
}
\`\`\`

## How Playwright MCP Works Under the Hood

Unlike screenshot-based AI automation, Playwright MCP uses the browser's **accessibility tree** — a structured representation of all interactive elements on the page. This is the same technology screen readers use.

When you ask the AI to "click the login button," here's what happens:

1. The AI sends a tool call to the Playwright MCP Server
2. The server queries the page's accessibility tree for a button labeled "login"
3. It executes a precise Playwright click action on that element
4. The server returns the updated page state to the AI

This approach is deterministic and fast — no image processing, no guessing, no pixel coordinates.

## Available Tools

Playwright MCP exposes these core tools to AI clients:

- **browser_navigate** — Go to a URL
- **browser_click** — Click an element by its accessibility reference
- **browser_type** — Type text into an input field
- **browser_snapshot** — Get the current page's accessibility tree
- **browser_screenshot** — Capture a screenshot (when vision capability is enabled)
- **browser_evaluate** — Execute JavaScript in the page context
- **browser_wait** — Wait for a specific condition
- **browser_select_option** — Select from dropdown menus
- **browser_drag** — Drag and drop elements
- **browser_tab_list** — List open tabs
- **browser_tab_new** — Open a new tab
- **browser_tab_close** — Close a tab

## Practical Use Cases

### 1. Automated Testing

Describe test scenarios in natural language:

"Navigate to our login page, enter the test credentials, click submit, and verify the dashboard loads with the user's name displayed."

The AI translates this into a series of Playwright MCP tool calls and reports whether the test passed.

### 2. Web Scraping with Authentication

For sites that require login or interaction:

"Log into our supplier portal, navigate to the orders section, and extract all pending orders from the last 7 days."

### 3. Form Filling and Data Entry

"Open our CRM, create a new contact with these details: [name, email, company], then assign them to the sales pipeline."

### 4. Visual Regression Testing

With vision mode enabled, the AI can compare screenshots before and after code changes to identify unexpected visual differences.

## Troubleshooting Common Issues

### Server Won't Start

Check that Node.js 18+ is installed. If you see port conflicts, specify a different port with \`--port 3100\`.

### Browser Doesn't Launch

Playwright needs browser binaries. Install them with:

\`\`\`bash
npx playwright install chromium
\`\`\`

### Elements Not Found

The accessibility tree might not include all elements. Try enabling vision mode for a fallback, or check if the page uses iframes or shadow DOM that need special handling.

### Slow Performance

Large pages generate large accessibility trees. Use \`--caps vision\` for complex pages where the tree is too dense, or navigate to specific sections before querying.

## Playwright MCP vs. Playwright CLI

Microsoft now offers two approaches:

**Playwright MCP** is protocol-based — the AI sends structured commands and gets structured responses. Best for integration with AI assistants in IDE and chat contexts.

**Playwright CLI + SKILLS** is command-line based — the AI runs shell commands directly. More token-efficient for coding agents that work with large codebases.

For most users, Playwright MCP is the easier starting point. Switch to CLI + SKILLS if you're building high-throughput coding agents that need to minimize context window usage.

## What Digidog Builds with MCP

At Digidog, we use MCP extensively — not just Playwright MCP, but custom MCP servers connecting AI to CRM systems, project management tools, databases, email, and more.

Playwright MCP is one piece of the puzzle. The real power comes from combining multiple MCP servers so your AI assistant can browse the web, update your CRM, send emails, and manage tasks — all from a single conversation.

**Related guides:** [Claude Skills vs MCP Servers — when to use which](/blog/claude-skills-vs-mcp-servers) · [Slack MCP Server setup](/blog/slack-mcp-server-setup-guide) · [Supabase MCP Server setup](/blog/supabase-mcp-server-setup-guide) · [Playwright MCP Server setup](/blog/playwright-mcp-server-complete-guide) · [GitHub MCP Server setup](/blog/github-mcp-server-setup-guide)

If you're exploring MCP for your business, we build custom integrations from strategy to production — see our [AI Integration service](/services/ai-integration) for the broader picture, or [book a free consultation](https://calendly.com/erik-budanov/beratungsgespraech) to discuss your specific use case.

## Frequently Asked Questions

### Is Playwright MCP free?

Yes. Playwright MCP is released by Microsoft under the Apache 2.0 license and is free to use. You'll need access to an AI model (Claude, ChatGPT, etc.) to drive it, which may have its own subscription costs.

### Does Playwright MCP work with Claude Desktop?

Yes. Playwright MCP works with any MCP-compatible client, including Claude Desktop, Claude Code, Cursor, VS Code (via GitHub Copilot), Windsurf, and Kiro. Configuration is identical across clients — only the config file location differs.

### How is Playwright MCP different from regular Playwright?

Regular Playwright requires you to write code (TypeScript or Python) with explicit selectors and waits. Playwright MCP exposes the same browser automation capabilities to an AI assistant through the Model Context Protocol, so you describe what you want in natural language and the AI translates that into Playwright commands.

### Can Playwright MCP run headless on a server?

Yes. Pass --headless in the config to run without a UI. For containerized environments or remote servers, you can also start it with HTTP transport using --port 8931 and connect from anywhere.

### Why doesn't Playwright MCP need a vision model?

Playwright MCP uses the browser's accessibility tree — the same structured representation screen readers use — instead of pixels. This is faster, more deterministic, and avoids the cost of vision model calls.
    `,
    image: "/images/blog/covers/playwright-mcp.webp",
    tag: "AI Integration",
    category: "ai",
    author: "Erik Budanov",
    updated: "2026-12-08",
    date: "2026-03-17",
    readTime: "12 min read",
    keywords: ["playwright mcp server", "playwright mcp", "mcp server setup", "playwright browser automation", "playwright mcp guide"],
    faqs: [
      { question: "Is Playwright MCP free?", answer: "Yes. Playwright MCP is released by Microsoft under the Apache 2.0 license and is free to use. You'll need access to an AI model (Claude, ChatGPT, etc.) to drive it, which may have its own subscription costs." },
      { question: "Does Playwright MCP work with Claude Desktop?", answer: "Yes. Playwright MCP works with any MCP-compatible client, including Claude Desktop, Claude Code, Cursor, VS Code (via GitHub Copilot), Windsurf, and Kiro. Configuration is identical across clients — only the config file location differs." },
      { question: "How is Playwright MCP different from regular Playwright?", answer: "Regular Playwright requires you to write code with explicit selectors and waits. Playwright MCP exposes the same browser automation capabilities to an AI assistant through the Model Context Protocol, so you describe what you want in natural language and the AI translates that into Playwright commands." },
      { question: "Can Playwright MCP run headless on a server?", answer: "Yes. Pass --headless in the config to run without a UI. For containerized environments or remote servers, you can also start it with HTTP transport using --port 8931 and connect from anywhere." },
      { question: "Why doesn't Playwright MCP need a vision model?", answer: "Playwright MCP uses the browser's accessibility tree — the same structured representation screen readers use — instead of pixels. This is faster, more deterministic, and avoids the cost of vision model calls." },
    ],
  },

  {
    slug: "slack-mcp-server-setup-guide",
    /* Published: 2026-03-16 | Status: PUBLISHED | GSC: Submit for indexing */
    title: "How to Set Up a Slack MCP Server: Connect AI to Your Workspace",
    metaTitle: "Slack MCP Server: How to Install & Use It with Claude (2026)",
    metaDescription:
      "Yes, Slack has an official MCP server. Connect it to Claude with OAuth, see its tools (incl. slack_search_public_and_private) and fix common errors.",
    excerpt:
      "Choose the right Slack MCP setup: the official OAuth connector or a separate community implementation. Understand access, drafts and permissions before connecting.",
    content: `
**Quick answer:** Yes, Slack has an official MCP server. Slack hosts it at \`https://mcp.slack.com/mcp\` and you connect with OAuth, so there is nothing to install on your machine. Slack lists Claude.ai, Claude Code, Cursor and Perplexity as supported clients. In Claude you add the Slack connector, sign in to your workspace and approve access. If your workspace restricts apps, an admin has to approve it first.

## What Is a Slack MCP Server?

A Slack MCP server connects an AI client to Slack through the Model Context Protocol. The important distinction is between **Slack’s official hosted server**, connected through OAuth, and **community or self-hosted implementations**, which may use bot tokens and expose different tools.

Use the [official Slack MCP documentation](https://docs.slack.dev/ai/slack-mcp-server/) to check supported clients, tools and access requirements. Do not apply a community server’s npm commands or bot-token configuration to the official connector.

## Why Connect Slack to AI via MCP?

Useful starting points are searching conversations, summarising a thread and preparing a reply. For example: “Find the discussion about the quarterly review and summarise the decisions with links to the source messages.”

Results depend on the connected user’s access and the tools available in that client. A connector does not grant unrestricted access to every public channel, private channel or direct message.

## Setup Method 1: The Official Hosted Slack Connector

For Claude, follow [Slack’s official connection guide](https://docs.slack.dev/ai/slack-mcp-server/connect-to-claude/). Client availability, account requirements and workspace policies can change; use that guide for the current setup flow.

1. Check that your client and workspace meet the documented requirements. If your organisation controls app installation or connectors, arrange the required approval first.
2. Choose the Slack connector through the client’s supported setup flow.
3. Sign in to the intended Slack workspace and review the OAuth permissions before authorising the connection.
4. Start with a read-only request against a conversation you can already access in Slack.
5. Review the returned sources. Test any write capability separately and confirm the destination and message before sending.

This uses a hosted OAuth connection. It does not require installing an npm package or copying a bot token into a local configuration file.

## Setup Method 2: Community or Self-Hosted Implementations

A separate implementation can be useful when you need custom tooling or deployment control. It is not interchangeable with the official Slack connector.

Choose an implementation first, then follow its maintained documentation for installation, runtime version, authentication and transport. Verify the package owner, repository and supported tools before running a command. The npm examples previously shown here were not substantiated, so they have been removed; that is not a claim that a similarly named package cannot exist.

If the implementation requires a Slack app, use [Slack’s app management](https://api.slack.com/apps) and request only the permissions required by that implementation. Bot and user tokens have different capabilities. Do not assume that adding a search scope to a bot token provides the same search access as the official OAuth connector.

Keep tokens out of source control, follow workspace app-approval rules and test access with the intended account. Use the implementation’s documented configuration rather than a generic token or transport example.

## Available Tools and Message Drafts

Slack's documentation groups the server's tools by what they do: search, read, write, canvases, files and lists. The exact tool names depend on the client. These are the names I see in Claude's Slack connector (checked November 2026):

| Tool name in Claude | What it does |
|---|---|
| \`slack_search_public\` | Searches messages and files in public channels only |
| \`slack_search_public_and_private\` | Searches messages and files in every conversation the connected user can access: public and private channels, DMs and group DMs |
| \`slack_search_channels\` | Finds channels by name or description |
| \`slack_search_users\` | Finds people by name, email or user ID |
| \`slack_read_channel\` | Reads a channel's message history |
| \`slack_read_thread\` | Reads a full thread |
| \`slack_read_user_profile\` | Reads a user's profile details |
| \`slack_send_message\` | Sends a message to a channel, DM or thread |
| \`slack_send_message_draft\` | Saves a draft in Slack without sending it |
| \`slack_schedule_message\` | Schedules a message for later |
| \`slack_create_canvas\`, \`slack_update_canvas\`, \`slack_read_canvas\` | Creates, edits and reads canvases |

Slack's reference also lists reactions, channel creation, file uploads and lists. Whether you see them depends on your client and on the permissions you granted. Check the [official tool reference](https://docs.slack.dev/ai/slack-mcp-server/) before you rely on one.

**Private search needs your consent.** \`slack_search_public_and_private\` reads private channels and DMs, so a well-behaved client asks before it uses that tool. \`slack_search_public\` covers public channels only.

**Drafts.** In Claude's connector the draft tool saves the message to "Drafts & Sent" in Slack without sending it. Other clients may only draft the text in the chat. Either way, sending or scheduling is a separate action. Review the text before it goes out.

## Slack Search Syntax That Works Through MCP

The search tools accept Slack's normal search modifiers, so the AI can narrow a search the same way you would in the Slack search bar:

| Example | Finds |
|---|---|
| \`in:#support\` | Messages in one channel |
| \`from:@anna\` | Messages by one person |
| \`after:2026-11-01\` | Messages after a date. \`before:\` and \`on:\` work the same way |
| \`during:october\` | Messages in one month |
| \`has:link\` | Messages with a link. Also \`has:pin\` and \`has:file\` |
| \`refund is:thread\` | Matches inside threads |
| \`"invoice overdue"\` | The exact wording |
| \`launch -draft\` | Results without that word |

Keyword search treats a space as AND. There are no OR or NOT operators, so run two searches when you need either-or.

## Real-World Use Cases

### 1. Daily Standup Summary

Prompt: “Summarise the #engineering discussion from the last 24 hours. Include blockers and links to the relevant messages. Do not post anything.”

### 2. Customer Feedback Aggregation

Prompt: “Find accessible conversations mentioning customer feedback or bug reports from the past week. Group the findings by product area and cite the original messages.”

### 3. Meeting Follow-Ups

Prompt: “Read this product-planning thread and draft a checklist of action items here for my review. Do not send it yet.”

These requests begin with retrieval and review. Automated notifications need an additional trigger or scheduling workflow; simply connecting MCP does not start background automation.

## Security, Permissions and Troubleshooting

**Missing connector or app approval:** Check the official client requirements and your organisation’s connector and app-installation policy. Workspace approval and your own OAuth authorisation are separate checks.

**Missing messages or empty search results:** Confirm that the connected account can access the conversation in Slack. For a community server, also check its token type, required scopes, channel membership and supported search API. Official user-authorised access and bot membership are different models.

**Message sending fails:** Verify that the tool exists in the connected client and that its required permissions and destination access are present. Do not fix a failed write by granting broad permissions without checking the cause.

**Rate limits:** Limits depend on the Slack API method and app context. Follow Slack’s response and retry guidance, including Retry-After where returned. Automatic backoff is implementation-dependent; do not assume every MCP server retries for you.

## Frequently Asked Questions

### Does Slack have an official MCP server?

Yes. Slack hosts an official MCP server at https://mcp.slack.com/mcp. You connect through OAuth with your own Slack account, and the AI can only reach what that account can reach.

### How do I install the Slack MCP server in Claude?

There is nothing to install locally. Add the Slack connector in Claude, sign in to your workspace and approve the requested access. If your workspace restricts apps, an admin has to approve it first.

### What is slack_search_public_and_private?

It is the search tool in Claude's Slack connector that covers every conversation you can access: public channels, private channels, DMs and group DMs. slack_search_public searches public channels only.

### Do I need a bot token for the Slack MCP server?

Not for the official hosted server, which uses OAuth with your user account. Bot tokens belong to community or self-hosted servers, which have their own setup and scopes.

## Is the native connector enough?

Start with the task. If you need to find and summarise Slack conversations, first check whether the native connector in your chosen AI tool meets your access and workflow requirements.

For a process spanning Slack and other systems, map what it must read, decide and change. Define permitted actions and where a person must review or approve the result. Use an existing connector when it covers those requirements; consider a scoped integration for any remaining gaps.

I work directly with you to define and build the workflow, using AI to support research, analysis and planning. My [AI integration services](https://digidog.org/services/ai-integration) explain the approach.

**Related guides:** [Claude Skills vs MCP Servers — when to use which](/blog/claude-skills-vs-mcp-servers) · [Slack MCP Server setup](/blog/slack-mcp-server-setup-guide) · [Supabase MCP Server setup](/blog/supabase-mcp-server-setup-guide) · [Playwright MCP Server setup](/blog/playwright-mcp-server-complete-guide) · [GitHub MCP Server setup](/blog/github-mcp-server-setup-guide)

[AI Integration service](/services/ai-integration)
    `,
    image: "/images/blog/covers/slack-mcp.webp",
    tag: "AI Integration",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-03-17",
    updated: "2026-11-12",
    readTime: "6 min read",
    keywords: ["slack mcp server", "slack mcp", "slack ai integration", "slack automation", "mcp server slack"],
    faqs: [
      { question: "Does Slack have an official MCP server?", answer: "Yes. Slack hosts an official MCP server at https://mcp.slack.com/mcp. You connect through OAuth with your own Slack account, and the AI can only reach what that account can reach." },
      { question: "How do I install the Slack MCP server in Claude?", answer: "There is nothing to install locally. Add the Slack connector in Claude, sign in to your workspace and approve the requested access. If your workspace restricts apps, an admin has to approve it first." },
      { question: "What is slack_search_public_and_private?", answer: "It is the search tool in Claude's Slack connector that covers every conversation you can access: public channels, private channels, DMs and group DMs. slack_search_public searches public channels only." },
      { question: "Do I need a bot token for the Slack MCP server?", answer: "Not for the official hosted server, which uses OAuth with your user account. Bot tokens belong to community or self-hosted servers, which have their own setup and scopes." },
    ],
  },

  /* ─── WEB DESIGN CLUSTER ─── */
  {
    slug: "website-redesign-complete-guide",
    title: "Website Redesign: The Complete 2026 Guide (Strategy, Cost & Timeline)",
    metaTitle: "Website Redesign Guide 2026 — Strategy, Cost & Timeline",
    metaDescription:
      "Planning a website redesign? This guide covers strategy, cost breakdown, timeline, SEO migration, and the 7 signs your site needs a rebuild. Real examples from 50+ redesign projects.",
    excerpt:
      "Most website redesigns fail because they start with design instead of strategy. Here's the complete playbook — from audit to launch — based on 50+ projects we've delivered.",
    content: `
## 7 Signs Your Website Needs a Redesign

Not every website needs a full rebuild. Some need a performance tune-up, others need a content refresh. But there are clear signals that a redesign is the only path forward.

### 1. Your Bounce Rate Exceeds 70%

If more than 70% of visitors leave without interacting, your site isn't meeting their expectations. This usually means the design looks outdated, the page loads too slowly, or the content doesn't match what they searched for.

**What to check:** Open Google Analytics → Behavior → Site Content → Landing Pages. Sort by bounce rate. If your top 5 landing pages all exceed 70%, that's a structural problem a redesign solves.

### 2. Mobile Traffic Is High But Mobile Conversions Are Low

Check your device breakdown. If 60%+ of traffic comes from mobile but your conversion rate on mobile is less than half your desktop rate, your site isn't properly optimized for mobile users. This is one of the most common issues we see in mid-size company websites built before 2022.

### 3. Your Site Takes More Than 3 Seconds to Load

Google's Core Web Vitals now directly impact rankings. Run your site through PageSpeed Insights. If your Largest Contentful Paint (LCP) exceeds 2.5 seconds or your Cumulative Layout Shift (CLS) is above 0.1, you're losing both visitors and search rankings.

**Real example:** A logistics company client came to us with a 6.8-second load time on mobile. Their WordPress theme loaded 47 render-blocking scripts. After redesigning with a modern stack (Next.js + Vercel), their load time dropped to 1.2 seconds and organic traffic increased 340% over 6 months.

### 4. You Can't Update Content Without Calling a Developer

If adding a blog post, changing a phone number, or updating pricing requires a developer, your CMS setup is fundamentally broken. A modern website should give your team the ability to make content changes in minutes.

### 5. Your Competitors' Websites Look 5 Years Newer

Open your website and your top 3 competitors' websites side by side. If the gap is obvious — if their sites look clean, modern, and professional while yours looks dated — your prospects are making the same comparison.

### 6. Your Site Doesn't Rank for Non-Brand Keywords

Check Google Search Console. If 95%+ of your search impressions come from your company name, your website isn't doing its job as a marketing channel. A proper redesign includes SEO architecture that targets the keywords your ideal customers actually search for.

### 7. Your Conversion Rate Is Below Industry Average

E-commerce: below 2%. SaaS: below 3%. B2B services: below 1.5%. If you're under these benchmarks, your website is leaking money.

## The Website Redesign Process: 6 Phases

Most agencies skip straight to mockups. That's why most redesigns disappoint. Here's the process we follow at Digidog, refined over 50+ projects.

### Phase 1: Strategic Audit (Week 1-2)

Before touching any design, we audit everything:

**Performance audit** — PageSpeed scores, Core Web Vitals, server response times, and rendering bottlenecks on both desktop and mobile.

**SEO audit** — Current rankings, keyword gaps, technical SEO issues (broken links, missing meta tags, crawl errors), and content opportunities.

**Conversion audit** — Heatmaps, session recordings, funnel analysis. Where are visitors dropping off? Where are they clicking but not converting?

**Content audit** — Which pages drive traffic? Which are dead weight? Which need to be merged, redirected, or removed?

**Competitive analysis** — What are your top 5 competitors doing better? What gaps can you exploit?

The output is a 15-20 page audit document with prioritized recommendations. This document drives every design and development decision that follows.

### Phase 2: Information Architecture (Week 2-3)

Based on the audit, we restructure the sitemap:

**Navigation hierarchy** — Most business websites have too many nav items. We follow the 7±2 rule: no more than 7 primary navigation items. Every additional item dilutes user attention.

**Content mapping** — Every page gets assigned a primary keyword, a user intent (informational, navigational, or transactional), and a conversion goal.

**URL structure** — Clean, keyword-rich URLs following a logical hierarchy. For example: /services/web-design/ rather than /service-page-23/.

**Internal linking strategy** — Which pages link to which? How does a visitor flow from a blog post to a service page to a contact form?

### Phase 3: UX/UI Design (Week 3-5)

Now we design — but design informed by data, not personal preference.

**Wireframes first** — Low-fidelity wireframes for every unique page template. We validate the layout, content hierarchy, and conversion flow before any visual design begins.

**Design system** — A consistent set of typography, colors, spacing, buttons, cards, and components. This ensures every page feels cohesive and reduces development time by 30-40%.

**Mobile-first design** — We design for mobile screens first, then scale up to desktop. Not the other way around. This ensures the mobile experience isn't an afterthought.

**Prototype review** — Interactive prototypes in Figma that simulate the real user experience. You click through the entire site before a single line of code is written.

### Phase 4: Development (Week 5-8)

This is where the design becomes a real, working website.

**Technology choice matters.** For most mid-size company websites, we recommend Next.js deployed on Vercel. Why? Server-side rendering for SEO, image optimization built-in, edge caching for speed, and a developer experience that means faster iteration.

For e-commerce, WooCommerce or Shopify depending on catalog size. For content-heavy sites, WordPress with a custom theme (not a generic template).

**SEO migration plan** — Every old URL gets mapped to its new equivalent. 301 redirects are configured before launch. We've seen companies lose 60% of their organic traffic because they launched a redesign without a migration plan.

**Content population** — All content is loaded into the CMS, optimized for target keywords, and reviewed for consistency.

**Quality assurance** — Cross-browser testing (Chrome, Firefox, Safari, Edge), cross-device testing (iPhone, Android, iPad, desktop), accessibility testing (WCAG 2.1 AA), and performance testing.

### Phase 5: Launch (Week 8-9)

Launch day is planned, not improvised:

**Pre-launch checklist** — SSL certificate, DNS configuration, analytics tracking, Google Search Console verification, sitemap submission, robots.txt review, 404 page, favicon, and Open Graph tags.

**Staging review** — The complete site runs on a staging URL for final approval. Every page, every form, every link.

**DNS cutover** — We handle the technical DNS switch with zero downtime using blue-green deployment.

**Post-launch monitoring** — We monitor uptime, Core Web Vitals, crawl errors, and analytics for the first 48 hours after launch. Any issues get fixed immediately.

### Phase 6: Optimization (Week 9-12)

The launch isn't the end — it's the beginning of optimization.

**Heatmap analysis** — Where are real users clicking? Where are they scrolling? Where do they stop?

**A/B testing** — We test headline variations, CTA button colors and text, form layouts, and page structures to continuously improve conversion rates.

**SEO monitoring** — Track keyword rankings weekly for the first 3 months. Identify quick wins (keywords ranking positions 5-15 that can be pushed to page 1 with content updates).

**Content expansion** — Launch the blog content strategy targeting keywords identified in the audit. Publish 2-4 articles per month to build organic authority.

## Website Redesign Cost Breakdown

Pricing varies enormously based on scope. Here's what we've seen across 50+ projects:

### Small Business Website (5-15 pages)
**Investment:** €3,000 – €8,000
**Timeline:** 4-6 weeks
**Includes:** Custom design, responsive development, basic SEO, CMS setup, contact form, analytics

### Mid-Size Company Website (15-50 pages)
**Investment:** €8,000 – €25,000
**Timeline:** 8-12 weeks
**Includes:** Everything above plus: content strategy, advanced SEO architecture, custom integrations (CRM, email marketing), multi-language support, performance optimization

### Enterprise / E-Commerce (50+ pages or complex functionality)
**Investment:** €25,000 – €75,000+
**Timeline:** 12-20 weeks
**Includes:** Everything above plus: custom application logic, API integrations, advanced security, load testing, migration from legacy systems

### What Drives Cost Up

Several factors increase project cost significantly:

**Custom functionality** — Calculators, configurators, booking systems, member portals, and dashboards require custom development beyond standard CMS features.

**Multi-language** — Each additional language typically adds 20-30% to content and development costs. Proper i18n (internationalization) requires thoughtful URL structures, hreflang tags, and content management workflows.

**Integrations** — Connecting to CRMs (Salesforce, HubSpot), ERP systems, payment processors, or custom APIs adds complexity and cost.

**Data migration** — Moving content from an old CMS or custom system requires mapping, cleaning, and validating data.

## SEO Migration: The Part Most Agencies Get Wrong

The number one risk of a website redesign is losing organic search traffic. We've been called in to fix redesigns where companies lost 40-80% of their organic traffic because the agency didn't handle SEO migration properly.

### The Non-Negotiable SEO Migration Checklist

**URL mapping** — Create a complete spreadsheet mapping every old URL to its new equivalent. No exceptions. Pages being removed need 301 redirects to the most relevant alternative page.

**301 redirects** — Every single old URL must 301-redirect to its new location. Not 302 (temporary). Not a redirect to the homepage (Google treats that as a soft 404). A direct 301 to the equivalent page.

**Canonical tags** — Every page gets a self-referencing canonical tag. No duplicate content across www/non-www, http/https, or trailing-slash variants.

**XML sitemap** — Submit a new sitemap to Google Search Console immediately after launch. Include all new URLs, exclude all redirected URLs.

**Google Search Console monitoring** — Watch the Coverage report daily for the first 2 weeks. Catch and fix crawl errors before they impact rankings.

**Structured data** — Re-implement all schema markup (Organization, LocalBusiness, Service, FAQ, BreadcrumbList) on the new site. Don't lose structured data that was helping your search appearance.

### The 3-Month SEO Timeline After Redesign

**Week 1-2:** Google begins crawling the new site. You'll see temporary ranking fluctuations. This is normal and expected.

**Month 1:** Rankings should stabilize. If you see significant drops, check for redirect issues, missing pages, or indexing problems.

**Month 2:** With proper migration, traffic should return to pre-redesign levels and start growing as the new SEO architecture kicks in.

**Month 3:** Organic traffic should be growing beyond pre-redesign levels. If it's still declining, there's a migration issue that needs debugging.

## Common Website Redesign Mistakes

### Starting with Design Instead of Strategy

The most expensive mistake. A beautiful website that doesn't convert is just an expensive brochure. Strategy first, design second.

### Ignoring Page Speed

A redesigned site that's slower than the old one is a step backward. Set performance budgets before development begins: LCP under 2.5s, CLS under 0.1, FID under 100ms.

### Launching Without a Redirect Plan

We've seen this kill businesses. One client lost €50,000/month in organic leads because their agency forgot to set up 301 redirects. It took 8 months to recover.

### Trying to Do Everything at Once

The best redesigns are phased. Launch the core site first, then add features in sprints. Don't delay launch by 3 months because the blog commenting system isn't perfect.

### Not Involving Your Sales Team

Your sales team talks to customers every day. They know the questions prospects ask, the objections they raise, and the competitors they mention. This intelligence should drive your content strategy.

## Next Steps

If you're considering a website redesign, we offer a free 30-minute strategy call to assess your current site and discuss the best approach for your business. We'll review your performance data, identify quick wins, and outline what a redesign project would look like for your specific situation.

See how we [connect Claude and AI agents to your website, CRM and email](/services/ai-integration), or [book a free call →](https://calendly.com/erik-budanov/beratungsgespraech)

No pitch, no pressure — just an honest assessment of where you are and what would make the biggest impact.
`,
    image: "/images/blog/covers/website.webp",
    tag: "Web Design",
    category: "web",
    author: "Erik Budanov",
    date: "2026-03-28",
    readTime: "14 min read",
    keywords: ["website redesign", "website redesign guide", "website redesign cost", "website redesign process", "website redesign checklist"],
  },
  {
    slug: "supabase-mcp-server-setup-guide",
    title: "Supabase MCP Server: Complete Setup Guide for AI-Powered Database Workflows",
    metaTitle: "Supabase MCP Server Setup Guide — Connect AI to Your Database",
    metaDescription:
      "Learn how to set up a Supabase MCP server to let AI agents query, insert, and manage your Postgres database. Step-by-step tutorial with real code examples.",
    excerpt:
      "Supabase + MCP turns your Postgres database into an AI-accessible data layer. Here's how to set it up, secure it, and use it for real automation workflows.",
    content: `
## Why Connect Supabase to an MCP Server?

Supabase gives you a full Postgres database with a REST API, authentication, real-time subscriptions, and storage — all out of the box. But until MCP, connecting an AI agent to your Supabase database required custom API wrappers, authentication middleware, and a lot of glue code.

With an MCP server, your AI agent (Claude, Cursor, Windsurf, or any MCP-compatible client) can directly query tables, insert records, update data, and run SQL — all through a standardized protocol. No custom API. No webhook chains. No middleware.

**What this enables:**

**Natural language database queries** — Ask "show me all users who signed up this week" and the AI translates that to the right SQL query, executes it against your Supabase database, and returns formatted results.

**Automated data entry** — An AI agent processing emails can extract structured data and insert it directly into your Supabase tables. Invoice arrives → data gets parsed → row gets created in your invoices table.

**AI-powered reporting** — "Generate a summary of Q1 revenue by product category" → the agent queries your sales table, aggregates the data, and produces a formatted report.

**Real-time data validation** — An AI agent can check new form submissions against existing records, flag duplicates, and enforce business rules before data enters your system.

## Prerequisites

Before starting, make sure you have:

- A Supabase project (free tier works fine for development)
- Node.js 18+ installed
- An MCP-compatible client (Claude Desktop, Cursor, VS Code with Copilot, or similar)
- Basic familiarity with SQL and environment variables

## Option 1: Using the Official Supabase MCP Server

Supabase provides an official MCP server package that handles the connection and exposes your database through the MCP protocol.

### Step 1: Get Your Supabase Credentials

Log into your Supabase dashboard. Navigate to Project Settings → API. You need two values:

**Project URL** — looks like \`https://abcdefgh.supabase.co\`

**Service Role Key** — the \`service_role\` key (not the \`anon\` key). This gives full database access, so treat it like a database password.

**Important:** Never use the service role key in client-side code. It bypasses all Row Level Security policies. In an MCP context, the AI agent runs server-side, so this is acceptable — but still, restrict access to only the tables the agent needs.

### Step 2: Install and Configure

For Claude Desktop, add this to your \`claude_desktop_config.json\`:

\`\`\`json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase@latest", "--supabase-url", "https://YOUR_PROJECT.supabase.co", "--supabase-key", "YOUR_SERVICE_ROLE_KEY"]
    }
  }
}
\`\`\`

For Cursor or VS Code, the configuration goes in your MCP settings file (usually \`.cursor/mcp.json\` or equivalent):

\`\`\`json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase@latest", "--supabase-url", "https://YOUR_PROJECT.supabase.co", "--supabase-key", "YOUR_SERVICE_ROLE_KEY"]
    }
  }
}
\`\`\`

### Step 3: Verify the Connection

Restart your MCP client. You should see "supabase" listed as an available MCP server. Try a simple query:

"List all tables in my Supabase database"

The agent should return your table names, confirming the connection works.

## Option 2: Building a Custom MCP Server for Supabase

The official server exposes your entire database. Sometimes you want more control — limiting which tables are accessible, adding business logic, or combining Supabase with other data sources.

### When to Build Custom

**You want read-only access** — The official server allows writes. A custom server can restrict to SELECT queries only.

**You need business logic** — Before returning data, you want to transform it, filter sensitive fields, or combine data from multiple tables into a single response.

**You want to combine data sources** — Your custom server can query Supabase AND a third-party API, merging the results before responding to the AI agent.

**You need audit logging** — Track every query the AI agent makes, who triggered it, and what data was accessed.

### Basic Custom Server Structure

\`\`\`typescript
import { createClient } from "@supabase/supabase-js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const server = new McpServer({
  name: "supabase-custom",
  version: "1.0.0",
});

// Tool: Query any table with filters
server.tool(
  "query_table",
  "Query a Supabase table with optional filters",
  {
    table: z.string().describe("Table name"),
    select: z.string().optional().describe("Columns to select (default: *)"),
    filters: z.record(z.string()).optional().describe("Key-value filters"),
    limit: z.number().optional().describe("Max rows to return"),
  },
  async ({ table, select, filters, limit }) => {
    let query = supabase
      .from(table)
      .select(select || "*");

    if (filters) {
      for (const [key, value] of Object.entries(filters)) {
        query = query.eq(key, value);
      }
    }
    if (limit) query = query.limit(limit);

    const { data, error } = await query;

    if (error) {
      return { content: [{ type: "text", text: "Error: " + error.message }] };
    }

    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);

// Tool: Insert a record
server.tool(
  "insert_record",
  "Insert a new record into a Supabase table",
  {
    table: z.string().describe("Table name"),
    data: z.record(z.unknown()).describe("Record data as key-value pairs"),
  },
  async ({ table, data }) => {
    const { data: result, error } = await supabase
      .from(table)
      .insert(data)
      .select();

    if (error) {
      return { content: [{ type: "text", text: "Error: " + error.message }] };
    }

    return {
      content: [{ type: "text", text: "Inserted: " + JSON.stringify(result) }],
    };
  }
);

// Start the server
const transport = new StdioServerTransport();
await server.connect(transport);
\`\`\`

### Running the Custom Server

\`\`\`bash
npx tsx src/index.ts
\`\`\`

Configure your MCP client to point to this custom server instead of the official one.

## Security Best Practices

Connecting AI to your database is powerful but requires careful security:

### 1. Use a Dedicated Database Role

Don't use the \`service_role\` key for production. Create a dedicated Postgres role with specific table permissions:

\`\`\`sql
CREATE ROLE mcp_agent WITH LOGIN PASSWORD 'secure_password';
GRANT SELECT ON customers, orders, products TO mcp_agent;
GRANT INSERT ON ai_logs TO mcp_agent;
-- No UPDATE or DELETE permissions
\`\`\`

### 2. Implement Row Level Security

Even with a restricted role, add RLS policies that limit what the AI agent can access:

\`\`\`sql
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "mcp_agent_read" ON customers
  FOR SELECT
  TO mcp_agent
  USING (is_active = true);
\`\`\`

### 3. Log Every Query

Your custom MCP server should log every tool call — timestamp, tool name, parameters, and result count. This creates an audit trail for compliance and debugging.

### 4. Rate Limit

Add a simple rate limiter to prevent runaway AI loops from hammering your database:

\`\`\`typescript
const RATE_LIMIT = 60; // max queries per minute
let queryCount = 0;
setInterval(() => { queryCount = 0; }, 60_000);

// In each tool handler:
if (++queryCount > RATE_LIMIT) {
  return { content: [{ type: "text", text: "Rate limit exceeded" }] };
}
\`\`\`

### 5. Never Expose Credentials in Client Code

MCP servers run server-side. The AI client never sees your database credentials. But make sure your credentials are in environment variables, not hardcoded in config files that get committed to git.

## Real-World Use Cases

### Case 1: AI-Powered Customer Support Dashboard

A customer support team uses Claude to answer "how many tickets are unresolved?" or "show me all critical issues from this week." The Supabase MCP server queries the tickets table, filters by status and priority, and returns structured results that Claude formats into a readable summary.

### Case 2: Automated Lead Qualification

New leads arrive via a web form and get stored in Supabase. An AI agent with MCP access scores each lead by checking: company size (from enrichment data), industry match, budget range, and historical conversion rates for similar profiles. The agent updates the lead_score column and moves qualified leads to the sales pipeline.

### Case 3: Inventory Monitoring

An e-commerce company uses Supabase to track inventory. Their AI agent runs hourly checks: "find all products where stock_count < reorder_threshold." When it finds low-stock items, it creates purchase orders and notifies the procurement team via Slack (using a Slack MCP server in the same chain).

## Troubleshooting Common Issues

### "Permission denied for table"

Your database role doesn't have access to the requested table. Grant the needed permissions:

\`\`\`sql
GRANT SELECT ON table_name TO mcp_agent;
\`\`\`

### "Connection refused"

Check that your Supabase project URL is correct and the project is active. Free-tier projects pause after 7 days of inactivity — wake them from the Supabase dashboard.

### "Rate limit exceeded" from Supabase

Supabase free tier allows 500 requests per minute. If your AI agent is making rapid-fire queries, add batching logic or upgrade to a paid plan.

### AI Agent Returns Wrong Data

Usually a SQL interpretation issue. Add table schemas as MCP resources so the agent knows your column names and types:

\`\`\`typescript
server.resource(
  "schema://customers",
  "Customer table schema",
  async () => ({
    contents: [{
      uri: "schema://customers",
      text: "customers table: id (uuid), name (text), email (text), created_at (timestamp), is_active (bool), plan (text: free|pro|enterprise)"
    }]
  })
);
\`\`\`

## What's Next

Once you have Supabase connected via MCP, the natural next step is chaining it with other MCP servers — Slack for notifications, Gmail for email triggers, or a custom CRM server for pipeline management. The power of MCP is composability: each server handles one data source, and the AI agent orchestrates across all of them.

**Related guides:** [Claude Skills vs MCP Servers — when to use which](/blog/claude-skills-vs-mcp-servers) · [Slack MCP Server setup](/blog/slack-mcp-server-setup-guide) · [Supabase MCP Server setup](/blog/supabase-mcp-server-setup-guide) · [Playwright MCP Server setup](/blog/playwright-mcp-server-complete-guide) · [GitHub MCP Server setup](/blog/github-mcp-server-setup-guide)

If you want help building a custom Supabase MCP server for your specific use case, or connecting it with other tools in your stack, see our [AI Integration service](/services/ai-integration) or [book a free consultation](https://calendly.com/erik-budanov/beratungsgespraech). We specialize in exactly this kind of AI integration for mid-size companies.
`,
    image: "/images/blog/covers/supabase-mcp.webp",
    tag: "AI Integration",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-04-04",
    readTime: "10 min read",
    keywords: ["supabase mcp server", "supabase mcp", "supabase ai integration", "mcp server database", "supabase automation"],
  },
  {
    slug: "claude-skills-vs-mcp-servers",
    title: "Claude Skills vs MCP Servers: When to Use Which (2026 Guide)",
    metaTitle: "Claude Skills vs MCP Servers: When to Use Which (2026)",
    metaDescription:
      "Skills = instructions Claude loads on demand, no server. MCP = live data and APIs. Side-by-side table, real examples and a first skill in 10 minutes.",
    excerpt:
      "Anthropic shipped Claude Skills — folders of instructions Claude reads on demand. They replace half the use cases we used to need MCP servers for. Here's when to use which, and how to build one.",
    content: `
**Quick answer**: Claude Skills are folders of instructions (a SKILL.md file plus optional code or templates) that Claude reads automatically when its description matches your request. Anthropic launched them on October 16, 2025, then released the Agent Skills specification as an open standard in December 2025. Skills require no server, API key, or deployment. They are best for instructions, templates, and workflows. MCP servers are best for live data and external APIs. The two compose well: Skills define the workflow, MCP servers fetch the data.

## What Are Claude Skills?

A Claude Skill is a folder containing a single \`SKILL.md\` file (with optional supporting scripts, templates, and reference docs). Claude reads the skill *automatically* when its description matches what you're trying to do, then follows the instructions inside.

That's it. No server. No API key. No deployment. Just a folder with markdown.

If you've ever wanted to teach Claude "here's exactly how to write our company memos" or "always use these design tokens when building React components" or "follow this 5-step checklist before deploying" — Skills are the answer. They're the cleanest way to give Claude long-lived, reusable knowledge that doesn't bloat your prompts.

## Why Skills Matter — Anthropic's Own Numbers

Skills are not a side feature. According to [internal research Anthropic published in December 2025](https://venturebeat.com/technology/anthropic-launches-enterprise-agent-skills-and-opens-the-standard), the company's own engineers used Claude in **60% of their work** and reported a **50% productivity boost** — a two-to-threefold increase over the prior year. Notably, **27% of that Claude-assisted work was tasks that would not have been done otherwise** — internal tools, documentation, and "papercuts" employees called perpetually deprioritized.

That last number is the interesting one. Skills aren't just speeding up existing work; they're making it economical to do work that previously got skipped.

Industry analysts agree this matters. As Arun Chandrasekaran, an analyst at Gartner, told AI Business: "For many of the business use cases that require human input, now you can actually have an AI model with the skill go ahead and do that action on your behalf." That's the practical difference between a chatbot and a workflow tool — and Skills are how Claude crosses that line.

## How Skills Actually Work

Every skill has the same structure:

\`\`\`
my-skill/
├── SKILL.md           # required: instructions + when to trigger
├── scripts/           # optional: code Claude can run
│   └── helper.py
├── templates/         # optional: reference files
│   └── memo.docx
└── examples/          # optional: example outputs
\`\`\`

The \`SKILL.md\` file has a YAML frontmatter and markdown body:

\`\`\`markdown
---
name: company-memo
description: Use this skill whenever the user asks to write a company memo,
  internal announcement, or formal communication. Triggers on phrases like
  "draft a memo", "write an announcement", "send to the team".
---

# Company Memo Skill

Memos follow this structure:
- One-line subject (under 60 chars)
- TL;DR in the first paragraph
- Three sections max: Context, Decision, Action Items
- Sign with "— [Author], [Title]"

Always use templates/memo.docx as the base format.
\`\`\`

When the description's trigger phrases match the user's request, Claude reads the entire \`SKILL.md\`, follows the instructions, and produces output that matches the skill's standards.

## Skills vs MCP Servers: The Real Difference

Both Skills and MCP servers extend what Claude can do. But they solve different problems:

| | **Skills** | **MCP Servers** |
|---|---|---|
| **What it is** | A folder with markdown + optional code | A running HTTP server exposing tools |
| **Lives where** | On disk, read at runtime | On a server, called via API |
| **Best for** | Instructions, templates, workflows | Live data, external APIs, real-time queries |
| **Setup time** | 5 minutes (write markdown) | 2-3 hours (build + deploy server) |
| **Network required** | No | Yes |
| **Third-party access** | No (private to you) | Yes (depends on the API) |
| **Example use cases** | "How to write our reports", design system rules, code style guide | Read Gmail, query Postgres, post to Slack, fetch from Google Search Console |

The simplest rule:

- **Use a Skill if** the task is "follow these instructions" or "use this template."
- **Use an MCP server if** the task is "go fetch this live data" or "make this change in an external system."

## The Built-In Skills Anthropic Ships

Out of the box, Claude has access to several skills designed for common workflows:

- **\`docx\`** — Create, edit, and read Word documents (.docx). Handles styles, tables, page numbers, letterheads.
- **\`pptx\`** — Build PowerPoint decks with consistent formatting and speaker notes.
- **\`xlsx\`** — Generate Excel files, including formulas, charts, and multi-sheet workbooks.
- **\`pdf\`** — Create, fill, merge, split, watermark, and OCR PDFs.
- **\`frontend-design\`** — Production-grade UI patterns and design tokens for React/HTML output.
- **\`pdf-reading\`** — Extract text, images, and tables from PDFs (including scanned ones).
- **\`file-reading\`** — Decide which tool to use for which file type (PDF, docx, xlsx, archives, ebooks).

These are why Claude can now produce a polished Word doc or PowerPoint deck without you specifying every formatting detail. The Skills do the heavy lifting.

## When to Use Skills (Real Examples)

### 1. Style guides and writing standards

If your team has a specific way of writing — voice, terminology, structure, no-no phrases — that's a Skill. Write it once, Claude follows it forever.

\`\`\`markdown
---
name: digidog-blog-style
description: Use when writing blog posts for DigiDog. Triggers on "write a blog post",
  "draft an article", or any content creation task for digidog.org.
---

DigiDog blog style:
- Direct, opinionated, no buzzwords
- Open with the problem, not the solution
- Code examples must be runnable
- Always include a comparison table or list
- End with a real CTA, never "let me know if you have questions"
\`\`\`

### 2. Recurring workflows

Anything you do every week that has the same steps. Customer onboarding checklist. Deploy procedure. Code review checklist. Weekly status report format.

### 3. Project context

Persistent context that doesn't fit in a prompt. We use skills for ongoing client projects — the full stack details, key contacts, repository structure, ongoing issues. Claude reads it automatically when we mention the project name.

### 4. Templates with logic

Templates that aren't just files but also include "here's how to fill it out" rules. Company memo template + the actual structural rules for memos. A pitch deck template + the narrative arc that must be followed.

## When You Still Need MCP

Skills are powerful but they're static. They can't:

- Query live data (yesterday's revenue, current weather, your inbox)
- Take actions in external systems (send an email, create a Jira ticket, deploy code)
- Access third-party APIs (Stripe, GitHub, Salesforce, Google Search Console)
- Maintain state across conversations (search history, user preferences, cached results)

For any of those, you need an MCP server. The good news: **Skills and MCP servers compose**. You can have a Skill that says "when the user asks for revenue analysis, use the \`stripe_get_payments\` MCP tool, format the output as a Markdown table, and add commentary using our standard structure."

That's actually the most powerful pattern. Skills provide the *workflow*, MCP servers provide the *data*.

## How to Create Your First Skill (10 Minutes)

If you're using Claude Code or Claude Desktop, you can drop skills into your \`~/.claude/skills/\` directory (Claude Code) or configure them in your settings. For Claude API access, you upload skills via the project.

Step 1 — Create the folder:

\`\`\`bash
mkdir -p ~/.claude/skills/my-first-skill
\`\`\`

Step 2 — Write the SKILL.md:

\`\`\`markdown
---
name: my-first-skill
description: Use this skill when the user asks to summarize meeting notes
  or call transcripts. Triggers on "summarize this meeting", "extract action
  items", "what did we decide", or when given a transcript.
---

# Meeting Summary Skill

Always produce a summary with exactly these sections:

## Decisions Made
- Bullet list, one decision per line
- Include who owns the decision

## Action Items
- Format: [Owner] - [Action] - [Due]
- If no due date mentioned, use "No deadline set"

## Open Questions
- Anything left unresolved
- Tag with @[person] if a specific person needs to answer

## Next Meeting
- Date if mentioned, otherwise "TBD"
\`\`\`

Step 3 — Test it. Open Claude, paste a meeting transcript, and ask "summarize this meeting." The skill triggers automatically because the description matches.

That's the whole loop. Five minutes of work, and Claude now has a reusable workflow that produces consistent output every time.

## The Practical Implication for SaaS

This is where it gets interesting from a business perspective.

A lot of SaaS tools today are essentially expensive UIs wrapped around someone else's workflow. Notion templates. Asana project structures. Sales playbooks. Email sequences. Onboarding checklists. People pay $20-$200/month per user for products that mostly enforce a specific way of doing things.

Skills replace that pattern at near-zero cost. A Skill defining your sales playbook costs nothing to "deploy," can be updated by editing one markdown file, and runs inside your AI assistant rather than requiring everyone to log in to yet another tool.

For internal workflows — onboarding, documentation, reporting, standard procedures — Skills will eat a meaningful chunk of the SaaS stack within 12 months. The companies that recognize this early will operate with fewer tools and faster cycles.

## What's Next

If you're thinking about which parts of your stack to migrate to Skills + MCP first, the rough order is:

1. **Internal documentation tools** — Notion templates, Confluence pages → Skills
2. **Standard operating procedures** — How-to guides, checklists → Skills
3. **Light reporting** — Weekly status reports, dashboards → Skills + MCP (for data)
4. **Communication templates** — Outreach emails, follow-ups, proposals → Skills

The integration patterns are still being figured out — Anthropic shipped Skills in October 2025 and turned the Agent Skills spec into an open standard that December — but the direction is clear: more of what we call "SaaS" today will be local instructions + targeted API access, not full-blown apps.

If you want help mapping which parts of your stack are replaceable with Skills + MCP (and which still need real software), see our [AI Integration service](/services/ai-integration) for what we ship end-to-end, or [book a free AI Operations Audit](https://calendly.com/erik-budanov/beratungsgespraech). We'll go through your current tools and show you exactly where the cost can come out.

## Frequently Asked Questions

### What is a Claude Skill?

A Claude Skill is a folder containing a SKILL.md file with instructions Claude reads automatically when the file's description matches the user's request. Skills can include optional scripts, templates, and reference documents. They require no server, API key, or deployment.

### Are Claude Skills the same as MCP servers?

No. Skills are folders of markdown instructions read at runtime. MCP servers are running HTTP services that expose tools the AI can call. Skills are best for workflows and templates. MCP servers are best for live data and external API access. They compose well — Skills define the workflow, MCP servers fetch the data.

### When did Anthropic release Claude Skills?

Anthropic launched Claude Skills on October 16, 2025. In December 2025, the company released the Agent Skills specification as an open standard — similar to how it had previously open-sourced the Model Context Protocol — and partnered with Atlassian, Canva, Figma, Notion, Stripe, and other vendors to ship a prebuilt skills directory.

### Where do I install Claude Skills?

Personal skills live in your local Claude Code or Claude Desktop directory (typically ~/.claude/skills/). API users upload skills through their project configuration. Each skill is one folder containing a SKILL.md file and any supporting files.

### Can I share a Claude Skill with my team?

Yes. Skills are just folders of files, so you can commit them to a Git repository or share via any file-sharing method. Many marketing and engineering teams maintain Skill repositories that all members install locally for consistent AI behavior across the team.
`,
    image: "/images/blog/covers/skills-vs-mcp.webp",
    tag: "AI Integration",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-05-26",
    updated: "2026-11-12",
    readTime: "9 min read",
    keywords: ["claude skills", "what are claude skills", "claude skills vs mcp", "anthropic claude skills", "claude skills tutorial", "how to create claude skill"],
    faqs: [
      { question: "What is a Claude Skill?", answer: "A Claude Skill is a folder containing a SKILL.md file with instructions Claude reads automatically when the file's description matches the user's request. Skills can include optional scripts, templates, and reference documents. They require no server, API key, or deployment." },
      { question: "Are Claude Skills the same as MCP servers?", answer: "No. Skills are folders of markdown instructions read at runtime. MCP servers are running HTTP services that expose tools the AI can call. Skills are best for workflows and templates. MCP servers are best for live data and external API access. They compose well — Skills define the workflow, MCP servers fetch the data." },
      { question: "When did Anthropic release Claude Skills?", answer: "Anthropic launched Claude Skills on October 16, 2025. In December 2025, the company released the Agent Skills specification as an open standard — similar to how it had previously open-sourced the Model Context Protocol — and partnered with Atlassian, Canva, Figma, Notion, Stripe, and other vendors to ship a prebuilt skills directory." },
      { question: "Where do I install Claude Skills?", answer: "Personal skills live in your local Claude Code or Claude Desktop directory (typically ~/.claude/skills/). API users upload skills through their project configuration. Each skill is one folder containing a SKILL.md file and any supporting files." },
      { question: "Can I share a Claude Skill with my team?", answer: "Yes. Skills are just folders of files, so you can commit them to a Git repository or share via any file-sharing method. Many marketing and engineering teams maintain Skill repositories that all members install locally for consistent AI behavior across the team." },
    ],
  },
  /* ─── VIBE CODING + VPS ─── */
  {
    slug: "vibe-coding-vps-build-deploy-app-with-ai",
    title: "Vibe Coding + VPS: Build and Deploy Full Apps with AI in 2026",
    metaTitle: "Self-Host a Vibe-Coded App on Your Own VPS or VPC (2026)",
    metaDescription:
      "Yes, you can self-host a vibe-coded app on your own VPS or VPC. The stack, the deploy steps and what you give up compared with Lovable or Bolt.",
    excerpt:
      "Everyone's talking about vibe coding with hosted platforms. But the real power move? AI + your own VPS. You build it, you deploy it, you own it. Here's how the new stack actually works.",
    content: `
## Can You Self-Host a Vibe-Coded App on Your Own VPS or VPC?

**Short answer: yes.** An app you build with Claude, Claude Code or Cursor is ordinary code, usually a web app, an API and a database packaged with Docker. It runs on any Linux server you control. That can be a small VPS at a provider like Hetzner or DigitalOcean, or a private instance inside your company's VPC on AWS, Azure or Google Cloud. The steps are nearly the same in both cases: copy the code to the server, start the containers and put a web server with SSL in front. Inside a VPC you can also keep the app off the public internet and reachable only through your VPN. In that case you issue the SSL certificate through DNS validation or your internal certificate authority.

What you take on in exchange is the work a hosted platform does for you: updates, backups and monitoring. The rest of this guide shows the stack and the deploy steps.

## The Paradigm Shift Nobody's Talking About

There's a new term sweeping the developer world in 2026: **vibe coding**. Describe what you want in plain English, and AI builds it. Tools like Lovable, Bolt.new, and Replit are racing to own this space, promising "idea to app in minutes."

But here's what most vibe coding guides won't tell you: those platforms own your infrastructure. Your app runs on their servers, their database, their rules. When you outgrow their free tier — or they change their pricing, or they shut down — you're locked in.

There's a better path. One where you keep the speed of vibe coding but own everything you build.

**The stack: AI + VPS. That's it.**

## What Is Vibe Coding (And Why It Matters)

Vibe coding is a term that emerged in early 2026 to describe a new way of building software. Instead of writing code line by line, you describe the "vibe" of what you want — the behavior, the look, the logic — and AI generates the implementation.

This is not autocomplete. Modern AI models like Claude don't just suggest the next line. They architect entire systems. You say "build me a dashboard that pulls data from my PostgreSQL database and shows revenue by month with a chart," and you get a working application — frontend, backend, database queries, and deployment config.

The reason this works now and didn't work two years ago is simple: the models got good enough. They can reason about code architecture, debug across multiple files, and produce production-quality implementations. They understand Docker, Nginx, database schemas, authentication flows, and API design.

## Apps Are Becoming Like Reels

There was a time when building software required teams, months, and funding. A simple web application meant hiring a backend developer, a frontend developer, a designer, and a project manager. The minimum viable team was four people, and the minimum viable timeline was three months.

Now? Anyone can create an application in hours.

This is the same shift that happened with content creation. Social media turned everyone into content creators. You didn't need a film crew to make a video — you needed a phone and an idea. The best creators won not because they had the biggest budgets, but because they had the best ideas and the fastest execution.

**AI is doing the same thing to software.** The barrier to building is collapsing. And just like social media, the most creative people will win — not the most technical.

## The Problem with Hosted Vibe Coding Platforms

Every "best AI app builder" article in 2026 recommends the same platforms: Lovable, Bolt.new, Replit, Base44. They're impressive tools. You type a prompt, and minutes later you have a working app with a shareable link.

But dig deeper and the problems emerge:

**You don't own your code.** Some platforms let you export, some don't. Even when you can export, the code is often tightly coupled to their proprietary SDK or hosting layer.

**You don't own your data.** Your database lives on their servers. Your users' data sits in their infrastructure. You have no control over backups, compliance, or data residency.

**You don't control your costs.** Free tiers are generous until they're not. When your app gets traction and you need more compute, storage, or bandwidth, you're at the mercy of their pricing model.

**You can't customize beyond their limits.** Need a custom Nginx configuration? Want to run a background worker? Need to integrate with a legacy system via SSH tunnel? Good luck doing that on a hosted platform.

For prototypes and demos, hosted platforms are fantastic. For anything you plan to run as a real business? You need to own your stack.

## The New Stack: AI + VPS

Let's simplify the alternative down to two components:

**A VPS (Virtual Private Server)** — your own computer running 24/7 in the cloud. You can get one for $5-20/month from providers like Hetzner, DigitalOcean, or Contabo. It's a full Linux machine. You have root access. You can install anything.

**An AI coding assistant** — Claude, Cursor, or Claude Code. This is your builder, architect, and deployer. It writes the code, structures the system, configures the deployment, and debugs issues.

That's the entire stack. No Wix. No WordPress. No complex hosting dashboards. No waiting for developers. No "idea stuck in your head."

## How It Actually Works: Step by Step

Here's the real workflow that replaces months of traditional development:

### Step 1: Design Your App Locally

Open a conversation with Claude or your AI of choice. Describe what you want to build. Be specific about the data model, the user flows, and the business logic. The AI helps you refine requirements you haven't thought of — edge cases, authentication, error handling.

### Step 2: AI Generates the Full Application

The AI writes your backend (Node.js, Python, Go — whatever fits), your frontend (React, Next.js, vanilla HTML), your database schema, and your API endpoints. This isn't a rough prototype. With clear prompts, you get production-quality code with proper error handling, validation, and security.

### Step 3: AI Prepares Deployment

This is where the VPS approach shines. The AI generates everything you need to deploy:

- A **Dockerfile** that packages your app
- A **docker-compose.yml** that orchestrates your services (app, database, cache)
- An **Nginx config** that handles SSL, routing, and reverse proxy
- A **deployment script** that automates the entire process

### Step 4: Ship to Your VPS

One command pushes your code to the server. The deployment script handles the rest — building the Docker image, starting the containers, configuring the database, and setting up SSL certificates with Let's Encrypt.

\`\`\`bash
# The entire deployment in three commands
rsync -avz ./app/ root@your-server:/opt/app/
ssh root@your-server "cd /opt/app && docker compose up -d"
ssh root@your-server "certbot --nginx -d yourapp.com"
\`\`\`

### Step 5: Your App Is Live

Your VPS now runs everything: the application, the API, the database, background jobs, and any other services you need. Nginx routes traffic from your domain to the right container. SSL is handled. The app is live globally.

**Total time from idea to production: hours, not months.**

## What Disappears

This is the real disruption. When you combine AI coding with a VPS, entire categories of tools become unnecessary:

- **No more website builders** (Wix, Squarespace, Webflow). AI generates better, custom code.
- **No more generic CMS platforms** for custom applications. Your app is purpose-built.
- **No more complex hosting dashboards.** You have a server and a terminal.
- **No more waiting for developers** to be available. AI is always available.
- **No more "idea stuck in your head."** If you can explain it, you can build it.

## What You Gain

The AI + VPS approach gives you something no hosted platform can:

**Full ownership.** Your code, your data, your server, your rules. No vendor lock-in, no platform risk.

**Speed.** AI generates code faster than any human team. Changes that used to take a sprint now take a conversation.

**Cost control.** A VPS costs $5-20/month. Compare that to $99/month for a hosted AI builder — and you get far more flexibility.

**Unlimited customization.** Need a cron job that runs every night at 3 AM? A WebSocket server for real-time updates? A custom email pipeline? Just ask the AI to build it and deploy it.

**Learning.** Unlike no-code platforms that abstract everything away, working with AI on a VPS teaches you how software actually works. You see the Docker files, the Nginx configs, the database schemas. The AI explains what it's building and why.

## Real-World Example: What We Built This Way

At Digidog, we run our entire infrastructure using this approach. Here's what's currently running on a single $20/month VPS:

- A **CRM system** with 35 API endpoints (custom MCP server)
- A **multi-site WordPress management gateway** controlling 3 client websites
- An **email infrastructure** with Postfix, OpenDKIM, and campaign management
- A **lead enrichment pipeline** with web scraping and SMTP verification
- **Financial data APIs** for market analysis
- A **PostgreSQL database** serving multiple applications

Total monthly cost: $20. Total development time for all of the above: approximately 2 weeks, working with AI. A traditional development team would have quoted $50,000+ and 3 months for this scope.

## The Barrier Is No Longer Technical

We're moving from "Can I build this?" to "What should I build?"

The technical barrier to software development is effectively gone. Anyone who can clearly describe what they want — the logic, the data flow, the user experience — can now build it. The AI handles the implementation. The VPS handles the hosting.

What remains is creativity and clarity of thinking. The people who win in this new world aren't the best coders. They're the best thinkers:

- They understand their users deeply
- They can describe complex systems in simple terms
- They know what to build (and more importantly, what not to build)
- They iterate quickly based on feedback

## How to Get Started

If you want to try this approach, here's the minimum viable setup:

**Step 1:** Get a VPS. Hetzner (EUR 4.50/month) or DigitalOcean ($6/month) are good starting points. Pick the cheapest option with 2GB RAM and 40GB storage.

**Step 2:** Point a domain to your VPS. Update your DNS A record to point to the server's IP address.

**Step 3:** Open Claude, ChatGPT, or Cursor. Describe what you want to build. Start simple — a landing page, a form that saves to a database, a dashboard that displays data from an API.

**Step 4:** Ask the AI to generate deployment configs (Docker, Nginx, SSL). Deploy to your VPS.

**Step 5:** Iterate. Add features. Fix bugs. Scale. All through conversations with AI.

## The Opportunity

Every major technology shift creates a window where the early movers have an unfair advantage. Social media had its window. Mobile apps had their window. AI-powered software development is in that window right now.

The people who learn to think clearly, describe systems precisely, and deploy on infrastructure they own — they'll build the next generation of software companies. Not with venture capital and engineering teams. With an AI assistant and a $20 server.

**The question is no longer "Can I build this?" It's "What should I build?"**

Because now, if you can explain it, you can create it.

---

*At Digidog, we help companies build and deploy AI-powered applications on their own infrastructure. Whether you need a custom tool, an internal dashboard, or a complete SaaS product — we can take you from idea to production in days, not months. See our [AI integration service](/services/ai-integration), or [book a free strategy call](https://calendly.com/erik-budanov/beratungsgespraech) and tell us what you want to build.*
`,
    image: "/images/blog/covers/vibe-coding.webp",
    tag: "AI",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-03-31",
    updated: "2026-11-12",
    readTime: "9 min read",
    keywords: ["vibe coding", "self-host vibe-coded app", "vibe coding vpc", "build app with ai", "vibe coding vps", "ai app development", "deploy app with ai", "ai software development 2026"],
  },
  {
    slug: "replace-saas-with-ai-vps",
    title: "How I Cut Our SaaS Stack From $1,200 to $210/Month Using AI + a VPS",
    metaTitle: "Replace SaaS With AI + VPS: $1,200 to $210/Month | Digidog",
    metaDescription: "With $200 for Claude Max and $10 for a VPS, you can replace Asana, Pipedrive, Apollo, Make, and more. Here's exactly how — and the one design principle that makes it work.",
    excerpt: "I canceled my team's subscriptions to Asana, Pipedrive, Apollo, and Make. Replaced them all with Docker containers on a $10 VPS and Claude Max. The secret: design tools for AI, not humans.",
    content: `## The $3,000/Month SaaS Tax Nobody Questions

Every growing business hits the same wall. You need a CRM, so you sign up for Pipedrive ($59/seat/month). You need project management, so you add Asana ($24.99/seat/month). You need sales outreach, so Apollo ($99/month). You need workflow automation, so Make ($29/month). Then Slack, Google Workspace, analytics tools, email marketing platforms.

Before you know it, your team of five is paying $2,000-3,000/month just for software subscriptions. And here's what nobody says out loud: **you're using maybe 15% of each tool's features.**

You're paying enterprise prices for features designed for enterprise companies, wrapped in interfaces built for humans clicking buttons. But what if your primary operator isn't a human clicking buttons anymore — what if it's an AI managing your entire business workflow?

That's the question I asked six months ago. The answer changed how I run both my companies.

## Who This Is For (And Who It's Not For)

Let me be direct. This approach is for **business owners and operators spending $1,000+/month on SaaS tools** who want more control, lower costs, and a system that actually fits how they work.

This is not a weekend project for hobbyists. It took us months of iteration, failed deployments, broken automations, and architectural redesigns to get this right. I'm sharing the result — not pretending it was easy.

If you're a solo founder using free tiers of 3-4 tools, keep doing that. This only makes sense when your SaaS bill starts hurting and your workflows span enough systems that consolidation creates real leverage.

And one more thing: **if your workflows are still chaotic or undocumented, custom AI infrastructure will amplify the chaos.** Fix the process first, then automate it. We've seen companies try to replace SaaS tools before they understood their own operations. The result is an expensive custom mess instead of an expensive SaaS mess. Know what your team actually does before you rebuild how they do it.

## What I Actually Did

I run two businesses — an AI consulting agency and a multi-city tour operation across Europe. Between both companies, our SaaS stack looked like this:

- **Asana** — project management, task tracking across 4 client projects
- **Pipedrive** — CRM, deal pipeline, client communication tracking
- **Apollo** — lead sourcing, email sequences, prospect enrichment
- **Make (Integromat)** — workflow automation between tools
- **Plus** various analytics dashboards, reporting tools, email platforms

Total monthly cost: roughly $800-1,200/month depending on seats and tiers.

I replaced the core functionality of all of it. Here's the new stack:

- **Claude Max** — $200/month (the AI brain)
- **VPS on Hostinger** — $10/month (the infrastructure)
- **Docker + Nginx** — free (the deployment layer)

Total: **$210/month.** The replacements are custom-built, self-hosted, and owned entirely by me.

## The Architecture: What's Actually Running

On a single $10/month VPS, I'm running:

**Custom CRM** — 35 API endpoints. Clients, deals, communication history, follow-ups, pipeline stages. Connected to AI through MCP (Model Context Protocol), so I can say "create a new client profile for Acme Corp with a $15K deal in negotiation stage" and it executes instantly.

**Task Management System** — Connected to Asana's API for client-facing projects where clients need visibility, but internal task tracking runs through custom tools that AI can read, create, update, and search.

**Email Infrastructure** — Postfix with OpenDKIM across 3 domains. Outbound campaigns, transactional emails, SMTP verification — all self-hosted.

**Lead Pipeline** — Web scraping (Swiss company registrations via SHAB API), SMTP verification, enrichment. Pulls ~200 new company registrations daily into PostgreSQL.

**Multi-Site Management** — A WordPress MCP gateway controlling 3 client websites. AI can create posts, update pages, manage plugins — across all sites from one interface.

**Analytics Hub** — Google Ads data, GA4 reports, Ahrefs metrics — all accessible through MCP tools. I ask "what's the cost per click on our Berlin campaigns this week?" and get the answer in seconds.

**PostgreSQL Database** — One database serving all applications. Proper schemas, indexes, automated backups.

All orchestrated by Docker Compose. All behind Nginx with SSL. All on one server.

## What Nearly Broke Us (The Part Nobody Writes About)

I'd be lying if I said this was smooth. Here's what went wrong along the way — and why most companies shouldn't attempt this without experienced guidance:

**Wrong data architecture, twice.** Our first CRM schema was too normalized. Queries that should have taken milliseconds were crawling. We redesigned the entire data model after three weeks of production use. In Pipedrive, you never think about this — they already solved it.

**AI hallucinations in workflows.** Early on, Claude would occasionally "create" a client that already existed, or update the wrong deal because the tool descriptions were ambiguous. We lost a morning untangling duplicate records. The fix wasn't obvious — it required redesigning every tool interface to eliminate ambiguity.

**Email deliverability nightmares.** Self-hosted email sounds simple until you realize that SPF, DKIM, DMARC, IP warm-up, and reputation management are full-time concerns. It took two weeks of testing before our emails stopped landing in spam.

**Docker networking conflicts.** Three services trying to bind the same port. Nginx configs that worked locally but broke in production. SSL certificates that expired silently. Each of these cost hours to diagnose.

**The uncomfortable truth:** We made these mistakes so our clients don't have to. If you're running a business that depends on these systems, a bad migration can cost you deals, clients, and credibility. This is infrastructure work — it needs to be treated that way.

## The Insight That Changed Everything

Here's the thing that separates a working system from an expensive experiment:

**Avoid human-oriented APIs — design MCPs and tools optimized for AI interaction.**

Traditional SaaS tools are designed for humans. Big dashboards, drag-and-drop interfaces, 47 settings panels, visual workflow builders. All of that is wasted on AI. The AI doesn't need a pretty UI. It doesn't need drag-and-drop. It doesn't need a color-coded Kanban board.

When you build tools for AI consumption, you strip everything down to:

- **Clear input parameters** — what does the tool need?
- **Minimal token usage** — fewer tokens = more precise results
- **Structured outputs** — JSON responses the AI can parse and act on
- **Composable operations** — small tools that chain together

This is the opposite of how SaaS companies build products. They add features to justify pricing tiers. AI tools should subtract features to improve precision.

When I built our CRM MCP server, each tool does exactly one thing. \`create_client\` creates a client. \`update_deal_stage\` updates a deal stage. \`search_clients\` searches clients. No "smart" features, no "AI-powered suggestions" baked in, no complex UI state management. Just clean, minimal operations.

The result? **Claude makes fewer mistakes.** Every tool call uses fewer tokens. Responses are faster. The AI can chain 5-6 operations together without getting confused, because each operation is crystal clear.

**This design principle — AI-optimized interfaces over human-optimized interfaces — is what makes the entire system work.** Without it, you just have a worse version of the SaaS tools you left behind.

## Why Most SaaS Tools Are Overkill for Your Actual Needs

This isn't about SaaS dying. Salesforce isn't going anywhere. Neither is Slack or Google Workspace. The shift is more subtle — and more important.

Most businesses are overpaying for software because their systems weren't designed for an AI-first workflow. They're paying for:

- **Visual interfaces** their AI doesn't use
- **Collaboration features** for teams of 50 when they have 5
- **Enterprise compliance** they don't need
- **Feature depth** they never touch

The SaaS model assumed human users navigating graphical interfaces. When AI becomes the primary operator — reading data, executing actions, generating reports — most of that software becomes expensive overhead.

The companies that will gain an edge aren't the ones that "kill SaaS." They're the ones that **right-size their tools** to match how work actually gets done in 2026 — which increasingly means AI doing the repetitive operations and humans making the strategic decisions.

## The Numbers After 3 Months

Here's what changed:

| Metric | Before | After |
| --- | --- | --- |
| Monthly SaaS cost | ~$1,200 | ~$210 |
| Tools my team uses | 8+ platforms | 1 AI interface + 2 SaaS tools kept |
| Time switching between dashboards | 2-3 hours/day | 0 |
| Data portability | Locked in 8 silos | One PostgreSQL database |
| Customization ability | Limited to vendor roadmap | Unlimited |

The biggest win isn't financial. It's **operational performance.** Lead response time dropped from hours to minutes — the AI monitors inbound and triggers follow-ups automatically. We stopped losing deals to slow replies. Reporting that used to take a Monday morning of dashboard-hopping now takes one sentence: "summarize last week's revenue across all cities." Client task completion visibility went from "check Asana, then Slack, then email" to a single query. Fewer dropped tasks. Fewer missed follow-ups. Cleaner data.

When everything runs through one AI interface, you stop context-switching. You stop logging into 8 different platforms. You stop waiting for "that feature" to ship on someone else's roadmap.

## What I Wouldn't Replace

I'm not dogmatic about this. Some SaaS tools earn their price:

- **Google Workspace** — email, calendar, docs. The collaboration infrastructure justifies the cost.
- **Slack** — real-time team communication. The AI reads and searches it via MCP, but humans need the chat interface.
- **Vercel/Cloudflare** — edge hosting for public-facing websites. Global CDN infrastructure is genuinely hard to replicate.
- **Ahrefs** — SEO data. The crawling infrastructure behind it took years and millions to build.

The pattern: **keep SaaS for things that require massive infrastructure you can't replicate.** Replace SaaS for things that are essentially CRUD operations wrapped in a $50/month UI.

## The Practical Reality

Here's what I want you to take away from this:

**If you're a business owner** spending $1K-5K/month on SaaS tools that your team half-uses, you're sitting on one of the easiest cost reductions available. But — and this is the important part — the savings only materialize if the replacement systems are architected correctly from day one.

Get the data model wrong, and you spend months cleaning up. Get the AI tool interfaces wrong, and the system makes errors that cost you clients. Get the deployment architecture wrong, and you wake up at 3 AM to a crashed server.

We spent months making these mistakes so that when we build these systems for clients, the migration takes weeks instead of months, and the architecture is proven instead of experimental.

**The companies winning with this approach aren't doing it alone.** They're working with teams that have already solved the hard problems — data architecture, AI interface design, deployment reliability, error handling — and can apply those solutions to their specific business.

## The Bigger Picture

Most companies are overpaying for SaaS because their systems weren't designed for AI. The tools were built for a world where humans clicked buttons and dragged cards across boards. That operating model is losing its advantage.

The next generation of operational systems will be:

- **Custom-built** for the specific business
- **AI-operated** with humans making strategic decisions
- **Self-hosted** on infrastructure the company owns
- **Composable** — small tools that chain together

This isn't speculation. This is what we build every day. And the companies that adopt this model now will have a structural cost advantage over competitors still paying the SaaS tax for the next decade.

**$200 for the AI. $10 for the server. Everything you build, you own.**

This works best for service businesses, agencies, operations-heavy teams, and founder-led companies where workflows are repetitive but business logic is specific. If that sounds like you, the question is whether you want to spend months solving the hard problems yourself — or work with a team that's already done it.

---

*We help companies replace $2K-10K/month SaaS stacks with custom AI operations systems — usually in 4-8 weeks. The result: lower costs, full data ownership, and a system that actually fits how your business works. See our [AI Solutions service](/services/ai-integration), or [book a free AI infrastructure audit](https://calendly.com/erik-budanov/beratungsgespraech) to see what's replaceable in your stack.*`,
    image: "/images/blog/covers/replace-saas.webp",
    tag: "AI",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-04-09",
    readTime: "12 min read",
    keywords: ["replace saas with ai", "ai replace saas", "cancel saas subscriptions", "ai vps self hosted", "mcp server saas replacement", "ai automation replace software"],
  },
  {
    slug: "github-mcp-server-setup-guide",
    /* Published: 2026-09-22 | Status: PUBLISHED */
    title: "GitHub MCP Server: Setup Guide for Claude Code, Claude Desktop, Cursor & VS Code (2026)",
    metaTitle: "GitHub MCP Server Setup: Claude, Cursor & VS Code",
    metaDescription:
      "Set up GitHub's official MCP server in 5 minutes. Exact configs for Claude Code, Claude Desktop, Cursor and VS Code, safe token scopes, toolsets and fixes.",
    excerpt:
      "GitHub's official MCP server lets Claude, Cursor and Copilot read repos, manage issues and PRs, and debug CI. Exact setup for every client, safe token scopes, and the fixes for what breaks.",
    content: `
**Quick answer**: The GitHub MCP Server is GitHub's official open-source server that lets AI assistants like Claude, Cursor and GitHub Copilot read repositories, manage issues and pull requests, and check GitHub Actions through natural language. The fastest setup is the hosted remote server at \`https://api.githubcopilot.com/mcp/\`: one click in VS Code, one \`claude mcp add\` command in Claude Code, or a JSON block in Cursor. Claude Desktop uses the local Docker image. You need a GitHub account and, outside VS Code, a fine-grained personal access token. Setup takes 5 minutes.

## What Is the GitHub MCP Server?

The GitHub MCP Server connects AI tools to GitHub through the [Model Context Protocol](/blog/what-is-mcp-model-context-protocol), the open standard AI assistants use to call external tools. Once connected, you can ask your assistant things like "list the open PRs waiting for my review", "why did last night's CI run fail?" or "create an issue for the login bug with these repro steps", and it does the work through GitHub's API instead of you clicking through the UI.

It is maintained by GitHub itself in the [github/github-mcp-server](https://github.com/github/github-mcp-server) repository under the MIT license.

## The Numbers Behind It

The official repository has passed **32,000 GitHub stars and 4,800 forks** ([github/github-mcp-server](https://github.com/github/github-mcp-server)), which puts it among the most-used MCP servers in existence. Two dates matter for anyone following older tutorials:

- **April 2025** — the original npm package \`@modelcontextprotocol/server-github\` was deprecated ([GitHub installation guides](https://github.com/github/github-mcp-server/blob/main/docs/installation-guides/README.md)). If a guide tells you to \`npx\` it, the guide is out of date.
- **June 12, 2025** — GitHub launched the hosted remote server in public preview ([GitHub Changelog](https://github.blog/changelog/2025-06-12-remote-github-mcp-server-is-now-available-in-public-preview)); it became generally available on **September 4, 2025**.

GitHub's own pitch for the remote version is that you skip local installs entirely and "new updates are applied automatically." For most people that makes remote the right default.

## Remote or Local: Which One?

| | Remote (hosted by GitHub) | Local (Docker or binary) |
|---|---|---|
| Install | None — paste a URL | Docker image or Go binary |
| Updates | Automatic | You pull new versions |
| Auth | OAuth (VS Code) or PAT | OAuth or PAT |
| Extra tools | Copilot coding agent, Copilot Spaces | — |
| GitHub Enterprise Server | Not supported | Supported |
| Best for | Claude Code, Cursor, VS Code | Claude Desktop, GHES, air-gapped setups |

## Step 1: Create a Fine-Grained Personal Access Token

Skip this step only if you use VS Code with OAuth.

1. GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. **Repository access:** pick *only the repositories* you want the AI to touch. Don't choose "All repositories" on day one.
3. **Permissions:** Contents (read), Issues (read and write), Pull requests (read and write), Metadata (read). Add Actions (read) if you want CI questions answered.
4. Set an expiry (90 days is sensible) and copy the token.

Treat it like a password: never commit it, never paste it into a chat.

## Step 2: Connect Your AI Tool

### Claude Code

One command in your terminal:

\`\`\`bash
claude mcp add --transport http github https://api.githubcopilot.com/mcp/ \\
  --header "Authorization: Bearer YOUR_GITHUB_PAT"
\`\`\`

Run \`/mcp\` inside Claude Code to confirm GitHub shows as connected. The same command works in the VS Code integrated terminal if you use the Claude Code extension ([Claude Code docs](https://code.claude.com/docs/en/vs-code)).

### Claude Desktop

Claude Desktop runs the official Docker image locally. Make sure Docker Desktop is running, then open the config file:

- macOS: \`~/Library/Application Support/Claude/claude_desktop_config.json\`
- Windows: \`%APPDATA%\\Claude\\claude_desktop_config.json\`

\`\`\`json
{
  "mcpServers": {
    "github": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "-e", "GITHUB_PERSONAL_ACCESS_TOKEN", "ghcr.io/github/github-mcp-server"],
      "env": { "GITHUB_PERSONAL_ACCESS_TOKEN": "YOUR_GITHUB_PAT" }
    }
  }
}
\`\`\`

Fully quit and restart Claude Desktop. The GitHub tools appear under the tools icon in a new chat.

### Cursor

Add this to \`~/.cursor/mcp.json\` (all projects) or \`.cursor/mcp.json\` (one project):

\`\`\`json
{
  "mcpServers": {
    "github": {
      "url": "https://api.githubcopilot.com/mcp/",
      "headers": { "Authorization": "Bearer YOUR_GITHUB_PAT" }
    }
  }
}
\`\`\`

Open **Cursor Settings → MCP** and check that the server shows a green status.

### VS Code with GitHub Copilot

Use the **Install in VS Code** button in the official README, or add this to \`.vscode/mcp.json\`:

\`\`\`json
{
  "servers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/"
    }
  }
}
\`\`\`

Note the key is \`servers\`, not \`mcpServers\`. You need VS Code 1.101 or later; the first run opens a browser window for OAuth, so no token is needed. Switch Copilot Chat to **Agent mode** to use the tools.

## Step 3: Limit What the AI Can Do (Toolsets)

By default the server enables five toolsets: **context, repos, issues, pull_requests and users**. That is a sensible start. More tools is not better: every tool description eats context and makes the model more likely to pick the wrong one.

With the local server you control this precisely:

\`\`\`bash
# Only what you need
GITHUB_TOOLSETS="repos,issues,pull_requests,actions" ./github-mcp-server

# Look but don't touch
./github-mcp-server --read-only
\`\`\`

Available toolsets include \`actions\`, \`code_security\`, \`dependabot\`, \`discussions\`, \`notifications\`, \`projects\`, \`secret_protection\` and more. For the remote server, the same controls are set through URL paths and headers described in GitHub's remote server documentation.

Our recommendation: run **read-only for the first week**. You will learn what the assistant actually does with GitHub before it can open, close or merge anything.

## 7 Things Worth Asking It on Day One

1. "Which pull requests are waiting for my review, oldest first?"
2. "Summarize what changed in \`main\` this week."
3. "Why did the last failed workflow run in \`api\` fail? Show the relevant log lines."
4. "List open Dependabot alerts across my repos, highest severity first."
5. "Create an issue in \`web\` titled 'Checkout button unresponsive on Safari' with these steps: …"
6. "Find where we call the Stripe API and list the files."
7. "Draft release notes from the PRs merged since tag v2.3.0."

Items 1–4 are read-only and a good first test.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| \`401 Bad credentials\` | Expired or mistyped token | Generate a new fine-grained token and replace it |
| AI "can't find" a repo | Token doesn't include that repository | Edit the token's repository access |
| Claude Desktop shows no GitHub tools | Docker not running, or app not fully restarted | Start Docker Desktop, quit Claude completely, reopen |
| \`docker: pull access denied\` | Stale ghcr.io login | \`docker logout ghcr.io\`, try again |
| Tutorial says \`npx @modelcontextprotocol/server-github\` | Package deprecated in April 2025 | Use the remote URL or the Docker image |
| Model picks wrong tools, slow answers | Too many toolsets enabled | Reduce to the toolsets you actually use |

## Where It Fits in an AI Operations Setup

GitHub MCP is most useful when it is not alone. Paired with the [Slack MCP Server](/blog/slack-mcp-server-setup-guide), an assistant can post a daily summary of stuck pull requests to your team channel. Paired with a project board, it can turn bug reports into issues without anyone copy-pasting. If you are deciding what should be an MCP server versus a simple instruction file, read [Claude Skills vs MCP Servers](/blog/claude-skills-vs-mcp-servers).

**Related guides:** [Claude Skills vs MCP Servers](/blog/claude-skills-vs-mcp-servers) · [Slack MCP Server setup](/blog/slack-mcp-server-setup-guide) · [Supabase MCP Server setup](/blog/supabase-mcp-server-setup-guide) · [Playwright MCP Server setup](/blog/playwright-mcp-server-complete-guide)

## Frequently Asked Questions

### Is the GitHub MCP Server free?
Yes. The server is open source under the MIT license, and the hosted remote server is free to use with a GitHub account. Some remote-only tools, such as the Copilot coding agent, require a Copilot plan.

### Remote or local — which should I use?
Remote, unless you use Claude Desktop, GitHub Enterprise Server, or need to run in an isolated network. Remote needs no install and updates automatically.

### Is it safe to give an AI access to my repositories?
It is as safe as the token you give it. Use a fine-grained token limited to specific repositories, grant only the permissions you need, set an expiry, and start in read-only mode.

### Does it work with private repositories?
Yes, if your token (or OAuth grant) includes those repositories.

### Can it work with GitHub Enterprise?
GitHub Enterprise Cloud with data residency (ghe.com) works with the remote server using your enterprise URL. GitHub Enterprise Server needs the local server with the \`GITHUB_HOST\` setting.

### Why do old tutorials use npx?
They refer to \`@modelcontextprotocol/server-github\`, which was deprecated in April 2025 when GitHub took over the official server. Use the remote URL or the Docker image instead.

If you want GitHub, Slack and your other tools wired into one AI workflow for your team, see our [AI Integration service](/services/ai-integration) or [book a free consultation](https://calendly.com/erik-budanov/beratungsgespraech).
`,
    image: "/images/blog/covers/github-mcp.webp",
    tag: "AI Integration",
    category: "ai",
    author: "Erik Budanov",
    date: "2026-09-22",
    readTime: "8 min read",
    keywords: ["github mcp server", "github mcp", "github mcp server claude code", "github mcp server cursor", "github mcp server vs code", "github mcp server setup", "github remote mcp server"],
    faqs: [
      { question: "What is the GitHub MCP Server?", answer: "The GitHub MCP Server is GitHub's official open-source Model Context Protocol server. It lets AI assistants such as Claude, Cursor and GitHub Copilot read repositories, manage issues and pull requests, and inspect GitHub Actions runs through natural language." },
      { question: "Is the GitHub MCP Server free?", answer: "Yes. It is open source under the MIT license and the hosted remote server at api.githubcopilot.com/mcp/ is free with a GitHub account. Some remote-only tools, such as the Copilot coding agent, require a Copilot plan." },
      { question: "Should I use the remote or local GitHub MCP Server?", answer: "Use the remote server unless you use Claude Desktop, GitHub Enterprise Server, or an isolated network. The remote server needs no installation and updates automatically; it became generally available on September 4, 2025." },
      { question: "How do I add the GitHub MCP Server to Claude Code?", answer: "Run: claude mcp add --transport http github https://api.githubcopilot.com/mcp/ --header \"Authorization: Bearer YOUR_GITHUB_PAT\" and check the connection with /mcp inside Claude Code." },
      { question: "Is it safe to give an AI access to my GitHub repositories?", answer: "Use a fine-grained personal access token limited to specific repositories, grant only the permissions you need, set an expiry date, and start with read-only mode for the first week." },
      { question: "Why do older tutorials use npx @modelcontextprotocol/server-github?", answer: "That npm package was deprecated in April 2025 when GitHub took over the official server. Use the remote URL or the ghcr.io/github/github-mcp-server Docker image instead." },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getBlogPostsByCategory(category: BlogPost["category"]): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}
