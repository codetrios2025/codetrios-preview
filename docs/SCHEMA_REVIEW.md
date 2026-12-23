# SEO and Structured Data Review

Reviewed: 2026-12-23

## Scope and method

- Reviewed every file under `src/Components/SEO/`, including `Entity/` and `Schema/` (15 files).
- Traced imports, component usage, and structured-data props in the route components under `src/Components/`.
- Parsed JSON-LD from all 19 declared public route documents in `dist`.
- Compared root-level schema identifiers and selected structured-data claims with visible prerendered text and source content.

No source code was changed.

## Prerendered HTML checks

Each of the 19 declared public routes has exactly one `<title>`, one description meta tag, and one canonical link. Every route has at least one JSON-LD script, and all 19 sets of JSON-LD parsed as valid JSON. No duplicate root-level `@id` values were found within any route document.

| Route group | Routes | JSON-LD types |
|---|---:|---|
| Home | 1 | Organization, WebSite, WebPage, Service |
| About, services landing, portfolio, contact | 4 | Organization, WebSite, WebPage, BreadcrumbList |
| Service detail pages | 11 | Organization, WebSite, WebPage, Service, BreadcrumbList, FAQPage |
| AI Chatbot SaaS | 1 | Organization, WebSite, WebPage, SoftwareApplication, BreadcrumbList, FAQPage |
| Technologies | 1 | Organization, WebSite, WebPage, BreadcrumbList, ItemList |
| Thank-you | 1 | Organization, WebSite, WebPage |

`dist/404.html` is a separate error document, not one of the 19 declared public routes. It has one title, but **no description, canonical, or JSON-LD**. That is a gap if the requested cardinality applies to this error document too. A 404 should not be given the homepage canonical; decide whether it is intentionally exempt or provide a suitable error-page policy while retaining HTTP 404 and `noindex`.

The JSON checks establish parseable JSON-LD syntax, not full conformance to every Schema.org type/property or search-engine rich-result eligibility. No live Hostinger response, Google Rich Results Test, or Schema.org Validator check was performed.

## Findings by file

Priorities: **P1** = correct or verify before relying on the claim; **P2** = improve consistency/coverage; **P3** = cleanup or low-impact SEO hygiene.

### `src/Components/SEO/websiteMeta.jsx`

- **Use:** Rendered by the 18 routes with an SEO entry; `/thank-you` uses its own `Helmet` metadata, and the wildcard 404 does not use this component.
- **Errors / duplicates:** Current prerendered public routes have one title, description, and canonical each. The component returns `null` for an unknown `page` key, so a future route can silently lose its metadata; the prerender build currently guards the generated required fields.
- **Facts / conflicts:** Combines the independent `Seo.json` and `SchemaGraph` descriptions. Those descriptions differ on 15 of 19 routes; see `WebPageSchema.jsx`.
- **Fix:** Keep the build-time route guard and use one source of truth for page metadata and WebPage descriptions (**P2**). The static-seo cleanup effect is consistent with the current template and generated output.

### `src/Components/SEO/Seo.json`

- **Use:** Metadata source for `websiteMeta.jsx`; its 18 entries cover the indexable routes. Thank-you metadata is defined in `Pages/ThankYou.jsx` instead.
- **Errors / duplicates:** No missing entry was found for the 18 SEO-driven routes. The generated documents contain one title, description, and canonical each.
- **Facts / conflicts:** Route descriptions are separately authored from `SchemaGraph` descriptions and diverge on 15 routes. This is copy/metadata drift, not invalid JSON-LD.
- **Fix:** Share or deliberately reconcile the page descriptions with `WebPageSchema` data (**P2**).

### `src/Components/SEO/GeoKeywords.json`

- **Use:** Read by `websiteMeta.jsx`; only `pages[page]` is consumed to build the `<meta name="keywords">` value. The top-level `primary`, `aiSearch`, `geo`, `llmo`, `india`, and `brand` arrays are not consumed.
- **Errors / duplicates:** No schema is emitted from this file. Repeated terms are deduplicated by `websiteMeta.jsx`.
- **Facts / conflicts:** The keyword lists are not visible page content and do not substantiate service or geographic claims. Meta keywords are not a substitute for on-page content or structured data.
- **Fix:** Remove unused keyword groups or document their intended use; prioritize matching visible copy rather than expanding keyword metadata (**P3**).

### `src/Components/SEO/HomeServiceSchema.jsx`

- **Use:** Rendered only on the homepage alongside `SchemaGraph`; creates one `Service` node with ID `https://www.codetrios.com/#services`.
- **Errors / duplicates:** No duplicate root-level Service node or duplicate `@id` was found on the homepage. Its provider correctly references the Organization node.
- **Facts / conflicts:** `areaServed` names India, the United States, United Kingdom, Canada, Australia, and the United Arab Emirates. The visible site says India and, on the About page, “India and beyond,” but does not name these five additional countries. The Organization entity says India. This is not a strict logical contradiction, but the named markets are not substantiated by visible content.
- **Fix:** Confirm the actual service areas with the owner and remove unverified countries or state the verified coverage visibly (**P1**).

### `src/Components/SEO/Entity/CodeTriosEntity.json`

- **Use:** Imported by `Schema/OrganizationSchema.jsx` and emitted on every declared public route.
- **Errors / duplicates:** The Organization node appears once per route. `sameAs` social URLs and the sales email match the links/contact information reviewed in the footer and contact page.
- **Facts / conflicts:** The logo URL is `https://www.codetrios.com/codetrios_logo.webp`, but no such file exists at the public or `dist` root; the built logo is under `dist/assets/` with a hashed filename. The entity also omits the visible telephone and address.
- **Fix:** Point `logo.url` and `contentUrl` at a real, stable public asset (**P1**). Add telephone and postal-address properties only from confirmed public business facts; the page currently displays `+91 8882309150` and a Faridabad address (**P2**).

### `src/Components/SEO/Entity/ServiceEntities.json`

- **Use:** Unused; no import or reference was found.
- **Errors / duplicates:** The file is zero bytes, so it is not valid JSON if later imported. It emits no schema in `dist`.
- **Facts / conflicts:** None; no entity data is present.
- **Fix:** Remove the unused file or populate it with valid, maintained JSON before any consumer is added (**P2**).

### `src/Components/SEO/Schema/SchemaGraph.jsx`

- **Use:** Orchestrates schema for all 19 declared public routes, including global Organization and WebSite nodes, plus page-specific schemas.
- **Errors / duplicates:** All expected current calls produced parseable JSON-LD. Each route has only one root Organization and WebSite node; no duplicate root identifiers were found. `pageType` controls Service/Software output, while WebPage remains the default WebPage type.
- **Facts / conflicts:** WebPage descriptions are passed separately from `Seo.json`; there are 15 exact description mismatches against the route’s description meta tag. Breadcrumb data is also supplied here, but a separate visible breadcrumb renderer was not found in the route components.
- **Fix:** Consolidate route metadata, and render visible breadcrumb navigation or omit the BreadcrumbList markup (**P2**).

### `src/Components/SEO/Schema/OrganizationSchema.jsx`

- **Use:** Used by `SchemaGraph` on every declared public route; emits `CodeTriosEntity.json` as JSON-LD.
- **Errors / duplicates:** One Organization node per route; no duplicate root-level node. The principal issue is the broken logo URL and incomplete contact facts described under `CodeTriosEntity.json`.
- **Facts / conflicts:** The email and India service area agree with visible content; phone and address are absent from this schema despite appearing on the site.
- **Fix:** Correct the shared entity data as described above (**P1** logo; **P2** verified contact properties).

### `src/Components/SEO/Schema/WebsiteSchema.jsx`

- **Use:** Used by `SchemaGraph` on every declared public route.
- **Errors / duplicates:** One WebSite node per route; publisher points to the Organization ID. No duplicate root ID or conflicting WebSite node was found.
- **Facts / conflicts:** The site name, domain, language, and general service summary are consistent with the visible site.
- **Fix:** No required correction found. Keep the WebSite identity stable and avoid adding duplicate site-level nodes (**P3** maintenance).

### `src/Components/SEO/Schema/WebPageSchema.jsx`

- **Use:** Used by `SchemaGraph` when page name, description, and URL are supplied; present on all 19 public routes.
- **Errors / duplicates:** Valid JSON-LD and unique route-specific `@id` values were found. `about` and other non-service `pageType` values do not change the default `WebPage` type; this is valid but means the component’s `type` option is not currently exposed through `SchemaGraph`.
- **Facts / conflicts:** The WebPage `description` differs from the HTML description meta tag on **15 of 19** routes. Several WebPage `name` values also differ from the document title; these appear to be page-heading variants rather than duplicate nodes.
- **Fix:** Use the same page description in metadata and JSON-LD, and either align names with the page’s visible heading/title or intentionally maintain the distinction (**P2**).

### `src/Components/SEO/Schema/ServiceSchema.jsx`

- **Use:** Used through `SchemaGraph` on the 11 service-detail routes; emits one Service node on each.
- **Errors / duplicates:** Required fields are guarded; output is parseable and no duplicate root Service node was found on these routes.
- **Facts / conflicts:** `areaServed` defaults to India for every service. That generally agrees with the company’s visible India coverage, though the exact scope should be confirmed for each service. The default may overstate a service’s reach if coverage differs.
- **Fix:** Confirm India is accurate for all 11 service offerings; pass route-specific coverage if it is not universal (**P2**).

### `src/Components/SEO/Schema/SoftwareSchema.jsx`

- **Use:** Used only for `/ai-chatbot-saas` through `SchemaGraph`.
- **Errors / duplicates:** One valid `SoftwareApplication` node appears. Its nested publisher repeats the Organization’s name and URL with the same `@id`; JSON-LD consumers can merge this with the Organization node, and no conflicting values were found.
- **Facts / conflicts:** Product name, platform URL, web operating system, and business-application category are consistent with the chatbot page. No unsupported price, rating, or review is marked up.
- **Fix:** Optionally give the software node a stable `@id` and use an `@id`-only publisher reference to reduce duplicated entity properties (**P3**).

### `src/Components/SEO/Schema/BreadcrumbSchema.jsx`

- **Use:** Used through `SchemaGraph` on 17 routes: all except home and thank-you.
- **Errors / duplicates:** BreadcrumbList JSON-LD parses and has no duplicate root identifier. Items are filtered by name, but a named item without a URL is still emitted without an `item`.
- **Facts / conflicts:** The route props provide breadcrumb trails, but source search found no separate visible breadcrumb navigation renderer; the trails appear to be schema-only.
- **Fix:** Ensure every item has a valid URL and render the same trail visibly, or omit breadcrumb markup when no visible trail exists (**P2**).

### `src/Components/SEO/Schema/FAQSchema.jsx`

- **Use:** Used for service detail pages and the AI Chatbot page when `faqs` is passed to `SchemaGraph`. The service and chatbot pages render the corresponding FAQ arrays in their visible FAQ sections.
- **Errors / duplicates:** Output is valid JSON-LD; each route has one FAQPage node. Empty or incomplete FAQ entries are filtered.
- **Facts / conflicts:** The emitted questions and answers come from the same arrays used for the rendered FAQ sections. Other pages can have visible FAQs without emitting FAQ schema; this is an omission, not a false claim.
- **Fix:** Keep schema sourced from the visible FAQ data and do not add hidden or unverified answers (**P2**, only if FAQ markup is intentionally expanded).

### `src/Components/SEO/Schema/ItemListSchema.jsx`

- **Use:** Used only on `/technologies` for a 39-item technology list.
- **Errors / duplicates:** JSON-LD parses, and the list has no duplicate root identifier.
- **Facts / conflicts:** The prerendered visible text does not contain **React Native** or **REST APIs**, even though both are included as technologies “used by CodeTrios.” The other 37 item names were found in the visible HTML.
- **Fix:** Verify those two claims and either add them to visible technology content or remove them from the ItemList (**P1**).

## Prioritized fixes

1. **P1 — Fix the Organization logo URL** so it resolves to an asset actually deployed at the referenced URL.
2. **P1 — Verify the five international service-area claims** in `HomeServiceSchema`; remove any unconfirmed country.
3. **P1 — Reconcile the Technologies ItemList** with visible content, especially React Native and REST APIs.
4. **P2 — Decide and document the 404 metadata/schema policy.** `dist/404.html` currently has a title only; preserve its real 404 status and do not canonicalize it to the homepage.
5. **P2 — Keep WebPage descriptions aligned with `<meta name="description">`** and use one maintained source for both.
6. **P2 — Make breadcrumb data visible or remove schema-only breadcrumb trails.**
7. **P2 — Add verified public phone/address fields** to the Organization entity and confirm the India `areaServed` default is correct for every Service.
8. **P2/P3 — Remove the empty unused ServiceEntities file and unused keyword groups;** keep Software publisher data normalized if convenient.

## Checks not verified

- No live Hostinger or production-domain response was checked; only local `dist` files were inspected.
- JSON-LD was parsed as JSON and checked for route-level metadata counts and duplicate root IDs, but was not submitted to an external Schema.org or Google validator.
- Named international service areas and the organization’s correct public logo URL should be confirmed with the site owner before treating the replacement facts as authoritative.

## Follow-up fixes and verification

The requested follow-up changes were implemented and verified:

- Organization logo now uses the stable public file `public/codetrios_logo.svg`; the Organization entity includes the two supplied telephone numbers and only the address fields shown in the footer.
- The homepage Service and Organization schemas list India and Australia only, reflecting the confirmed Australia client work; the visible About page states this coverage.
- React Native and REST APIs now appear in visible Technologies-page copy, in addition to the ItemList.
- WebPage descriptions now resolve from `Seo.json`, the same source as the route description metadata. Thank-you metadata was added there as well; its `noindex, follow` directive remains.
- The prerendered 404 document has `noindex, follow` and no canonical. An unknown local route returned HTTP 404 and showed the 404 content rather than homepage content.
- `npm run build` passed. A post-build check and browser run verified all 19 public routes, including route-specific title, description, canonical, H1, body text, internal link, and JSON-LD. No hydration or page errors were observed.

The separate 404 document still has no description or JSON-LD; these were not added because they were outside the requested follow-up. Live Hostinger behavior and external Schema.org/rich-result validation remain unverified. The build emitted existing missing-React-key warnings from `TechnologiesPage`.
