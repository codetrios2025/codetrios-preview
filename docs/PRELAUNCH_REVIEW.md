# Prelaunch Public Files Review

Reviewed: 2026-12-23

## Scope

This is a report-only review. No files were changed.

The review covered:

- `public/robots.txt`
- `public/sitemap.xml`
- `public/llms.txt`
- `public/codetrios-chatbot.js`
- Loading integration in `src/Chatbot.jsx`
- Public route declarations in `src/App.jsx`
- Generated route files in `dist`
- Visible company facts used for comparison

## Summary

The robots file and sitemap are in good structural condition. The sitemap exactly matches the 18 indexable routes declared by the router and excludes `/thank-you`, unknown routes, and the 404 page.

The main prelaunch gaps are in `llms.txt`: it does not state the newly confirmed Australia service area or the second known phone number, and it lacks the complete footer office address. The chatbot source has no embedded API key or secret and sanitizes visitor/bot text, but it is loaded on every public page and should be checked live for runtime console/network behavior.

## 1. robots.txt

### Result

`public/robots.txt` contains:

- `User-agent: *`
- `Allow: /`
- `Sitemap: https://www.codetrios.com/sitemap.xml`

No robots rule blocks CSS, JavaScript, images, or route paths. Search crawlers and AI-search crawlers are allowed because there is no disallow rule or crawler-specific restriction.

### Issues

- **P3 - No crawler-specific AI-search allowances are explicitly listed.** This is not a defect: the global `Allow: /` rule already permits them unless a crawler is subject to a separate future rule. No fix is required unless the site owner wants explicit documentation for individual AI crawlers.
- **P3 - Robot directives do not prevent `/thank-you` crawling.** The page itself has `noindex, follow`, so crawler access is not harmful. If the page should remain unlinked, keep the robots file permissive and rely on the noindex directive.

## 2. sitemap.xml

### Result

The sitemap contains exactly 18 unique URLs.

It matches all 18 indexable router routes:

- `/`
- `/about-us`
- `/services`
- `/website-design-services`
- `/web-development-services`
- `/web-application-development`
- `/ui-ux-design-services`
- `/ecommerce-development-services`
- `/custom-software-solutions`
- `/digital-strategy-consulting`
- `/web-hosting-services`
- `/geo-seo-services`
- `/website-maintenance-services`
- `/ai-automation-solutions`
- `/ai-chatbot-saas`
- `/technologies`
- `/portfolio`
- `/contact-us`

All locations use `https://www.codetrios.com`. There are no duplicate locations, no `/thank-you` entry, no 404 entry, and no HTTP or `www` variant mismatch. A generated `dist` file exists for every listed route. The router has 19 route paths including `/thank-you`; the sitemap correctly omits only that utility route.

No `<lastmod>` values are present. This avoids fake or invented dates.

### Issues

- **P3 - No `<lastmod>` metadata is supplied.** This is not a broken sitemap and does not invent dates. If an automated build can provide truthful commit/release dates in the future, it may add them, but manual or placeholder dates should not be used.

## 3. llms.txt

### Facts that match

- The company name, main service categories, official website, email, primary phone, social profiles, and sitemap/robots resources are consistent with the website.
- The service page links correspond to router routes and their prerendered documents.
- The explicit “do not assume certifications, awards, partnerships, reviews, guarantees, pricing, timelines, or performance statistics” guidance is appropriate.

### Issues

- **P1 - Australia is missing from the service-area information.** The About page and both homepage/Organization area-served schemas confirm India and Australia. `llms.txt` says only `Primary Market: India` and must add Australia, or state both markets in a truthful section.
- **P1 - The second known phone number is missing.** The website's Organization schema, WhatsApp link, and supplied known facts include `+91 9311444685`. The public llms file should add it if it is intended to list every current company phone number. Do not remove the existing `+91 8882309150`.
- **P2 - The complete footer address is missing.** The website shows `Codetrios 711 Sector -31, Faridabad, Haryana, India - 121003`. Add the same address text to `llms.txt`; do not alter or abbreviate it beyond the existing footer format.
- **P2 - Portfolio is described generically without project claims.** It says “selected projects” and links to the Portfolio page. This is supported and does not add outcomes or fake case-study facts.
- **P3 - `llms.txt` is more verbose than necessary for some AI consumers.** This is maintainability risk rather than a correctness problem. Keep it as an accurate summary and avoid copying claims that can drift from page content.

## 4. codetrios-chatbot.js

### Loading

The chatbot is mounted in [src/App.jsx](E:/personal/codetrios-preview/src/App.jsx:70) through [src/Chatbot.jsx](E:/personal/codetrios-preview/src/Chatbot.jsx).

The loader:

- checks for an existing bot/script;
- defers loading until a user interaction or an idle callback;
- falls back to a three-second timer;
- injects `/codetrios-chatbot.js` asynchronously;
- maintains one script instance across React Router pages.

This prevents eager execution during initial render, but the script is still available on every route through the shared App shell.

### API keys and secrets

No API key, bearer token, webhook secret, private endpoint credential, or environment secret was found in `public/codetrios-chatbot.js`.

`CONFIG` is intentionally public and contains only public company content and an email. The lead endpoint is empty, so the current code does not send chatbot lead data to a configured external API.

### HTML rendering

User and bot message text is added with `textContent`, so visitor input cannot become HTML through message rendering.

Static UI markup uses `innerHTML` only for:

- the fixed widget shell containing configured name/company values;
- a fixed three-dot typing indicator.

The fixed shell can become unsafe only if `CONFIG.botName` or `CONFIG.company` is changed to include untrusted HTML, which is not currently the case. Link destinations and labels are source-controlled static knowledge-base values. No unsanitized user string is assigned to `innerHTML`.

### Company information and links

Matching or mostly matching:

- official domain;
- primary email;
- contact page;
- service page names and URLs;
- the service categories visible on the website;
- India-focused service descriptions.

Required fixes:

- **P1 - Add or correct Australia service-area wording.** The chatbot currently contains no confirmed India/Australia service-area statement. If it receives an address/location question, it should not imply a broader or narrower coverage than the current About page. Use: “We serve clients in India and Australia.”
- **P1 - Add the known phone and WhatsApp values to `CONFIG.contact` if the chatbot should answer contact details.** The public Chatbot currently has `phone: ""` and `whatsapp: ""`, even though the website shows `+91 8882309150` and WhatsApp `+91 9311444685`. The visible contact response is therefore incomplete.
- **P2 - Reconcile lead capture details.** The widget uses `leadEmail: "info@codetrios.com"` and opens a mail application after completion. This is visible and no secret is exposed, but it sends the visitor to their own email client rather than posting to a server. It also includes the visitor's name, email, phone, project description, and current page in a `mailto:` URL. If lead handling must be reliable or privacy-preserving, configure an authenticated server endpoint and appropriate consent handling.
- **P2 - Review “free quote” wording.** The chatbot says “free quote” in the pricing flow. The current visible website does not prove an unconditional free quote policy. Remove or change this wording unless the owner confirms the offer.
- **P2 - Verify India/Australia scope in service answers.** General service answers do not mention Australia, while the contact and About facts do. A location/country answer should use only India and Australia, without implying broader global coverage.
- **P3 - Keep knowledge-base claims conservative.** Responses include phrases such as fast, secure, maintainable, and ready to take payments. These are capabilities or general descriptions consistent with the service pages, but they are not case-specific guarantees. Keep the copy process-based rather than outcome-guaranteed.

### Console errors

Source review found no direct `console.log`, `console.warn`, or `console.error` calls in the chatbot script.

The script does not catch runtime failures from `location.href = "mailto:"...`, and `fetch()` is not active because `leadEndpoint` is empty. No static syntax error was found in the reviewed file.

**Could not verify:** actual browser console output, blocked `mailto:` behavior, mail-client behavior, mobile viewport behavior, and third-party network failures. No browser page was shared for this check.

### Page-speed effect

The public file is approximately 28.6 KB. It has no external dependency or network request while loading. The loader:

- defers initialization through interaction, idle callback, or 3 seconds;
- uses `async` script loading;
- adds no DOM or CSS until the script executes.

Possible effect is low to moderate because:

- the script is unminified and 28.6 KB;
- the initial UI adds a fixed style and widget DOM only after load;
- lead capture and chat interactions add no external library.

**P3 fix:** add cache headers or an immutable hashed asset if deployment supports it, and optionally minify or split the script if measured size or interaction impact is significant. Do not do this as a speculative fix without measured impact.

## Checks not verified

- Live production robots access and crawler behavior.
- Google Search Console sitemap ingestion or crawl status.
- Live HTTP status and redirects for every sitemap URL on Hostinger.
- External search/AI-crawler request behavior.
- Browser runtime console output for the chatbot.
- Chatbot lead delivery, mail-client behavior, mobile layout, and actual page-speed measurement.
- Whether `+91 9311444685` is a current public WhatsApp number or the same as the second phone intended for chatbot use.
- Whether “free quote” is an approved business offer.
