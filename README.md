# MedArc Real Estate & Architectural Design — Alexandria 2025
### ميدأرك للعقارات والتصميم المعماري — الإسكندرية ٢٠٢٥

A complete **14-page luxury bilingual (Arabic RTL + English architectural indexing) real estate and architectural design website** built for **MedArc Alexandria 2025**, integrating all 6 referenced GitHub skills:

| Skill | GitHub Source | Role in MedArc |
|-------|--------------|----------------|
| **Hallmark (Atelier Theme)** | `Nutlope/hallmark` | OKLCH limewash paper, deep umber ink, cotton card stock with SVG `feTurbulence` fibre, cool Mediterranean slate accent, sample-strip material tabs, letterpress booking card, Atelier-graded photography, verified with `sloplint.mjs` |
| **Frontend Design** | `anthropics/skills` | Editorial typography (`Amiri` + `Sentient` + `IBM Plex Sans Arabic` + `Hanken Grotesk`), 4-slide autoplay hero slider, sticky header, multi-column footer |
| **UI UX Pro Max** | `nextlevelbuilder/ui-ux-pro-max-skill` | WCAG AA contrast, interactive Sale/Rent/Template filters, installment & interior finishing calculators, quick-view & article `<dialog>` modals, validated booking form |
| **Canvas Design** | `anthropics/skills` | Bespoke SVG brand logo (`assets/brand/medarc-logo.svg`), emblem (`medarc-mark.svg`), architectural elevation plate (`blueprint-elevation.svg`), and interactive luminous air Canvas (`js/atelier-air.js`) |
| **Writing Plans** | `obra/superpowers` | Structured master plan in [`docs/PLAN.md`](docs/PLAN.md) |
| **Test-Driven Development** | `obra/superpowers` | Automated Node.js test suite in [`tests/medarc.test.mjs`](tests/medarc.test.mjs) (5/5 passing) |

## All 14 Pages
1. `index.html` — الرئيسية (Autoplay Hero Slider, Manifesto, Featured Sale/Rent, Templates, Alexandria 2025 Districts, Material Blotter Strips, Testimonials)
2. `about.html` — عن ميدأرك
3. `properties-sale.html` — عقارات للبيع (Interactive Filters + Installment Calculator)
4. `properties-rent.html` — عقارات للإيجار (Residential, Executive Offices, Showrooms & Coastal)
5. `architecture.html` — التصميم المعماري والإنشائي (Blueprint Plate + Material Strips + 5-Stage Workflow)
6. `interior-design.html` — التصميم الداخلي والديكور (3 Turnkey Packages + Interactive Cost Estimator)
7. `templates.html` — قوالب مشاريع جاهزة بأسعار مبدئية
8. `projects.html` — معرض المشاريع ٢٠٢٥
9. `project-detail.html` — تفاصيل المشروع (Dynamic `?id=` Dossier)
10. `alexandria-2025.html` — خريطة الإسكندرية ٢٠٢٥ ومؤشر الأحياء
11. `services.html` — خدماتنا المتكاملة
12. `testimonials.html` — آراء العملاء
13. `journal.html` — المجلة المعمارية ٢٠٢٥ (Interactive Reader Modal)
14. `contact.html` — تواصل معنا وحجز استشارة (Atelier Letterpress Booking Card + FAQ)

## Verification & Local Preview
```bash
npm test          # Run TDD suite (data catalog, calculators, validation, 14-page link & asset checks)
npm run serve     # Serve locally on http://localhost:4173
```
