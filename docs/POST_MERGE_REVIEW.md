# Post-Merge Review

**Review date:** 2026-12-23
**Reviewed revision:** `origin/main` at `4357f35`
**Result:** **Launch blocked pending the P0 findings below.**

## Scope and review method

The local `main` checkout was at `f46dfcf`, one commit behind `origin/main`. The latest remote-tracking `origin/main` revision was reviewed and built in an isolated worktree so the existing checkout and its pre-existing uncommitted change to [Footer.jsx](../src/Components/Common/Footer.jsx) were not overwritten. The report itself is the only requested workspace change.

Ran a clean `npm run build` on that revision, checked each generated route document, and used `npm run preview` for direct loads, refreshes, client navigation, mobile layout, form validation, and 404 behavior. Preview tests used the extensionless URLs used by the site.

## Executive summary and launch gate

| Priority | Finding | Launch impact |
|---|---|---|
| **P0** | Contact form posts to `/api/submit-contact.php`, but the repository contains `api/contact-submit.php` and no `api/submit-contact.php`. | Submission is likely to fail unless a separate, untracked production endpoint exists. Verify or correct before launch. |
| **P0** | A reachable historical commit contains literal credentials in `api/config.php`. | Rotate the previously exposed credentials. Current-tip cleanup does not remove historical exposure. |
| **P1** | The chatbot mount is commented out and the remaining external widget returns 403 (“Service inactive or expired”) in preview. | Preview has zero chatbot launch icons. Confirm and restore a working single provider before launch if the chatbot is required. |
| **P1** | Two WhatsApp links are rendered on every route: a header link and the fixed support button. | Two are visible on desktop at the top of a page; only the fixed button is visible at the tested mobile width. This fails a strict one-button requirement. |
| **P1** | `vite preview` serves the home document as View Source for all 18 valid non-home extensionless routes. | Generated route files are correct. Hostinger’s rewrite appears designed to select them, but the live hosting behavior was not verified. |
| **P2** | Build emits repeated missing-React-key warnings from `TechnologiesPage`. | Build succeeds; warning is not a launch blocker by itself. |

## 1. Merge integrity

- The SEO branch tip (`5232c1f`) is an ancestor of the reviewed `origin/main` revision. Its commits remain in the merged history.
- No merge conflict start/end markers were found in the reviewed tree.
- The custom prerender script, route metadata/schema, route definitions, and Hostinger rewrite configuration remain present. The clean build successfully prerendered all 19 public routes.
- The current tree differs from the SEO branch in later main-branch edits, including edits to [App.jsx](../src/App.jsx), [Footer.jsx](../src/Components/Common/Footer.jsx), and [Contact.jsx](../src/Components/HomeRoute_V1/Contact.jsx). These later edits compile, but they introduce the chatbot and contact-form findings in this report.

**Conclusion:** No SEO-branch commit was lost from history. The current tree builds and retains route prerendering, but post-merge edits have changed chatbot and contact-form behavior.

## 2. Clean build and generated route documents

`npm run build` **passed** on the clean isolated copy of `origin/main`. It generated all 19 route documents and `dist/404.html`. It emitted repeated React missing-key warnings attributed to `TechnologiesPage`.

Every generated route document was checked for:

- exactly one non-empty title;
- exactly one description;
- exactly one canonical whose path matches that route;
- exactly one H1 and visible paragraph/body text;
- one or more JSON-LD script blocks, all parseable as JSON.

**Result: PASS for all 19 routes.** Route-specific metadata and page content are present in `dist/<route>/index.html`; schema block counts vary by route.

Routes checked:

`/`, `/about-us`, `/services`, `/website-design-services`, `/web-development-services`, `/web-application-development`, `/ui-ux-design-services`, `/ecommerce-development-services`, `/custom-software-solutions`, `/digital-strategy-consulting`, `/web-hosting-services`, `/geo-seo-services`, `/website-maintenance-services`, `/ai-automation-solutions`, `/ai-chatbot-saas`, `/technologies`, `/portfolio`, `/contact-us`, `/thank-you`.

`/thank-you` has its expected `noindex` directive. `dist/404.html` has one title, one H1, `noindex, follow`, and no canonical.

## 3. View Source behavior and Hostinger impact

In the production preview, a direct request to each extensionless non-home route (the 18 paths above other than `/`) returned the home-page HTML source: the home title and home H1 appeared in View Source. The browser then rendered the requested route client-side, so the visible page and its runtime title were route-specific even though the original response source was not.

The same preview served the correct route document when requested with a trailing slash (for example, `/about-us/`) or the explicit file path (`/about-us/index.html`). This points to Vite preview’s SPA/history fallback handling extensionless requests; it does not use `public/.htaccess`.

The reviewed [.htaccess](../public/.htaccess) maps an extensionless request to `<route>/index.html` when that file exists, without redirecting or adding a trailing slash. It also maps unknown paths to the 404 document. Therefore, **Hostinger should serve route-specific source if Apache applies this `.htaccess` and `mod_rewrite` is available**. This was not verified on Hostinger or a PHP/Apache staging site; test direct HTTP 200 responses and View Source for representative routes before launch.

Unknown paths on Vite preview returned HTTP 200 with the home HTML, then rendered the React not-found page with the home robots directive. This is a preview fallback/soft-404 result. The generated `404.html` itself is correctly `noindex` and has no canonical; Hostinger’s actual unknown-path status and error document remain to be verified.

## 4. Browser route, link, image, console, and mobile checks

- **Direct load and refresh:** all 19 public routes rendered their own title and H1 in the browser after the app loaded; refresh was tested on each route.
- **Client navigation:** navigation to `/about-us`, `/portfolio`, and `/contact-us` updated the page successfully.
- **Internal links:** no unknown same-site route targets were found in the route sweep. External destinations were not exhaustively status-checked.
- **Images:** no broken loaded `<img>` elements were found in the route sweep. This does not constitute a manual visual inspection of every below-the-fold image at every viewport.
- **Mobile:** at 390 × 844, no horizontal document overflow was found on any of the 19 routes.
- **Application errors:** no React page exceptions or hydration errors were observed during the route sweep. The external chatbot request failed with HTTP 403 and logged that its service was inactive/expired. Local browser restrictions also produced third-party reCAPTCHA storage-access errors and analytics request failures; those are not React hydration errors.

## 5. Chatbot, WhatsApp, contact form, and 404

### Chatbot — P1

In [App.jsx](../src/App.jsx), the `<Chatbot />` mount is commented out. [Footer.jsx](../src/Components/Common/Footer.jsx) instead injects `https://chatbot.codetrios.com/widget.js` on every page. The preview received HTTP 403 from that provider (“Service inactive or expired”) and showed **zero chatbot launch icons**. [codetrios-chatbot.js](../public/codetrios-chatbot.js) is present in the build but is not loaded by the current app integration.

The footer embed also puts a client-side `data-api-key` attribute into all 19 prerendered HTML documents. Its privileges and whether the provider intends it to be a public client key could not be verified. Confirm with the provider; treat it as a credential until its exposure model is confirmed.

### WhatsApp — P1 against the one-button requirement

Every route renders two links to WhatsApp: “Chat on WhatsApp” in the header ([Header.jsx](../src/Components/Common/Header.jsx)) and the fixed “WhatsApp Support Chat” button ([WhatsAppButton.jsx](../src/Components/Common/WhatsAppButton.jsx), mounted in [App.jsx](../src/App.jsx)). Both are visible on desktop at the top of the page. At 390 px, the header link is hidden and only the fixed button is visible.

### Contact form — P0

Clicking Submit with an empty form displayed all seven expected validation errors: first name, last name, company, mobile, email, requirement, and CAPTCHA.

The frontend in [Contact.jsx](../src/Components/HomeRoute_V1/Contact.jsx) posts to `https://www.codetrios.com/api/submit-contact.php`. The tracked API contains [contact-submit.php](../api/contact-submit.php); `api/submit-contact.php` is absent. This path mismatch is a likely successful-submission blocker unless the differently named endpoint is provisioned outside this repository. A successful submission was not tested because the preview does not execute the PHP backend or provide a valid CAPTCHA/server configuration.

### 404

The generated `dist/404.html` is correctly noindex, has an H1, and has no canonical. On Vite preview an unknown URL receives HTTP 200 from the SPA fallback, although React renders the not-found H1. The `.htaccess` rule is intended to return a real 404 with `ErrorDocument 404 /404.html`; live HTTP status behavior was not verified.

## 6. Secrets and environment files

- No `.env`, private-key, or credential-named files are tracked in the current `origin/main` tree.
- The current [config.php](../api/config.php) is an external-config loader; [config.example.php](../api/config.example.php) uses placeholders. No likely server-side secret patterns or sensitive-named files were found in `dist`.
- **Historical exposure remains:** a reachable commit (`540a181`, [api/config.php](../api/config.php)) contains literal credential assignments. Values are intentionally omitted from this report. Rotate all credentials previously exposed there. The current tip’s loader does not make old Git objects inaccessible.
- The third-party chatbot’s client-side API-key attribute is present in every generated page. Its status as public configuration versus a privileged secret is unverified.

## 7. Items not verified

- Hostinger/Apache production behavior, including the `.htaccess` route rewrite, unknown-route HTTP 404, and whether `mod_rewrite` is enabled.
- Whether a separate production `api/submit-contact.php` exists outside the tracked repository; successful CAPTCHA, PHP, database, SMTP, and email delivery.
- Whether the external chatbot service is active in production and whether its client-side key is intended to be public.
- Availability of all external links and complete visual QA across every device size and page state.

**No application code was changed as part of this review.**
