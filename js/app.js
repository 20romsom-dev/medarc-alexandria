import {
  HERO_SLIDES,
  PROPERTIES,
  TEMPLATES,
  DISTRICTS,
  MATERIAL_PALETTES,
  TESTIMONIALS,
  JOURNAL_ARTICLES,
  PRELIMINARY_DISCLAIMER,
} from './data.js';
import {
  filterProperties,
  calculateInstallmentPlan,
  calculateInteriorEstimate,
  validateBooking,
  formatEGP,
} from './core.js';
import { initAtelierAir } from './atelier-air.js';

document.documentElement.classList.add('js-ready');

/* ---------- Header Scroll & Mobile Drawer ---------- */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('drawer-close');
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => setOpen(true));
  closeBtn?.addEventListener('click', () => setOpen(false));
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
  });
}

/* ---------- Scroll Reveal Choreography ---------- */
function initReveals() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Animated Number Counters ---------- */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animate = (el) => {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || '';
    if (reduced) {
      el.textContent = new Intl.NumberFormat('ar-EG').format(target) + suffix;
      return;
    }
    const start = performance.now();
    const dur = 680;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = new Intl.NumberFormat('ar-EG').format(Math.round(target * eased)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );
  counters.forEach((c) => io.observe(c));
}

/* ---------- Autoplay Hero Slider ---------- */
function initHeroSlider() {
  const slider = document.getElementById('hero-slider');
  if (!slider) return;

  const slidesWrap = slider.querySelector('.hero-slides');
  const kickerEl = slider.querySelector('#hero-kicker');
  const titleEl = slider.querySelector('#hero-title');
  const subEl = slider.querySelector('#hero-subtitle');
  const cta1 = slider.querySelector('#hero-cta-1');
  const cta2 = slider.querySelector('#hero-cta-2');
  const plateNum = slider.querySelector('#hero-plate-num');
  const plateTitle = slider.querySelector('#hero-plate-title');
  const plateDistrict = slider.querySelector('#hero-plate-district');
  const platePrice = slider.querySelector('#hero-plate-price');
  const dotsWrap = slider.querySelector('#hero-dots');
  const prevBtn = slider.querySelector('#hero-prev');
  const nextBtn = slider.querySelector('#hero-next');
  const pauseBtn = slider.querySelector('#hero-pause');

  let index = 0;
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = null;

  // Build slides & dots
  slidesWrap.innerHTML = HERO_SLIDES.map(
    (s, i) => `
    <div class="hero-slide ${i === 0 ? 'is-active' : ''}" data-slide="${i}">
      <img class="hero-slide__img" src="${s.image}" alt="${s.cardTitle}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
      <div class="hero-slide__scrim"></div>
    </div>`
  ).join('');

  dotsWrap.innerHTML = HERO_SLIDES.map(
    (s, i) => `<button type="button" class="hero-dot ${i === 0 ? 'is-active' : ''}" aria-label="الشريحة ${i + 1}: ${s.cardTitle}" data-dot="${i}"></button>`
  ).join('');

  function renderSlide(nextIdx) {
    index = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
    const s = HERO_SLIDES[index];

    slider.querySelectorAll('.hero-slide').forEach((el, i) => el.classList.toggle('is-active', i === index));
    slider.querySelectorAll('.hero-dot').forEach((el, i) => {
      el.classList.remove('is-active');
      void el.offsetWidth;
      if (i === index) el.classList.add('is-active');
    });

    if (kickerEl) kickerEl.textContent = s.kicker;
    if (titleEl) titleEl.textContent = s.title;
    if (subEl) subEl.textContent = s.subtitle;
    if (cta1) {
      cta1.textContent = s.ctaPrimary.label;
      cta1.href = s.ctaPrimary.href;
    }
    if (cta2) {
      cta2.textContent = s.ctaSecondary.label;
      cta2.href = s.ctaSecondary.href;
    }
    if (plateNum) plateNum.textContent = s.plate;
    if (plateTitle) plateTitle.textContent = s.cardTitle;
    if (plateDistrict) plateDistrict.textContent = s.cardDistrict;
    if (platePrice) platePrice.textContent = s.cardPrice;
  }

  function startAuto() {
    stopAuto();
    if (paused) return;
    timer = setInterval(() => renderSlide(index + 1), 6000);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  prevBtn?.addEventListener('click', () => {
    renderSlide(index - 1);
    startAuto();
  });
  nextBtn?.addEventListener('click', () => {
    renderSlide(index + 1);
    startAuto();
  });
  pauseBtn?.addEventListener('click', () => {
    paused = !paused;
    slider.classList.toggle('is-paused', paused);
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.textContent = paused ? '▶' : '❚❚';
    if (paused) stopAuto();
    else startAuto();
  });

  dotsWrap.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-dot]');
    if (!dot) return;
    renderSlide(Number(dot.dataset.dot));
    startAuto();
  });

  slider.addEventListener('mouseenter', () => {
    if (!paused) {
      slider.classList.add('is-paused');
      stopAuto();
    }
  });
  slider.addEventListener('mouseleave', () => {
    if (!paused) {
      slider.classList.remove('is-paused');
      startAuto();
    }
  });

  renderSlide(0);
  if (paused) {
    slider.classList.add('is-paused');
    if (pauseBtn) pauseBtn.textContent = '▶';
  } else {
    startAuto();
  }
}

/* ---------- Property Card Renderer + Quick View Modal ---------- */
function propertyCardHTML(p) {
  return `
  <article class="prop-card">
    <div class="prop-card__media">
      <img src="${p.image}" alt="${p.title}" loading="lazy">
      <span class="prop-card__plate">${p.plate}</span>
      <span class="prop-card__mode">${p.modeLabel}</span>
    </div>
    <div class="prop-card__body">
      <span class="prop-card__district">${p.district} · ${p.type}</span>
      <h3 class="prop-card__title">${p.title}</h3>
      <p style="font-size:0.9rem;margin-bottom:0.4rem;">${p.summary}</p>
      <div class="prop-card__specs">
        <span>المساحة: ${p.areaSqm} م²</span>
        ${p.beds ? `<span>${p.beds} غرف</span>` : '<span>مساحة إدارية/تجارية</span>'}
        <span>${p.delivery}</span>
      </div>
      <div class="prop-card__price-row">
        <div>
          <div class="prop-card__price">${p.priceLabel}</div>
          <span class="prelim-tag">سعر مبدئي قابل للتحديث</span>
        </div>
        <div style="display:flex;gap:0.4rem;">
          <button type="button" class="btn btn--sm" data-quickview="${p.id}">معاينة</button>
          <a class="btn btn--sm btn--ink" href="project-detail.html?id=${p.id}">التفاصيل</a>
        </div>
      </div>
    </div>
  </article>`;
}

function initPropertyCatalog() {
  const grid = document.getElementById('property-grid');
  if (!grid) return;

  const mode = grid.dataset.mode || 'all';
  const limit = Number(grid.dataset.limit) || 0;
  const districtSel = document.getElementById('filter-district');
  const typeSel = document.getElementById('filter-type');
  const sortSel = document.getElementById('filter-sort');
  const searchInp = document.getElementById('filter-search');
  const countEl = document.getElementById('catalog-count');

  const render = () => {
    let list = filterProperties(PROPERTIES, {
      mode,
      district: districtSel?.value || 'all',
      type: typeSel?.value || 'all',
      sort: sortSel?.value || 'featured',
      query: searchInp?.value || '',
    });
    if (limit > 0) list = list.slice(0, limit);
    if (countEl) countEl.textContent = `عرض ${list.length} وحدة مختارة في الإسكندرية ٢٠٢٥`;
    grid.innerHTML = list.length
      ? list.map(propertyCardHTML).join('')
      : '<div class="stock" style="grid-column:1/-1;"><p>لا توجد وحدات مطابقة لخيارات البحث الحالية. جرّب توسيع الفلتر أو تواصل معنا لتوفير طلبك الخاص.</p></div>';
  };

  [districtSel, typeSel, sortSel].forEach((el) => el?.addEventListener('change', render));
  searchInp?.addEventListener('input', render);
  render();
}

function initQuickViewDialog() {
  const dialog = document.getElementById('quickview-dialog');
  if (!dialog) return;

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-quickview]');
    if (!btn) return;
    const item = PROPERTIES.find((p) => p.id === btn.dataset.quickview);
    if (!item) return;

    dialog.querySelector('.dialog-inner').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;border-bottom:1px solid var(--color-rule);padding-bottom:0.75rem;">
        <span class="wall-label"><strong>${item.plate}</strong> · ${item.district}</span>
        <button type="button" class="btn btn--sm" id="close-qv">إغلاق</button>
      </div>
      <div class="mat-frame" style="margin-bottom:1.25rem;">
        <div class="mat-frame__media"><img src="${item.image}" alt="${item.title}"></div>
      </div>
      <h3 style="margin-bottom:0.4rem;">${item.title}</h3>
      <p>${item.summary}</p>
      <ul class="ruled" style="margin-block:1rem;">
        ${item.features.map((f) => `<li style="padding:0.55rem 0;font-size:0.9rem;">✓ ${f}</li>`).join('')}
      </ul>
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;padding-top:0.75rem;border-top:1px solid var(--color-ink);">
        <div>
          <strong style="font-family:var(--font-display);font-size:1.5rem;color:var(--color-ink);">${item.priceLabel}</strong>
          <span class="prelim-tag">${PRELIMINARY_DISCLAIMER}</span>
        </div>
        <div style="display:flex;gap:0.6rem;">
          <a class="btn btn--ink" href="project-detail.html?id=${item.id}">صفحة المشروع الكاملة</a>
          <a class="btn" href="contact.html?ref=${item.plate}">حجز معاينة</a>
        </div>
      </div>`;
    dialog.showModal();
    dialog.querySelector('#close-qv')?.addEventListener('click', () => dialog.close());
  });

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}

/* ---------- Project Templates Grid ---------- */
function initTemplatesGrid() {
  const wrap = document.getElementById('templates-grid');
  if (!wrap) return;
  const limit = Number(wrap.dataset.limit) || 0;
  const filterSel = document.getElementById('tpl-category');

  const render = () => {
    const cat = filterSel?.value || 'all';
    let list = cat === 'all' ? TEMPLATES : TEMPLATES.filter((t) => t.category === cat);
    if (limit > 0) list = list.slice(0, limit);

    wrap.innerHTML = list
      .map(
        (t) => `
      <article class="prop-card">
        <div class="prop-card__media">
          <img src="${t.image}" alt="${t.title}" loading="lazy">
          <span class="prop-card__plate">${t.code}</span>
          <span class="prop-card__mode">${t.category}</span>
        </div>
        <div class="prop-card__body">
          <span class="prop-card__district">${t.plotArea} · ${t.duration}</span>
          <h3 class="prop-card__title">${t.title}</h3>
          <p style="font-size:0.88rem;color:var(--color-muted);margin:0;">${t.builtArea}</p>
          <ul style="margin:0.5rem 0;padding-right:1.1rem;font-size:0.86rem;color:var(--color-ink-2);">
            ${t.deliverables.map((d) => `<li>${d}</li>`).join('')}
          </ul>
          <div style="font-size:0.82rem;color:var(--color-accent);padding-top:0.4rem;border-top:1px solid var(--color-rule);">${t.turnkeyEstimate}</div>
          <div class="prop-card__price-row">
            <div>
              <div class="prop-card__price" style="font-size:1.15rem;">${t.priceLabel}</div>
              <span class="prelim-tag">قابل للتعديل حسب قطعة الأرض</span>
            </div>
            <a class="btn btn--sm btn--ink" href="contact.html?ref=${t.code}">اطلب القالب</a>
          </div>
        </div>
      </article>`
      )
      .join('');
  };

  filterSel?.addEventListener('change', render);
  render();
}

/* ---------- Atelier Material Blotter Strip Tabs ---------- */
function initMaterialStrips() {
  const rail = document.getElementById('material-strip-rail');
  const panel = document.getElementById('material-strip-panel');
  if (!rail || !panel) return;

  const renderPanel = (id) => {
    const m = MATERIAL_PALETTES.find((x) => x.id === id) || MATERIAL_PALETTES[0];
    rail.querySelectorAll('.strip-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.mat === m.id));
    });
    panel.innerHTML = `
      <div class="grid-2" style="align-items:center;">
        <div class="mat-frame">
          <div class="mat-frame__media"><img src="${m.image}" alt="${m.name}"></div>
          <div class="mat-frame__caption">
            <span>${m.code} · ${m.name}</span>
            <span class="edition-note">${m.origin}</span>
          </div>
        </div>
        <div class="stock stock--framed">
          <span class="wall-label"><strong>${m.code}</strong> · لوحة خامات ميدأرك ٢٠٢٥</span>
          <h3 style="margin-top:0.65rem;">${m.name}</h3>
          <p class="lead">${m.desc}</p>
          <p style="font-size:0.9rem;color:var(--color-muted);border-top:1px solid var(--color-rule);padding-top:0.85rem;"><strong>الاستخدام المعماري:</strong> ${m.use}</p>
        </div>
      </div>`;
  };

  rail.innerHTML = MATERIAL_PALETTES.map(
    (m, i) => `
    <button type="button" class="strip-tab" role="tab" aria-selected="${i === 0}" data-mat="${m.id}" style="--strip-stain:${m.stain}">
      <div class="edition-note">${m.code}</div>
      <div style="font-family:var(--font-display);font-size:1.15rem;margin-top:0.2rem;">${m.name}</div>
    </button>`
  ).join('');

  rail.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mat]');
    if (btn) renderPanel(btn.dataset.mat);
  });
  renderPanel(MATERIAL_PALETTES[0].id);
}

/* ---------- Alexandria 2025 Districts Explorer ---------- */
function initDistrictsExplorer() {
  const rail = document.getElementById('district-rail');
  const stage = document.getElementById('district-stage');
  if (!rail || !stage) return;

  const renderDistrict = (id) => {
    const d = DISTRICTS.find((x) => x.id === id) || DISTRICTS[0];
    rail.querySelectorAll('button').forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.dist === d.id);
    });
    stage.innerHTML = `
      <div class="grid-2" style="align-items:center;">
        <div class="mat-frame">
          <div class="mat-frame__media"><img src="${d.image}" alt="${d.name}"></div>
          <div class="mat-frame__caption">
            <span>${d.name} · ${d.en}</span>
            <span class="edition-note">${d.projectsCount} مشروعاً نشطاً ٢٠٢٥</span>
          </div>
        </div>
        <div class="stock stock--framed">
          <span class="wall-label"><strong>ALEXANDRIA 2025</strong> · ${d.en}</span>
          <h3 style="margin-top:0.5rem;">حي ${d.name}</h3>
          <p>${d.vibe}</p>
          <ul class="ruled" style="margin-block:1rem;">
            <li style="padding:0.65rem 0;display:flex;justify-content:space-between;gap:1rem;"><span>متوسط سعر المتر (بيع)</span><strong>${d.avgSaleSqm}</strong></li>
            <li style="padding:0.65rem 0;display:flex;justify-content:space-between;gap:1rem;"><span>متوسط الإيجار</span><strong>${d.avgRentMonth}</strong></li>
            <li style="padding:0.65rem 0;display:flex;justify-content:space-between;gap:1rem;"><span>مؤشر العائد الاستثماري</span><strong style="color:var(--color-accent);">${d.yield}</strong></li>
          </ul>
          <a class="btn btn--ink" href="properties-sale.html">استعرض وحدات ${d.name}</a>
        </div>
      </div>`;
  };

  rail.innerHTML = DISTRICTS.map(
    (d, i) => `<button type="button" class="chip-btn ${i === 0 ? 'is-selected' : ''}" data-dist="${d.id}">${d.name}</button>`
  ).join('');

  rail.addEventListener('click', (e) => {
    const b = e.target.closest('[data-dist]');
    if (b) renderDistrict(b.dataset.dist);
  });
  renderDistrict(DISTRICTS[0].id);
}

/* ---------- Installment & Interior Calculators ---------- */
function initCalculators() {
  const instForm = document.getElementById('installment-calc');
  if (instForm) {
    const update = () => {
      const plan = calculateInstallmentPlan({
        totalPrice: instForm.querySelector('#calc-price')?.value,
        downPaymentPct: instForm.querySelector('#calc-down')?.value,
        years: instForm.querySelector('#calc-years')?.value,
      });
      const set = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      set('res-down', formatEGP(plan.downPayment));
      set('res-financed', formatEGP(plan.financedAmount));
      set('res-monthly', formatEGP(Math.round(plan.monthlyInstallment)));
      set('res-quarterly', formatEGP(Math.round(plan.quarterlyInstallment)));
    };
    instForm.addEventListener('input', update);
    update();
  }

  const intForm = document.getElementById('interior-calc');
  if (intForm) {
    const updateInt = () => {
      const est = calculateInteriorEstimate({
        areaSqm: intForm.querySelector('#int-area')?.value,
        tier: intForm.querySelector('#int-tier')?.value,
      });
      const out = document.getElementById('int-result');
      if (out) {
        out.innerHTML = `
          <div class="edition-note">${est.tierLabel} · مساحة ${est.areaSqm} م²</div>
          <div style="font-family:var(--font-display);font-size:1.85rem;color:var(--color-ink);margin:0.4rem 0;">
            ${formatEGP(est.minTotal)} — ${formatEGP(est.maxTotal)}
          </div>
          <p style="font-size:0.84rem;color:var(--color-muted);margin:0;">سعر مبدئي استرشادي (${formatEGP(est.minPerSqm)} إلى ${formatEGP(est.maxPerSqm)} للمتر) لحين المعاينة الهندسية.</p>`;
      }
    };
    intForm.addEventListener('input', updateInt);
    intForm.addEventListener('change', updateInt);
    updateInt();
  }
}

/* ---------- Single Project Detail Dynamic Loader ---------- */
function initProjectDetail() {
  const mount = document.getElementById('project-detail-mount');
  if (!mount) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const p = PROPERTIES.find((x) => x.id === id) || PROPERTIES[0];

  document.title = `${p.title} | ميدأرك الإسكندرية ٢٠٢٥`;
  const h1 = document.getElementById('detail-h1');
  if (h1) h1.textContent = p.title;
  const bc = document.getElementById('detail-crumb');
  if (bc) bc.textContent = p.title;

  mount.innerHTML = `
    <div class="grid-2" style="align-items:start;">
      <div>
        <div class="mat-frame">
          <div class="mat-frame__media" style="aspect-ratio:16/11;">
            <img src="${p.image}" alt="${p.title}">
          </div>
          <div class="mat-frame__caption">
            <span>${p.plate} · ${p.district}</span>
            <span class="edition-note">${p.modeLabel} · ${p.delivery}</span>
          </div>
        </div>
        <div class="stock" style="margin-top:1.75rem;">
          <h3>الوصف المعماري والعقاري</h3>
          <p class="lead">${p.summary}</p>
          <p>تمت مراجعة هذه الوحدة هندسياً وقانونياً من قِبل فريق ميدأرك الإسكندرية ٢٠٢٥، مع إمكانية تعديل التشطيبات الداخلية عبر أتيليه التصميم الداخلي التابع لنا.</p>
          <h4 style="margin-top:1.5rem;">المميزات الرئيسية</h4>
          <ul class="ruled">
            ${p.features.map((f) => `<li style="padding:0.7rem 0;">✓ ${f}</li>`).join('')}
          </ul>
        </div>
      </div>

      <aside class="stock stock--framed">
        <span class="wall-label"><strong>${p.plate}</strong> · ${p.category}</span>
        <div style="font-family:var(--font-display);font-size:2.1rem;color:var(--color-ink);margin:0.75rem 0 0.25rem;">${p.priceLabel}</div>
        <p class="edition-note" style="margin-bottom:1.25rem;">${PRELIMINARY_DISCLAIMER}</p>

        <table class="atelier-table" style="margin-bottom:1.5rem;">
          <tbody>
            <tr><th>الحي</th><td>${p.district} — الإسكندرية</td></tr>
            <tr><th>نوع الوحدة</th><td>${p.type}</td></tr>
            <tr><th>المساحة</th><td>${p.areaSqm} م²</td></tr>
            <tr><th>الغرف / الحمامات</th><td>${p.beds ? `${p.beds} غرف · ${p.baths} حمامات` : `مساحة إدارية/تجارية · ${p.baths} حمام`}</td></tr>
            <tr><th>حالة التسليم</th><td>${p.delivery}</td></tr>
          </tbody>
        </table>

        <div style="display:flex;flex-direction:column;gap:0.75rem;">
          <a class="btn btn--ink" href="contact.html?ref=${p.plate}">احجز معاينة خاصة في الموقع</a>
          <a class="btn" href="${p.mode === 'rent' ? 'properties-rent.html' : 'properties-sale.html'}">العودة لقائمة ${p.mode === 'rent' ? 'الإيجار' : 'البيع'}</a>
        </div>
      </aside>
    </div>`;
}

/* ---------- Journal Articles + Reader Modal ---------- */
function initJournal() {
  const grid = document.getElementById('journal-grid');
  if (!grid) return;
  const dialog = document.getElementById('article-dialog');

  grid.innerHTML = JOURNAL_ARTICLES.map(
    (a) => `
    <article class="prop-card">
      <div class="prop-card__media">
        <img src="${a.image}" alt="${a.title}" loading="lazy">
        <span class="prop-card__plate">${a.category}</span>
      </div>
      <div class="prop-card__body">
        <span class="edition-note">${a.date} · ${a.readTime}</span>
        <h3 class="prop-card__title">${a.title}</h3>
        <p style="font-size:0.9rem;">${a.excerpt}</p>
        <div style="margin-top:auto;padding-top:0.5rem;">
          <button type="button" class="link-slate" style="background:none;border-top:0;border-left:0;border-right:0;cursor:pointer;" data-article="${a.id}">اقرأ المقال كاملاً ←</button>
        </div>
      </div>
    </article>`
  ).join('');

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-article]');
    if (!btn || !dialog) return;
    const art = JOURNAL_ARTICLES.find((x) => x.id === btn.dataset.article);
    if (!art) return;
    dialog.querySelector('.dialog-inner').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;border-bottom:1px solid var(--color-rule);padding-bottom:0.75rem;">
        <span class="wall-label"><strong>${art.category}</strong> · ${art.date}</span>
        <button type="button" class="btn btn--sm" id="close-art">إغلاق</button>
      </div>
      <div class="mat-frame" style="margin-bottom:1.25rem;">
        <div class="mat-frame__media"><img src="${art.image}" alt="${art.title}"></div>
      </div>
      <h2>${art.title}</h2>
      <p class="lead">${art.excerpt}</p>
      <p>${art.body}</p>`;
    dialog.showModal();
    dialog.querySelector('#close-art')?.addEventListener('click', () => dialog.close());
  });
}

/* ---------- Letterpress Booking Card & Copy Buttons ---------- */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  let selectedDay = 'الثلاثاء';
  let selectedTime = '14:00';

  const params = new URLSearchParams(window.location.search);
  const ref = params.get('ref');
  const notesField = form.querySelector('#bk-notes');
  if (ref && notesField && !notesField.value) {
    notesField.value = `استفسار بخصوص الكود المرجعي: ${ref}`;
  }

  form.querySelectorAll('[data-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      form.querySelectorAll('[data-day]').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      selectedDay = btn.dataset.day;
    });
  });

  form.querySelectorAll('[data-time]').forEach((btn) => {
    btn.addEventListener('click', () => {
      form.querySelectorAll('[data-time]').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      selectedTime = btn.dataset.time;
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      name: form.querySelector('#bk-name')?.value,
      phone: form.querySelector('#bk-phone')?.value,
      email: form.querySelector('#bk-email')?.value,
      service: form.querySelector('#bk-service')?.value,
      day: selectedDay,
      time: selectedTime,
    };

    const { valid, errors } = validateBooking(payload);
    ['name', 'phone', 'email', 'service'].forEach((k) => {
      const errEl = form.querySelector(`[data-err="${k}"]`);
      if (errEl) errEl.textContent = errors[k] || '';
    });

    const status = document.getElementById('booking-status');
    if (!valid) {
      if (status) status.textContent = 'يرجى مراجعة الحقول الموضحة أعلاه قبل تأكيد الحجز.';
      return;
    }

    if (status) {
      status.innerHTML = `<strong>تم تسجيل طلب الاستشارة بنجاح</strong> — سنؤكد موعدك يوم <b>${selectedDay}</b> الساعة <b>${selectedTime}</b> مع أتيليه ميدأرك (كفر عبده، الإسكندرية) عبر الرقم ${payload.phone}.`;
    }
    form.reset();
  });
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(val);
        btn.textContent = 'تم النسخ ✓';
        setTimeout(() => (btn.textContent = orig), 2200);
      } catch {
        btn.textContent = val;
      }
    });
  });
}

/* ---------- Testimonials Grid ---------- */
function initTestimonials() {
  const wrap = document.getElementById('testimonials-grid');
  if (!wrap) return;
  const limit = Number(wrap.dataset.limit) || TESTIMONIALS.length;
  wrap.innerHTML = TESTIMONIALS.slice(0, limit)
    .map(
      (t) => `
    <article class="testimonial-card">
      <span class="edition-note">${t.project} · الإسكندرية ٢٠٢٥</span>
      <blockquote class="testimonial-quote" style="margin:0;">«${t.quote}»</blockquote>
      <div style="margin-top:auto;padding-top:0.85rem;border-top:1px solid var(--color-rule);">
        <strong style="color:var(--color-ink);display:block;">${t.name}</strong>
        <span style="font-size:0.84rem;color:var(--color-muted);">${t.role}</span>
      </div>
    </article>`
    )
    .join('');
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initAtelierAir();
  initHeader();
  initReveals();
  initCounters();
  initHeroSlider();
  initPropertyCatalog();
  initQuickViewDialog();
  initTemplatesGrid();
  initMaterialStrips();
  initDistrictsExplorer();
  initCalculators();
  initProjectDetail();
  initJournal();
  initBookingForm();
  initCopyButtons();
  initTestimonials();
});
