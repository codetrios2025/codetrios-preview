# SEO, AEO, and GEO Audit Report

## Audit scope and method

- Audited the React Router routes declared in [src/App.jsx](/E:/personal/codetrios-preview/src/App.jsx:29).
- Ran `npm run build` successfully.
- Served the generated `dist` output with `npm run preview -- --host 127.0.0.1`.
- Fetched every public route and an unknown route without JavaScript using HTTP requests.
- Reviewed source metadata, robots directives, sitemap entries, hosting configuration, page content, navigation, images, and JSON-LD implementations.

## 1. Summary of the top 5 problems

1. **P0 - The site is not rendered in raw HTML.** The production response contains only `#root` and bundled asset references, so crawlers and answer engines receive no route-specific H1, body text, internal links, or JSON-LD before JavaScript execution.
2. **P0 - Every route uses the same inherited home-page metadata in raw HTML.** The static template title, description, Open Graph tags, Twitter tags, and canonical all describe the homepage, while deep-route metadata is only inserted later in the browser.
3. **P0 - Unknown routes are at risk of returning a soft 404.** The Apache-style rewrite sends unmatched paths to `index.html`, and the Vite preview server also returned HTTP 200 for an unknown path. A real hosting response check could not be completed, but the current configuration needs an explicit server-side 404 rule.
4. **P1 - Contact and utility routes lack route metadata and JSON-LD.** `/contact-us` has visible content but no `SEO` component, while `/thank-you` and `/404` wildcard output also lack route-specific metadata. The wildcard page can only be recognized in the client.
5. **P1 - The portfolio and service information need stronger, evidence-based AEO/GEO content.** Portfolio entries show titles and technologies but not complete case studies, and service pages do not consistently expose the requested audience, process, deliverables, technology, timeline, and quote details in a clear, visible structure.

## 2. Route rendering table

Raw-HTML means the response returned by the server before JavaScript runs.

| Route | Visible without JS | Title | Description | Canonical | H1 | Schema |
|---|---|---|---|---|---|---|
| `/` | No | Static home title | Static home description | Home canonical | No | No |
| `/about-us` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/services` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/website-design-services` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/web-development-services` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/web-application-development` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/ui-ux-design-services` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/ecommerce-development-services` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/custom-software-solutions` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/digital-strategy-consulting` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/web-hosting-services` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/geo-seo-services` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/website-maintenance-services` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/ai-automation-solutions` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/ai-chatbot-saas` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/technologies` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/portfolio` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/contact-us` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| `/thank-you` | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |
| Unknown route | No | Static home title (wrong for route) | Static home description (wrong for route) | Home canonical (wrong for route) | No | No |

## 3. Findings ordered by priority

### P0

1. **Client-side-only production rendering**
   - **File/line:** [dist/index.html](/E:/personal/codetrios-preview/dist/index.html:1) (generated output), [src/main.jsx](/E:/personal/codetrios-preview/src/main.jsx:7), [src/App.jsx](/E:/personal/codetrios-preview/src/App.jsx:29)
   - **Problem:** Raw HTML contains the empty `<div id="root"></div>` and route elements are lazy-loaded by React. No route body text or internal links are available to a no-JavaScript fetch.
   - **Fix:** Add a small React Router-compatible prerender/SSG step, or SSR, that emits route-specific HTML for all public routes. The smallest safe fit should be evaluated using `vite-react-ssg` or a Vite prerender script before considering a framework migration.
   - **Priority:** P0

2. **Route-specific metadata is absent from raw HTML**
   - **File/line:** [dist/index.html](/E:/personal/codetrios-preview/dist/index.html:4), [src/Components/SEO/websiteMeta.jsx](/E:/personal/codetrios-preview/src/Components/SEO/websiteMeta.jsx:5)
   - **Problem:** Every deep-route raw response receives the static homepage title and canonical. The route-specific `<Helmet>` output only runs after JavaScript.
   - **Fix:** Prerender or statically generate each page's title, description, canonical, and social tags; generate route data from [src/Components/SEO/Seo.json](/E:/personal/codetrios-preview/src/Components/SEO/Seo.json:1).
   - **Priority:** P0

3. **Unknown URLs can become HTTP 200 soft 404 responses**
   - **File/line:** [public/.htaccess](/E:/personal/codetrios-preview/public/.htaccess:1), [src/App.jsx](/E:/personal/codetrios-preview/src/App.jsx:61)
   - **Problem:** `.htaccess` rewrites unmatched requests to `index.html`, which is typical for SPA deep-link support but does not itself distinguish real missing paths. A no-JavaScript unknown URL fetch returned HTTP 200 in the preview server.
   - **Fix:** Configure hosting to serve `/index.html` only for known application routes and return HTTP 404 for unknown routes. Preserve direct loading of all known deep links, preferably by prerendered route documents. A production-host status check is required because Apache behavior could not be verified locally.
   - **Priority:** P0

### P1

4. **One H1, body text, and internal links are not available in raw HTML**
   - **File/line:** [dist/index.html](/E:/personal/codetrios-preview/dist/index.html:87), [src/Components/Common/Layout.jsx](/E:/personal/codetrios-preview/src/Components/Common/Layout.jsx:7)
   - **Problem:** Raw HTML has no H1, body copy, or navigation anchors.
   - **Fix:** Prerender the layout and route content or add server-side rendering so crawlers receive semantic H1s and real internal links.
   - **Priority:** P1

5. **Contact page and utility routes have missing or inherited metadata**
   - **File/line:** [src/Components/Pages/ContactUs.jsx](/E:/personal/codetrios-preview/src/Components/Pages/ContactUs.jsx:7), [src/Components/Pages/ThankYou.jsx](/E:/personal/codetrios-preview/src/Components/Pages/ThankYou.jsx:1), [src/Components/Pages/404.jsx](/E:/personal/codetrios-preview/src/Components/Pages/404.jsx:1)
   - **Problem:** `/contact-us` does not call the `SEO` component. `/thank-you` and the client 404 page do not appear to set route metadata or noindex directives.
   - **Fix:** Add route-specific contact metadata and schema for `/contact-us`. Consider `noindex, follow` for `/thank-you` and ensure unknown URLs have a true 404 response; do not list either utility page in the sitemap.
   - **Priority:** P1

6. **Sitemap omits no public routes, but utility-route indexability should be explicit**
   - **File/line:** [public/sitemap.xml](/E:/personal/codetrios-preview/public/sitemap.xml:1)
   - **Problem:** The sitemap lists the homepage, all 11 service/detail/product/support routes, and core public pages. `/thank-you` is correctly omitted, but the source has no rendered metadata on that route to confirm noindex behavior.
   - **Fix:** Keep only indexable public URLs in the sitemap and explicitly noindex `/thank-you`; recheck after prerendering.
   - **Priority:** P1

7. **Home-page canonical is inherited on every route**
   - **File/line:** [dist/index.html](/E:/personal/codetrios-preview/dist/index.html:20), [src/Components/SEO/Seo.json](/E:/personal/codetrios-preview/src/Components/SEO/Seo.json:1)
   - **Problem:** Raw HTML canonical for every route is `https://www.codetrios.com/`. The route JSON defines better route canonicals, but it is not emitted server-side.
   - **Fix:** Emit the matching canonical from `Seo.json` for every route and add one consistent www + HTTPS redirect at hosting level if production currently permits non-www or HTTP.
   - **Priority:** P1

8. **Portfolio entries are project listings, not verified case studies**
   - **File/line:** [src/Components/Pages/Portfolios.jsx](/E:/personal/codetrios-preview/src/Components/Pages/Portfolios.jsx:13), [src/Components/Pages/Portfolios.jsx](/E:/personal/codetrios-preview/src/Components/Pages/Portfolios.jsx:98)
   - **Problem:** Visible entries have a title, category, and technology, but no stated client problem, work performed, measurable result, or project-specific timeline/role.
   - **Fix:** Add only documented case-study facts: problem, solution/work, technologies, result, and project period. Link to live work only if it is still owned or publicly authorized.
   - **Priority:** P1

9. **Service-page AEO completeness is inconsistent**
   - **File/line:** [src/Components/ServicesNew/AllServices/WebDesignService.jsx](/E:/personal/codetrios-preview/src/Components/ServicesNew/AllServices/WebDesignService.jsx:418), [src/Components/ServicesNew/AllServices/WebDevelopmentServices.jsx](/E:/personal/codetrios-preview/src/Components/ServicesNew/AllServices/WebDevelopmentServices.jsx:444)
   - **Problem:** Service pages include definitions and service types, but the requested typical timeline, explicit deliverables, and a clear who-it-is-for section are not consistently visible as a complete answer block. One FAQ area exists in some pages, but content coverage should be reviewed route by route.
   - **Fix:** Add concise visible sections for: who it is for, process, deliverables, technologies, typical timeline, and how to request a quote. Add real question headings only for questions supported by actual customer interaction and direct answers.
   - **Priority:** P1

10. **Organization schema lacks public address and telephone facts**
    - **File/line:** [src/Components/SEO/Entity/CodeTriosEntity.json](/E:/personal/codetrios-preview/src/Components/SEO/Entity/CodeTriosEntity.json:1), [src/Components/Common/Footer.jsx](/E:/personal/codetrios-preview/src/Components/Common/Footer.jsx:108)
    - **Problem:** The visible footer exposes email, phone, and a Faridabad address, but Organization JSON-LD only includes email in `contactPoint` and has no address or telephone. This can reduce entity consistency.
    - **Fix:** Add only verified `PostalAddress` and `telephone` values matching the visible footer/contact page. Do not add a public office or LocalBusiness type unless there is a real public office.
    - **Priority:** P1

11. **Contact metadata and LocalBusiness decision remain unverified**
    - **File/line:** [src/Components/Pages/ContactUs.jsx](/E:/personal/codetrios-preview/src/Components/Pages/ContactUs.jsx:20)
    - **Problem:** The route has visible email, phone, and address text, but no `SEO` or schema implementation. It could not be verified whether the Faridabad location is a public office rather than a mailing/registered address.
    - **Fix:** Add contact metadata and Organization `ContactPoint`; add `LocalBusiness` only if the owner confirms a real public office.
    - **Priority:** P1

12. **Missing image alt text on decorative/logo and contact imagery**
    - **File/line:** [src/Components/HomeRoute_V1/Contact.jsx](/E:/personal/codetrios-preview/src/Components/HomeRoute_V1/Contact.jsx:136), [src/Components/HomeRoute_V1/AnimationScreen/AnimatedHeroBackground.jsx](/E:/personal/codetrios-preview/src/Components/HomeRoute_V1/AnimationScreen/AnimatedHeroBackground.jsx:377)
    - **Problem:** Two `<img>` elements have no alt text. The animated logo may be decorative, but it should receive `alt=""` with `aria-hidden="true"` if decorative or a meaningful alt if informative. The contact image needs descriptive alt text or correct decorative markup.
    - **Fix:** Assign appropriate alt text or empty alt plus hidden semantics based on each image's function.
    - **Priority:** P1

### P2

13. **Core Web Vitals and payload risk**
    - **File/line:** [vite.config.js](/E:/personal/codetrios-preview/vite.config.js:14), [src/App.jsx](/E:/personal/codetrios-preview/src/App.jsx:3)
    - **Problem:** Lazy routes split JavaScript, but several routes and assets are heavy: the build emitted Bootstrap vendor CSS of about 230 KB and the technologies route chunk of about 68 KB; large JPEG/WebP assets and an 845 KB MP4 fallback are also present. Layout shift risk could not be measured from source alone.
    - **Fix:** Measure LCP, CLS, and INP on real production routes. Keep route chunks, provide width/height on all media, use modern responsive image sources, preload only genuinely critical assets, and defer the large process video until requested or near-viewport.
    - **Priority:** P2

14. **About-page factual depth may need verification**
    - **File/line:** [src/Components/AboutusNew/AboutUs.jsx](/E:/personal/codetrios-preview/src/Components/AboutusNew/AboutUs.jsx:182)
    - **Problem:** The page states more than 12 years of combined industry experience and names a Delhi NCR base, but it does not identify founders or individual team members.
    - **Fix:** Keep only claims the owner can substantiate. Add named founders/team members and verifiable experience only if supplied. Add exact, consistent public-office and company facts.
    - **Priority:** P2

15. **WWW/HTTPS redirect and cache behavior could not be validated from source**
    - **File/line:** [public/.htaccess](/E:/personal/codetrios-preview/public/.htaccess:1)
    - **Problem:** `.htaccess` sets caching and SPA rewrites, but it does not contain explicit HTTPS or www canonical redirects. Production DNS/TLS/redirect behavior was not accessible.
    - **Fix:** Verify and add server redirects as needed so all live variants resolve consistently to `https://www.codetrios.com/`; keep HTML cache short and hashed assets immutable.
    - **Priority:** P2

16. **Structured-data coverage exists in components, but raw output could not be validated**
    - **File/line:** [src/Components/SEO/Schema/SchemaGraph.jsx](/E:/personal/codetrios-preview/src/Components/SEO/Schema/SchemaGraph.jsx:70), [src/Components/SEO/Schema/OrganizationSchema.jsx](/E:/personal/codetrios-preview/src/Components/SEO/Schema/OrganizationSchema.jsx:1)
    - **Problem:** The app includes Organization, WebSite, WebPage, Service, Breadcrumb, FAQ, and Software schema components. However, they are client-rendered, so raw HTML has no JSON-LD and live schema syntax/rich-result testing could not be completed. Ratings/reviews were not found.
    - **Fix:** Emit valid, route-matched JSON-LD after prerendering/SSR. Keep FAQ schema limited to real visible FAQ content. Do not add ratings or review markup unless real, visible evidence is supplied.
    - **Priority:** P2

17. **Training-bot rules were not changed and should remain owner-controlled**
    - **File/line:** [public/robots.txt](/E:/personal/codetrios-preview/public/robots.txt:1)
    - **Problem:** `robots.txt` allows all user agents and provides no rules that block Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, or Claude-SearchBot.
    - **Fix:** No change is needed for search bots based on this audit. GPTBot, ClaudeBot, Google-Extended, and other training-crawler policy remain an owner decision and have not been changed.
    - **Priority:** P2

18. **`llms.txt` is present but optional**
    - **File/line:** [public/llms.txt](/E:/personal/codetrios-preview/public/llms.txt:1)
    - **Problem:** The file is present and consistently identifies the official domain and core services. It is optional for Google Search and cannot replace crawlable HTML or structured facts.
    - **Fix:** Keep it accurate after content changes; make crawlable HTML and entity consistency the priority.
    - **Priority:** P2

## 4. Content and business facts needed from the owner

Marking items below as `TODO: owner to provide` means no corresponding fact could be verified from source alone.

- `TODO: owner to provide` - Registered/legal company name, if different from CodeTrios.
- `TODO: owner to provide` - Confirmed public business address and whether it is a real public office.
- `TODO: owner to provide` - Confirmed public telephone number and whether `+91 8882309150` and `919311444685` are both current sales support numbers.
- `TODO: owner to provide` - Confirmed primary email and any additional sales/support emails.
- `TODO: owner to provide` - Named founders, leadership, and team-member profiles.
- `TODO: owner to provide` - Verifiable combined or individual team experience figures.
- `TODO: owner to provide` - Documented portfolio case-study facts for each project: client/organization name if authorized, problem, work performed, technologies, timeline, and measurable result.
- `TODO: owner to provide` - Typical timelines and any timelines that vary by package or scope for each service.
- `TODO: owner to provide` - Standard deliverables for each service page.
- `TODO: owner to provide` - Pricing or starting-price facts, if the owner wants prices stated.
- `TODO: owner to provide` - Current service areas beyond India, if they exist.
- `TODO: owner to provide` - Real customer FAQs from support/sales conversations.
- `TODO: owner to provide` - Real certifications, awards, partnerships, client counts, ratings, reviews, or statistics, if any.
- `TODO: owner to provide` - Whether the `/thank-you` page should be noindexed and omitted from internal sitemap/navigation discovery.
- `TODO: owner to provide` - Production hosting confirmation for HTTP/HTTPS/www redirects and real unknown-route 404 status.

No unverified ratings, reviews, awards, addresses, prices, statistics, or performance claims were added to this report.

## 5. Phase 2, step 1 implementation status

The findings above describe the Phase 1 audit baseline. Phase 2, step 1 has since addressed the requested rendering and metadata issues:

- P0 findings 1 and 2: the production build now prerenders route-specific HTML, including metadata, headings, body content, links, and JSON-LD.
- Findings 5 and 7: `/contact-us` now has route-specific metadata and schema; all prerendered pages use their own canonical. `/thank-you` has a description and remains `noindex, follow`.
- Build validation checks every public route for a unique title, matching canonical, H1, body text, internal link, and valid JSON-LD, and fails if required content is missing or unresolved Suspense output remains.
- Browser verification against the local route-mapping server confirmed all 19 public routes return HTTP 200 without trailing-slash changes and render their own title, canonical, H1, body text, links, and JSON-LD. No hydration-related console or page errors were observed. `/thank-you` was confirmed `noindex`.
- An unknown path returned HTTP 404 and rendered the 404 page rather than hydrating homepage content.
- `public/.htaccess` internally maps extensionless URLs to prerendered route documents and returns 404 for unknown paths. Its behavior has not been verified against the live Hostinger account.
