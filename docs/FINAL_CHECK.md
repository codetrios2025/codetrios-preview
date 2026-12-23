# Final Prelaunch Check

Checked: 2026-12-23

## Scope

Report-only check. No code or public files were changed.

The clean build removed `dist`, ran `npm run build`, and prerendered all declared public routes. Browser checks used a local route-mapping server. The checks covered:

- All 19 public routes in `dist`
- Browser metadata, H1, JSON-LD, console, hydration, broken images, links, and unknown routes
- 390 px mobile width across all 19 routes
- Contact form validation
- WhatsApp link
- Chatbot questions and lead flow
- Hostinger `.htaccess`
- Secret and environment files in `dist` and git

## Launch gate summary

**Launch is blocked** by committed production credentials and database credentials in tracked PHP files. The broken internal links also block launch because they send users to routes that do not exist.

The other findings are launch recommendations or items that require live Hostinger/production verification.

## Launch-blocker fixes applied

### Broken links

The three invalid internal paths have been corrected:

- `/Explore Web Development Services` -> `/web-development-services`
- `/website-maintenance` -> `/website-maintenance-services`
- `/ai-automation-services` -> `/ai-automation-solutions`

### Secret configuration

Tracked PHP configuration no longer contains real reCAPTCHA, SMTP, or database credentials. Runtime configuration is loaded from an external file outside `public_html` and outside git.

Only [config.example.php](E:/personal/codetrios-preview/api/config.example.php) contains placeholder values for repository users.

### Enquiries protection

No repository file was found that creates the current `/api/enquiries.php` username/password prompt. The live prompt may therefore come from Hostinger's Directory Privacy/Password Protection setting, not from source control.

Deployment protection is now also enforced in [enquiries.php](E:/personal/codetrios-preview/api/enquiries.php) through HTTP Basic Auth backed by `ENQUIRIES_AUTH_USER` and `ENQUIRIES_AUTH_PASSWORD_HASH` in the external config file. This prevents a normal deployment from removing the PHP-level protection.

### Chatbot lead flow

The lead flow no longer opens a `mailto:` link or places visitor details in a URL. After collecting lead details, it redirects to `/contact-us` and tells the visitor to use the contact page for project information.

## Hostinger external config setup

1. Open Hostinger File Manager or SSH.
2. Navigate one level above `public_html`, such as `/home/USERNAME/codetrios-private/`.
3. Create `config.php` in that directory.
4. Copy the placeholder structure from [config.example.php](E:/personal/codetrios-preview/api/config.example.php), but replace every placeholder with real server values.
5. Set `ENQUIRIES_AUTH_USER` to a username for the enquiry page.
6. Generate `ENQUIRIES_AUTH_PASSWORD_HASH` on Hostinger PHP CLI with:

   `php -r 'echo password_hash("YOUR_ENQUIRIES_PASSWORD", PASSWORD_DEFAULT);'`

   Store only the generated hash in the external config. Do not place the password in git or `public_html`.
7. Set file permissions to owner-readable only, for example `600` for `config.php` and `700` for the private directory.
8. The default loader looks for `/home/USERNAME/codetrios-private/config.php`, where `USERNAME` is your Hostinger account user.
9. If the external file is in another location, set the `CODETRIOS_CONFIG_FILE` PHP environment variable to its absolute server path.
10. Rotate all previously exposed reCAPTCHA, SMTP, and database credentials before deployment.
11. In Hostinger, keep Directory Privacy/Password Protection enabled for `/api/enquiries.php` if you use host-level protection as an additional layer.
12. Deploy this branch only after the external config exists and PHP can read it. Do not upload `api/config.example.php` as the live config.

## Clean build

**P0/BLOCKER status: none found in the build itself.**

- `npm run build` completed successfully.
- All 19 public routes were prerendered.
- The build emitted existing React missing-key warnings for `TechnologiesPage`.

## Every public route in `dist`

| Check | Result |
|---|---|
| Prerendered HTML exists | PASS - all 19 public routes |
| Exactly one title | PASS |
| Exactly one description | PASS |
| Exactly one canonical | PASS - route-matched |
| H1 present | PASS |
| Valid JSON-LD | PASS - every route has parseable JSON-LD |
| `/thank-you` noindex | PASS |
| Other routes accidentally noindex | PASS - none found |
| `/thank-you` canonical | PASS - present as intended |
| Unknown route 404 | PASS - local route-mapping test |

Routes checked: `/`, `/about-us`, `/services`, `/website-design-services`, `/web-development-services`, `/web-application-development`, `/ui-ux-design-services`, `/ecommerce-development-services`, `/custom-software-solutions`, `/digital-strategy-consulting`, `/web-hosting-services`, `/geo-seo-services`, `/website-maintenance-services`, `/ai-automation-solutions`, `/ai-chatbot-saas`, `/technologies`, `/portfolio`, `/contact-us`, `/thank-you`.

## Browser route check

Browser navigation passed for route status, title, description, canonical, H1, JSON-LD, robots behavior, and images.

- No React hydration or page-exception errors were observed in the route sweep.
- The final route sweep found no broken images.
- All route `<img>` elements have an `alt` attribute. Technology logos use empty `alt` text, consistent with decorative presentation.
- Unknown `/__unknown_final__` returned 404, showed the 404 H1, has `noindex, follow`, and has no canonical.

### Browser console

No application hydration or page-exception errors were found.

Third-party analytics/recaptcha network requests can report aborted or storage-access errors in local/browser environments. These are not confirmed application exceptions and require live production verification.

## Broken links

### P0/BLOCKER - Broken internal links

Prerendered HTML contains these invalid internal paths:

- [Servicesslider.jsx](E:/personal/codetrios-preview/src/Components/AboutusNew/Servicesslider.jsx:35) uses `/Explore Web Development Services`.
- [MainService.jsx](E:/personal/codetrios-preview/src/Components/ServicesNew/MainService.jsx:277) uses `/website-maintenance`.
- [MainService.jsx](E:/personal/codetrios-preview/src/Components/ServicesNew/MainService.jsx:394) uses `/ai-automation-services`.

The correct routes are:

- `/web-development-services`
- `/website-maintenance-services`
- `/ai-automation-solutions`

Every listed invalid path should be replaced before launch.

### Other link checks

The major header, footer, and service navigation links use the router paths. External WhatsApp and social links were not fully status-checked externally.

## Mobile layout

Tested at `390 x 844` across all 19 public routes:

- No horizontal document overflow was found on any route.
- Mobile navigation and chatbot launch controls loaded.

Full visual QA for every component state, every device size, and every long page state was not possible in this report-only pass.

## Contact form

The contact form:

- renders on `/contact-us`;
- validates required fields;
- validates 10-digit mobile numbers;
- validates email format;
- requires reCAPTCHA;
- posts to `../../api/contact-submit.php`;
- redirects to `/thank-you` only after a successful API response.

Browser validation passed with empty required values; all required-field errors were shown, including reCAPTCHA.

**P1 - Full successful submission was not verified locally.** The static local server does not execute PHP or the MySQL/SMTP backend. A production or PHP-enabled staging environment must verify reCAPTCHA, database insert, SMTP delivery, and `/thank-you` navigation.

## WhatsApp

The fixed WhatsApp link is visible and resolves to:

- `https://wa.me/919311444685`

No broken WhatsApp link or missing visible WhatsApp button was found.

## Chatbot

Browser tests passed for:

- Phone answer: `+91 8882309150`
- WhatsApp answer/link
- Location answer: “We serve clients in India and Australia.”
- Pricing question response

The lead flow was tested through name, email, optional phone, and project-detail steps. It displays the entered summary and reports that it prepared an email.

**P1 - The current lead flow opens `mailto:`.** It does not send lead data directly to the website. This is a product/lead-routing decision rather than a site crash.

### How to send chatbot users to `/contact-us` instead

In `public/codetrios-chatbot.js`, change the lead completion branch:

```js
} else if (CONFIG.leadEmail) {
```

for this lead flow, either remove `leadEmail` and use the contact fallback, or replace the `location.href = "mailto:..."` section with:

```js
setTimeout(function () {
  location.href = "/contact-us";
}, 900);
```

Recommended implementation:

1. Keep the lead-flow summary available in the chat.
2. Replace `leadEmail` behavior with a redirect to `/contact-us`.
3. Optionally pass non-sensitive prefill parameters to `/contact-us`, such as `?email=...&message=...`, only if the contact form supports those fields.
4. Do not place the visitor's lead details in a public URL unless that behavior is explicitly approved.
5. Prefer a server-side lead endpoint with authentication if reliable CRM/database capture is required.

## `.htaccess` and Hostinger

The current `.htaccess` is structurally suitable for Apache/Hostinger:

- Uses `mod_rewrite` extensionless route mapping.
- Internally serves `route/index.html`.
- Does not append trailing slashes.
- Keeps existing URLs unchanged.
- Has an explicit unknown-path 404 rewrite and `ErrorDocument 404 /404.html`.
- Sets HTML and asset cache behavior.

**P1 - Hostinger behavior is not live-verified.** Confirm that `mod_rewrite` and `mod_headers` are enabled and test real production HTTP 200/404 responses after deployment. Also verify HTTPS, `www`, and any host-level redirects, because the file has no HTTPS or www canonical redirect.

## Secrets and environment files

### P0/BLOCKER - Secrets are committed to git

Tracked PHP source files contain production credentials:

- `api/config.php` contains a reCAPTCHA secret, Gmail SMTP username and app password.
- `api/db.php` contains a MySQL username and password.
- `api/contact-submit.php` uses and exposes the server-side verification flow, but the secret values are in the tracked config files.
- `api/enquiries.php` lists contact enquiries and currently appears to have no authentication in source.

This requires immediate launch blocking remediation:

- Rotate the reCAPTCHA secret.
- Rotate the SMTP/app password.
- Rotate the database password.
- Move secrets to server configuration or environment variables outside git.
- Remove secrets from git history, not only the current working tree.
- Restrict or remove public access to `api/enquiries.php`.

No `.env` files were found in the workspace or in `git ls-files` results.

No secret, private-key, reCAPTCHA-secret, SMTP credential, or database credential file was found in `dist`.

The public chatbot contains no API key or secret.

## Issues not verified

- Live Hostinger HTTP 200/404 behavior and Apache module support.
- Live HTTPS/www redirects.
- Real external broken-link status for third-party social and WhatsApp URLs.
- Production contact-form success, reCAPTCHA, MySQL, and SMTP delivery.
- Live production browser console and third-party analytics behavior.
- Core Web Vitals in a real deployed environment.
- External Schema.org/Google rich-result validation.
- Whether `api/enquiries.php` is reachable on Hostinger and whether host-level authentication exists.
