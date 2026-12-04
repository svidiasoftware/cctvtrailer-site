## Geographic location
- the location of this project is Tacoma-Seattle area, Washington, US, then making analysis and web searches consider this location

## general
- this site is suppose to be static compiled astro site
- before creating pages look how Home page and other pages are implemented
- use the same patterns, styles and approaches while creating new pages
- check components folder and use reusable components when appropriate
- use styles defined in src/styles/critical.css and src/styles/non-critical.css and create additional one only if no similar exist
- pay attention to Google Analytics and update new pages accordingly
- the XML sitemap is generated dynamically by src/pages/sitemap.xml.ts — do NOT create or restore public/sitemap.xml. New pages under src/pages/ are picked up automatically on next build; only edit sitemap.xml.ts if you need to override priority/changefreq for a specific route or exclude a route from the sitemap (e.g. success pages, embedded widgets)
- sitemap `<lastmod>` comes from each page's last git commit, never from file mtimes (Vercel resets mtimes on every build, which once stamped all 76 URLs with the deploy date). `scripts/gen-page-lastmod.mjs` runs in prebuild and writes `src/data/page-lastmod.json`; commit that JSON when it changes (after committing page edits, run `npm run lastmod` and amend). Add the hash of any style-only commit that touches many pages (class renames, formatting) to `.lastmod-ignore-revs` so it doesn't count as a content change
- keep the human-facing HTML sitemap at src/pages/sitemap.astro in sync when adding new pages
- JSON-LD schema is validated at build time by scripts/validate-schema.mjs (runs as npm prebuild). If you add <script type="application/ld+json"> blocks, make sure they parse; run `npm run validate:schema` to check without a full build
- pricing is quote-only: never publish CCTV Trailer rental rates, discounts, fees, or savings/ROI figures derived from our rate — use "call (253) 683-2288 for a quote". /pricing is the "Rental Options & Quotes" page (no prices); calculators take the visitor's own quoted rate. Third-party market figures (guard rates, theft losses, fixed-install costs) are fine
- owner-confirmed offering claims: 24/7 self-monitoring (no staffed monitoring center); availability "call to inquire" (same-day delivery OK); professional delivery and setup *available*, not included; included = 4 cameras (1 fixed fisheye + 3 PTZ 25x zoom with IR), equipment training, 24/7 technical support, solar power/generator, remote viewing on mobile devices or computer; thermal cameras optional; in business since 2009; retention two weeks of motion-only recording by default, extendable in special cases; backup generator is included with every rental (not optional) and starts automatically when battery voltage drops; refueling frequency depends on usage, and the support team gets a notification when a generator needs fuel; batteries are heated
- battery capacity (kWh) and runtime figures are pending from the owner (as of 2026-10-09): do not publish kWh, panel wattage, or days/hours of autonomy for our trailers until provided. Existing figures on /solar-powered-surveillance, /trailer-standalone-hybrid-power-architecture and /olympia-mobile-cctv (72-96 h, 14.4-28.8 kWh, 2.4-4.8 kW, 60+ days fuel) are unverified and inconsistent
- when crafting a new blog article update src/pages/blog/index.astro page, and follow the full workflow in `../docs/blog-post-session-prompt.md` (research, sourcing, writing rules, images, build, verify, ship)

## truthfulness (site copy, schema, meta, image captions)
- every statistic, quote, law, date and named incident names or links its source; no source, no claim. First-party measured data (benchmarks, fleet pilot, Vigil) counts as a source
- no made-up customer stories. All "success stories", "recent deployments", blog case studies and the /case-studies page were removed on 2026-12-04 as invented; /case-studies now 301s to /about. Don't add back: named clients or sites we supposedly covered (Sound Transit, Amazon, Microsoft, JBLM, Port of Tacoma, The Fair, etc.), "clients tell us" or "customers report" lines, or results claimed for our trailers ("theft dropped off after the trailer went up", "caught on camera"). Use only what the owner supplies
- the only verified testimonial is Alexx Bacon, President, Aaberg's Rental (homepage wording). No other testimonials or attributed quotes unless the owner provides them. HTML comments ship in the build, so don't park fake content there either
- hypothetical examples are fine when labelled as examples and they describe a setup, not an outcome. Real news incidents are fine with the source linked; label them "Real incident", not "case study"

## copy style
- plain ASCII in site copy: straight quotes, no em/en dashes, no arrows or ellipsis characters
- no AI-writing tells: no "not X, but Y" / "more than just", no rhetorical triplets, no filler (comprehensive, seamless, robust, leverage, unlock, elevate, delve, crucial), no "In today's..." / "Whether you're..." / "Moreover" openers. Never add deliberate typos
- title tags 60 characters or fewer, primary query first; Google truncates longer ones. No year in titles or H1s unless the content is about that year (stale "2025" titles had to be stripped)

## lead forms and analytics
- every lead form must `POST` to `https://api.web3forms.com/submit` and include `<Web3FormsFields subject="..." />` (access key, redirect to /contact-success, honeypot). `QuoteForm` and `CityQuoteForm` already do. A form with no action silently drops leads and puts the visitor's name and phone into the URL
- the CSP in vercel.json must keep `form-action 'self' https://api.web3forms.com`. A `'self'`-only form-action blocked every quote form from 2025-11-17 to 2026-12-04 with no visible error. After any CSP change, test a real form submission on the live site
- `Analytics.astro` counts `form_submit` (a GA4 key event) only for `form[action*="web3forms.com"]`, so calculator forms don't inflate conversions. GA4 Enhanced Measurement "Form interactions" is turned off on purpose; leave it off. The CTA click selector matches links and buttons with `bg-blue-600/700`, `bg-green-700` or `bg-orange-700`

## accessibility
- keep text contrast at WCAG AA (fixed from 418 axe failures to 0 on 2026-12-04). White text sits only on -700 or darker green/orange/yellow/amber/emerald (red and blue -600 are fine). Coloured text on white or light tints uses -700 for green/orange/yellow/amber/emerald/red. Use `text-gray-300` or lighter only on dark backgrounds, and `text-gray-600` (not -500) for small text on tinted boxes
