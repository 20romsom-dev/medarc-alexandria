# MedArc Real Estate & Architectural Design — Alexandria 2025
## Master Implementation Plan (`obra/superpowers:writing-plans`)

### 1. Connected Skills & Design System Architecture
This repository integrates all 6 referenced GitHub skills into a cohesive production architecture:

1. **Hallmark (`Nutlope/hallmark` — Atelier Theme)**
   - Material palette: Limewash paper (`oklch(94.5% 0.010 76)`), cotton card stock (`oklch(97.6% 0.007 82)`) with SVG `feTurbulence` fibre & grain, deep umber ink (`oklch(19% 0.024 52)`), cool Mediterranean slate signal (`oklch(41% 0.075 248)`).
   - Surfaces: Cotton stock cards with inset lit top-left edge and inner hairline frame; Atelier sample-strip tabs; ruled tables; letterpress consultation booking card; luminous Canvas/WebGL air haze behind hero.
   - Anti-AI-slop enforcement verified via Hallmark `sloplint.mjs`.

2. **Frontend Design (`anthropics/skills/frontend-design`)**
   - Distinctive bilingual editorial typography: `Amiri` + `Sentient` for display statements, `IBM Plex Sans Arabic` + `Hanken Grotesk` for body & architectural indices.
   - Autoplay editorial hero slider with progress bar, keyboard/pointer controls, and smooth crossfade/ken-burns transitions.
   - Sticky architectural header with navigation to all 14 pages + comprehensive multi-column architectural footer.

3. **UI UX Pro Max (`nextlevelbuilder/ui-ux-pro-max-skill`)**
   - Accessible WCAG AA contrast, RTL Arabic primary layout with clean EN architectural subtitles/codes, keyboard-navigable menus/modals/tabs, ARIA live regions.
   - Interactive filters (Sale / Rent / Templates / Portfolio / Journal), mortgage & installment calculator, lease estimator, interactive Alexandria 2025 district map/selector, and validated booking form.

4. **Canvas Design (`anthropics/skills/canvas-design`)**
   - Bespoke SVG brand logo (`assets/brand/medarc-logo.svg`), emblem (`assets/brand/medarc-mark.svg`), architectural blueprint elevation plate (`assets/brand/blueprint-elevation.svg`), and interactive HTML5 Canvas atmospheric luminous air field (`js/atelier-air.js`).

5. **Writing Plans (`obra/superpowers/writing-plans`)**
   - Structured modular build: `css/tokens.css` -> `css/base.css` -> `css/components.css` -> `css/animations.css` -> `js/data.js` -> `js/core.js` -> `js/atelier-air.js` -> `js/app.js` -> 14 complete semantic HTML pages.

6. **Test-Driven Development (`obra/superpowers/test-driven-development`)**
   - Tests written first in `tests/medarc.test.mjs` using Node's built-in `node:test` runner:
     - Data catalog completeness (sale, rent, templates with preliminary pricing notices, Alexandria 2025 districts, testimonials, journal articles).
     - Pure business logic (property filtering, sorting, installment/mortgage calculator, booking form validation).
     - 14-page structural & link integrity (every page exists, unique `<title>`, single `<h1>`, RTL `dir="rtl"`, zero broken internal `href` or `src` assets, valid sticky header & footer).
     - Hallmark `sloplint.mjs` verification pass.

---

### 2. Complete 14-Page Site Map
| # | File | Arabic Title | Purpose & Interactive Features |
|---|------|--------------|-------------------------------|
| 1 | `index.html` | الرئيسية | Autoplay 4-slide Hero Slider, Atelier Luminous Air Canvas, Alexandria 2025 Manifesto, Featured Sale/Rent/Templates, Districts Strip, Architectural Process Chapter, Testimonials Slider, Letterpress Booking Card |
| 2 | `about.html` | عن ميدأرك | Founding story in Alexandria 2025, Mediterranean Modernism philosophy, timeline, leadership & studio spaces, animated studio metrics |
| 3 | `properties-sale.html` | عقارات للبيع | Interactive sale catalog with district/type/area/price filters, sort, preliminary pricing notice, quick-view `<dialog>`, payment calculator |
| 4 | `properties-rent.html` | عقارات للإيجار | Interactive rental catalog (monthly/annual/seasonal/corporate) for residences & offices in Alexandria, lease cost estimator |
| 5 | `architecture.html` | التصميم المعماري | Exterior facades, coastal villas, towers, BIM/3D workflow, interactive Atelier material blotter strip selector, blueprint elevation plate |
| 6 | `interior-design.html` | التصميم الداخلي | Turnkey interior finishing packages (Silver/Gold/Atelier Signature), material palettes, interactive finishing cost estimator |
| 7 | `templates.html` | قوالب ومشاريع جاهزة | Ready architectural & real-estate templates with **preliminary pricing** ("أسعار مبدئية لحين التعديل"), specs table, customization modal |
| 8 | `projects.html` | معرض المشاريع | 2025 Portfolio gallery with category filters, architectural plate numbers, case-study links |
| 9 | `project-detail.html` | تفاصيل المشروع | Dynamic project view (`?id=`) with gallery slider, specifications ruled table, payment schedule, district facts, inquiry card |
| 10 | `alexandria-2025.html` | الإسكندرية ٢٠٢٥ | Interactive Alexandria 2025 neighborhoods guide (Kafr Abdo, Stanly, San Stefano, Roushdy, Smouha, Gleem, Montaza, North Coast) & 2025 price index |
| 11 | `services.html` | خدماتنا | 6 integrated services (Brokerage Sale/Rent, Architecture, Interior Turnkey, Project Management, Valuation/Legal, Expat Property Management) |
| 12 | `testimonials.html` | آراء العملاء | Verified client stories, project reviews, satisfaction metrics, interactive review submission form |
| 13 | `journal.html` | المجلة المعمارية | Alexandria 2025 real estate & architecture articles, category filter, interactive article reader `<dialog>` |
| 14 | `contact.html` | تواصل معنا | Atelier letterpress booking card (ringed day picker, time slots, validated fields), Alexandria studio addresses, hours timetable, copy-to-clipboard, FAQ accordion |
