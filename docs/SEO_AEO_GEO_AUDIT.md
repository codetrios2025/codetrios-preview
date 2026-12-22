# SEO, AEO and GEO audit: codetrios.com (React + Vite)

## Goal
Make https://www.codetrios.com/ easy to crawl, understand and cite for Google Search (including AI Overviews and AI Mode), ChatGPT, Gemini and Perplexity.

## Rules
- Work in two phases. Phase 1 is audit only: change no code. Start Phase 2 only after I approve the report.
- Do not invent clients, reviews, ratings, statistics, awards, addresses or prices. Mark missing facts as `TODO: owner to provide`.
- Do not change the visual design or existing URLs. If a URL must change, propose a 301 redirect.
- No keyword stuffing, hidden text, doorway pages or fake FAQs.
- For every finding give: file path and line, problem, fix, priority (P0/P1/P2). If you could not verify something, say so.

## Scope
Find all routes in the router first. Cover Home, About, all Services (every detail page), Products, Technologies, Portfolio, Contact and any other public route.

## Phase 1: Audit

### 1. Rendering (check this first, P0)
- Run `npm run build`, serve the output and fetch every route **without JavaScript** (curl).
- For each route, report whether the raw HTML contains the H1, body text, internal links, title, description, canonical and JSON-LD.
- If the app is client-side rendered only, compare prerendering/SSG/SSR options that fit this codebase and router (for example React Router pre-rendering or vite-react-ssg). Recommend the smallest safe change. Do not migrate to Next.js without approval.

### 2. Technical SEO
- Unique title, meta description, canonical and Open Graph/Twitter tags per route. Check that no page inherits the home page canonical.
- `robots.txt` and `sitemap.xml`: present, correct, all public routes listed, one consistent domain (www).
- Allow Googlebot, Bingbot, OAI-SearchBot, PerplexityBot and Claude-SearchBot. List any rule that blocks them. Ask me before changing training-bot rules (GPTBot, ClaudeBot, Google-Extended).
- Real 404 status for unknown URLs (no soft 404), and direct loading of every deep link.
- Navigation uses real `<a href>` links, not click handlers only.
- One H1 per page, logical headings, semantic HTML, image alt text.
- Core Web Vitals risks: bundle size, route code splitting, images, fonts, layout shift.
- Check the hosting config for redirects, HTTPS and caching.

### 3. Content and AEO (answer engines)
- Each service page should say clearly, in visible text: what it is, who it is for, process, deliverables, technologies, typical timeline and how to get a quote.
- Add question headings with short direct answers where real customers would ask them.
- Flag thin, duplicated or generic text. Suggest specific content based on real CodeTrios work.

### 4. Trust and GEO (generative engines)
- Company name, address, phone, email and services consistent on every page.
- About: team, experience and founders. Portfolio: a case study per project (problem, work done, result, technology).
- Contact details as text, not only inside images or forms.

### 5. Structured data (JSON-LD)
- Check or add where it matches visible content: Organization, WebSite, Service, BreadcrumbList, and LocalBusiness only if there is a real public office.
- Validate syntax. Do not add ratings or reviews that are not real and visible.
- Do not promise rich results or AI citations from schema.

### 6. llms.txt
Optional and low priority. Google Search does not need it.

## Report format
Save as `AUDIT_REPORT.md`:
1. Summary of the top 5 problems.
2. Table: route | visible without JS | title | description | canonical | H1 | schema.
3. Findings ordered by priority.
4. Content and business facts I need to provide.

## Phase 2: Fix (after approval)
- Fix P0 first, then P1, in small separate pull requests.
- After each, run the build and re-check raw HTML for every route. Report before and after.
