# Studio Ruba — personal portfolio

Original responsive static multi-page portfolio and independent studio website. Includes Home, Work, four project pages, Services, About, Pricing, Partner, Contact and FAQ.

Open index.html locally or use GitHub Pages from main / root. Shared styles and motion are in assets/site.css and assets/site.js. Add only genuine, consented client testimonials to assets/reviews.js. The public site contains no server and forms prepare copyable text locally; the partner portal is a separate existing site.

Project previews are illustrative design concepts. Pricing is reference information and does not constitute a final quote.

Demo mode: eight portfolio concepts and five explicitly fictional testimonials. The partner page includes sample data only; it is not connected to the live portal. Replace demo material with authentic approved content before launch.


## Shared content and design system (v4)
- All 16 HTML pages use the same semantic design tokens and component rules in `assets/site.css`.
- Project cards, showreel, selected work and case studies are generated from `data/projects.json`; FAQs use `data/faqs.json`. Regenerate the affected sections with `python tools/build-content.py` (Python standard library). The static HTML remains readable if JavaScript fails.
- `data/pricing.json` records the existing reference rates; pricing supports integer quantities and five-screen units, with package selections and an estimate carried into the contact form. A final quote is not implied. No real submission endpoint/contact channel was added; forms prepare local copyable text.
- Existing partner portal links, all demo artwork, testimonial samples and original project concepts are preserved. Proposed case-study sections are explicitly illustrative: no invented research results or business outcomes.
- Static checks: `python tools/check-site.py` (requires lxml). Browser regression script: `node tools/browser-test.cjs` (requires Playwright and Chromium). It covers all 16 routes at 320, 375, 390, 768, 1024, 1440 and 1920px, plus filter, carousel, pricing, contact and mobile menu workflows. Chromium was not installed in the execution environment during this revision, so the browser regression suite could not run locally.

## Editorial restoration (v5)
Restores the pre-v4 visual direction, oversized editorial typography, generous section spacing, dark studio chapters, offset portfolio grid, and two-row motion showreel. Motion is progressively enhanced and the selected viewer remains button/swipe-controlled instead of pinning or hijacking the page. Preserves the v4 data sources, all 16 pages, pricing quantities, form validation, estimate transfer, and partner portal. No prices, demo assets or testimonials were changed.
Static validation passed; local browser rendering remains unavailable because Chromium is not installed.
