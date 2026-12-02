import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const EXPECTED_PAGES = [
  'index.html',
  'about.html',
  'properties-sale.html',
  'properties-rent.html',
  'architecture.html',
  'interior-design.html',
  'templates.html',
  'projects.html',
  'project-detail.html',
  'alexandria-2025.html',
  'services.html',
  'testimonials.html',
  'journal.html',
  'contact.html',
];

test('Data catalog exports complete Alexandria 2025 real estate & architectural datasets', async () => {
  const data = await import('../js/data.js');
  assert.ok(Array.isArray(data.HERO_SLIDES) && data.HERO_SLIDES.length >= 4, 'At least 4 hero slides');
  assert.ok(Array.isArray(data.PROPERTIES) && data.PROPERTIES.length >= 12, 'At least 12 properties');
  assert.ok(data.PROPERTIES.some(p => p.mode === 'sale'), 'Contains properties for sale');
  assert.ok(data.PROPERTIES.some(p => p.mode === 'rent'), 'Contains properties for rent');
  assert.ok(data.PROPERTIES.every(p => p.preliminaryPrice === true), 'All listings mark preliminary pricing');
  assert.ok(Array.isArray(data.TEMPLATES) && data.TEMPLATES.length >= 6, 'At least 6 architectural templates');
  assert.ok(data.TEMPLATES.every(t => t.preliminaryPrice === true), 'All templates mark preliminary pricing');
  assert.ok(Array.isArray(data.DISTRICTS) && data.DISTRICTS.length >= 8, 'At least 8 Alexandria 2025 districts');
  assert.ok(Array.isArray(data.TESTIMONIALS) && data.TESTIMONIALS.length >= 6, 'At least 6 testimonials');
  assert.ok(Array.isArray(data.JOURNAL_ARTICLES) && data.JOURNAL_ARTICLES.length >= 6, 'At least 6 journal articles');
  assert.ok(Array.isArray(data.SERVICES) && data.SERVICES.length >= 6, 'At least 6 core services');
});

test('Core business logic: filterProperties filters and sorts accurately', async () => {
  const { PROPERTIES } = await import('../js/data.js');
  const { filterProperties } = await import('../js/core.js');

  const sales = filterProperties(PROPERTIES, { mode: 'sale' });
  assert.ok(sales.length > 0 && sales.every(p => p.mode === 'sale'));

  const rentals = filterProperties(PROPERTIES, { mode: 'rent' });
  assert.ok(rentals.length > 0 && rentals.every(p => p.mode === 'rent'));

  const sortedAsc = filterProperties(sales, { sort: 'price-asc' });
  for (let i = 1; i < sortedAsc.length; i++) {
    assert.ok(sortedAsc[i].priceEGP >= sortedAsc[i - 1].priceEGP);
  }
});

test('Core business logic: installment & interior estimators compute accurate EGP totals', async () => {
  const { calculateInstallmentPlan, calculateInteriorEstimate } = await import('../js/core.js');

  const plan = calculateInstallmentPlan({ totalPrice: 10_000_000, downPaymentPct: 20, years: 5 });
  assert.equal(plan.downPayment, 2_000_000);
  assert.equal(plan.financedAmount, 8_000_000);
  assert.equal(Math.round(plan.monthlyInstallment), Math.round(8_000_000 / 60));
  assert.equal(Math.round(plan.quarterlyInstallment), Math.round(8_000_000 / 20));

  const est = calculateInteriorEstimate({ areaSqm: 200, tier: 'atelier' });
  assert.ok(est.minTotal > 0 && est.maxTotal > est.minTotal);
  assert.equal(est.areaSqm, 200);
});

test('Core business logic: validateBooking enforces required fields and phone format', async () => {
  const { validateBooking } = await import('../js/core.js');

  const bad = validateBooking({ name: '', phone: '123', service: '' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name && bad.errors.phone && bad.errors.service);

  const good = validateBooking({
    name: 'أحمد المنصوري',
    phone: '01012345678',
    email: 'ahmed@example.com',
    service: 'architectural-design',
    day: 'الثلاثاء',
    time: '14:00',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test('All 14 HTML pages exist with valid RTL semantics, unique titles, single H1, header, footer & valid local assets', () => {
  const titles = new Set();

  for (const page of EXPECTED_PAGES) {
    const filePath = path.join(ROOT, page);
    assert.ok(fs.existsSync(filePath), `Missing page: ${page}`);
    const html = fs.readFileSync(filePath, 'utf8');

    assert.match(html, /<html[^>]*lang="ar"[^>]*dir="rtl"/i, `${page} must declare lang="ar" dir="rtl"`);
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    assert.ok(titleMatch && titleMatch[1].trim().length > 5, `${page} must have a descriptive <title>`);
    titles.add(titleMatch[1].trim());

    const h1Count = (html.match(/<h1\b/gi) || []).length;
    assert.equal(h1Count, 1, `${page} must have exactly one <h1>, found ${h1Count}`);
    assert.match(html, /<header\b[^>]*class="[^"]*site-header/i, `${page} must include sticky .site-header`);
    assert.match(html, /<footer\b[^>]*class="[^"]*site-footer/i, `${page} must include .site-footer`);

    // Verify all local href/src references resolve to existing files
    const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m => m[1]);
    for (const ref of refs) {
      if (/^(https?:|mailto:|tel:|#|javascript:|data:)/.test(ref)) continue;
      const cleanRef = ref.split('?')[0].split('#')[0];
      if (!cleanRef) continue;
      const resolved = path.join(ROOT, cleanRef);
      assert.ok(fs.existsSync(resolved), `Broken local asset/link "${ref}" in ${page}`);
    }
  }

  assert.equal(titles.size, EXPECTED_PAGES.length, 'All 14 pages must have unique <title> tags');
});
