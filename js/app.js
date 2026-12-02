import {
  HERO_SLIDES,
  PROPERTIES,
  TEMPLATES,
  DISTRICTS,
  MATERIAL_PALETTES,
  TESTIMONIALS,
  JOURNAL_ARTICLES,
  TEAM_MEMBERS,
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

const FAVORITES_KEY = 'medarc_saved_2025';
function getSavedIds() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
  } catch {
    return [];
  }
}
function setSavedIds(ids) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...new Set(ids)]));
  } catch {
    // ignore storage errors
  }
}

/* ---------- Custom Architectural Pointer Changer ---------- */
function initCustomCursor() {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduced) return;

  const cursor = document.createElement('div');
  cursor.className = 'medarc-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = `
    <div class="medarc-cursor__ring"><span class="medarc-cursor__label"></span></div>
    <div class="medarc-cursor__dot"></div>`;
  document.body.appendChild(cursor);
  document.body.classList.add('has-custom-cursor');

  const dot = cursor.querySelector('.medarc-cursor__dot');
  const ring = cursor.querySelector('.medarc-cursor__ring');
  const labelEl = cursor.querySelector('.medarc-cursor__label');

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;
  let visible = false;

  const render = () => {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);

  document.addEventListener(
    'pointermove',
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        cursor.classList.add('is-visible');
      }
      const labeled = e.target.closest('[data-cursor]');
      const interactive = e.target.closest('a, button, summary, select, input, textarea, [role="tab"]');
      if (labeled && labeled.dataset.cursor) {
        labelEl.textContent = labeled.dataset.cursor;
        cursor.classList.add('is-label');
        cursor.classList.remove('is-hover');
      } else if (interactive) {
        cursor.classList.remove('is-label');
        cursor.classList.add('is-hover');
      } else {
        cursor.classList.remove('is-label', 'is-hover');
      }
    },
    { passive: true }
  );

  document.addEventListener('pointerdown', () => cursor.classList.add('is-down'));
  document.addEventListener('pointerup', () => cursor.classList.remove('is-down'));
  document.addEventListener('mouseleave', () => {
    visible = false;
    cursor.classList.remove('is-visible');
  });
}

/* ---------- Reactive 3D Hover Tilt + Specular Light Cards ---------- */
function initReactiveCards() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover)').matches) return;

  document.addEventListener(
    'pointermove',
    (e) => {
      const card = e.target.closest('.prop-card, .testimonial-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;
      const rotY = ((x / rect.width) - 0.5) * 6;
      const rotX = -((y / rect.height) - 0.5) * 5;
      card.style.setProperty('--mx', `${px.toFixed(1)}%`);
      card.style.setProperty('--my', `${py.toFixed(1)}%`);
      card.style.setProperty('--rx', `${rotX.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${rotY.toFixed(2)}deg`);
      card.classList.add('is-tilting');
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerout',
    (e) => {
      const card = e.target.closest('.prop-card, .testimonial-card');
      if (!card) return;
      if (card.contains(e.relatedTarget)) return;
      card.classList.remove('is-tilting');
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    },
    { passive: true }
  );
}

/* ---------- Subtle Magnetic Buttons ---------- */
function initMagneticButtons() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover)').matches) return;

  document.addEventListener(
    'pointermove',
    (e) => {
      const btn = e.target.closest('.btn, .icon-btn');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerout',
    (e) => {
      const btn = e.target.closest('.btn, .icon-btn');
      if (!btn || btn.contains(e.relatedTarget)) return;
      btn.style.transform = '';
    },
    { passive: true }
  );
}

/* ---------- Scroll Progress Spine ---------- */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${pct})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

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
    { threshold: 0.1, rootMargin: '0px 0px -25px 0px' }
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
    const dur = 720;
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
    { threshold: 0.3 }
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

  prevBtn?.addEventListener('click', () => { renderSlide(index - 1); startAuto(); });
  nextBtn?.addEventListener('click', () => { renderSlide(index + 1); startAuto(); });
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
    if (!paused) { slider.classList.add('is-paused'); stopAuto(); }
  });
  slider.addEventListener('mouseleave', () => {
    if (!paused) { slider.classList.remove('is-paused'); startAuto(); }
  });

  renderSlide(0);
  if (paused) {
    slider.classList.add('is-paused');
    if (pauseBtn) pauseBtn.textContent = '▶';
  } else {
    startAuto();
  }
}

/* ---------- Property Card Renderer with Dual-Image Morph & Pin ---------- */
function propertyCardHTML(p) {
  const saved = getSavedIds().includes(p.id);
  const altImg = p.hoverImage || p.image;
  return `
  <article class="prop-card" data-cursor="معاينة">
    <div class="prop-card__media">
      <img class="prop-card__img-main" src="${p.image}" alt="${p.title}" loading="lazy">
      <img class="prop-card__img-alt" src="${altImg}" alt="${p.title} — زاوية إضافية" loading="lazy" aria-hidden="true">
      <span class="prop-card__plate">${p.plate}</span>
      <button type="button" class="pin-btn ${saved ? 'is-pinned' : ''}" data-pin="${p.id}" aria-label="حفظ للمقارنة" title="حفظ للمقارنة">${saved ? '★' : '☆'}</button>
      <span class="prop-card__mode">${p.modeLabel}</span>
      <div class="prop-card__hover-bar">
        <span>${p.areaSqm} م² · ${p.delivery}</span>
        <span>${p.features[0]}</span>
      </div>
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
  const catRail = document.getElementById('portfolio-cat-rail');
  let activeCat = 'all';

  const render = () => {
    let list = filterProperties(PROPERTIES, {
      mode,
      district: districtSel?.value || 'all',
      type: typeSel?.value || 'all',
      sort: sortSel?.value || 'featured',
      query: searchInp?.value || '',
    });
    if (activeCat !== 'all') {
      list = list.filter((p) => p.category === activeCat || p.mode === activeCat);
    }
    if (limit > 0) list = list.slice(0, limit);
    if (countEl) countEl.textContent = `عرض ${list.length} وحدة مختارة في الإسكندرية ٢٠٢٥`;
    grid.innerHTML = list.length
      ? list.map(propertyCardHTML).join('')
      : '<div class="stock" style="grid-column:1/-1;"><p>لا توجد وحدات مطابقة لخيارات البحث الحالية. جرّب توسيع الفلتر أو تواصل معنا لتوفير طلبك الخاص.</p></div>';
  };

  catRail?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    catRail.querySelectorAll('[data-cat]').forEach((b) => b.classList.remove('is-selected'));
    btn.classList.add('is-selected');
    activeCat = btn.dataset.cat;
    render();
  });

  [districtSel, typeSel, sortSel].forEach((el) => el?.addEventListener('change', render));
  searchInp?.addEventListener('input', render);
  render();
}

/* ---------- Saved / Compare Floating Tray & Dialog ---------- */
function initFavoritesDrawer() {
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.id = 'saved-fab';
  fab.className = 'saved-fab';
  fab.innerHTML = `<span>المفضلة والمقارنة</span><span class="saved-fab__count" id="saved-count">0</span>`;
  document.body.appendChild(fab);

  const dialog = document.createElement('dialog');
  dialog.id = 'saved-dialog';
  dialog.className = 'atelier-dialog';
  dialog.setAttribute('aria-label', 'قائمة الوحدات المحفوظة للمقارنة');
  dialog.innerHTML = `<div class="dialog-inner"></div>`;
  document.body.appendChild(dialog);

  const syncCount = () => {
    const ids = getSavedIds();
    const countEl = document.getElementById('saved-count');
    if (countEl) countEl.textContent = String(ids.length);
  };

  const openSaved = () => {
    const ids = getSavedIds();
    const items = PROPERTIES.filter((p) => ids.includes(p.id));
    dialog.querySelector('.dialog-inner').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;border-bottom:1px solid var(--color-rule);padding-bottom:0.75rem;">
        <h3 style="margin:0;">الوحدات المحفوظة للمقارنة (${items.length})</h3>
        <button type="button" class="btn btn--sm" id="close-saved">إغلاق</button>
      </div>
      ${
        items.length
          ? `<div style="overflow-x:auto;">
              <table class="atelier-table">
                <thead><tr><th>الوحدة</th><th>الحي</th><th>المساحة</th><th>السعر المبدئي</th><th>إجراء</th></tr></thead>
                <tbody>
                  ${items
                    .map(
                      (p) => `<tr>
                        <td><a class="link-slate" href="project-detail.html?id=${p.id}">${p.title}</a></td>
                        <td>${p.district}</td>
                        <td>${p.areaSqm} م²</td>
                        <td>${p.priceLabel}</td>
                        <td><button type="button" class="btn btn--sm" data-unpin="${p.id}">إزالة</button></td>
                      </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:1.25rem;flex-wrap:wrap;gap:0.75rem;">
              <button type="button" class="btn btn--sm" id="clear-saved">مسح الكل</button>
              <a class="btn btn--ink" href="contact.html?ref=${items.map((x) => x.plate).join(',')}">اطلب معاينة للوحدات المختارة</a>
            </div>`
          : `<p>لم تحفظ أي وحدات بعد. اضغط على أيقونة النجمة (☆) على أي عقار لإضافته إلى قائمة المقارنة.</p>`
      }`;
    dialog.showModal();
    dialog.querySelector('#close-saved')?.addEventListener('click', () => dialog.close());
    dialog.querySelector('#clear-saved')?.addEventListener('click', () => {
      setSavedIds([]);
      document.querySelectorAll('[data-pin]').forEach((b) => {
        b.classList.remove('is-pinned');
        b.textContent = '☆';
      });
      syncCount();
      openSaved();
    });
  };

  document.addEventListener('click', (e) => {
    const pin = e.target.closest('[data-pin]');
    if (pin) {
      const id = pin.dataset.pin;
      const ids = getSavedIds();
      const exists = ids.includes(id);
      const next = exists ? ids.filter((x) => x !== id) : [...ids, id];
      setSavedIds(next);
      pin.classList.toggle('is-pinned', !exists);
      pin.textContent = !exists ? '★' : '☆';
      syncCount();
      return;
    }
    const unpin = e.target.closest('[data-unpin]');
    if (unpin) {
      const id = unpin.dataset.unpin;
      setSavedIds(getSavedIds().filter((x) => x !== id));
      document.querySelectorAll(`[data-pin="${id}"]`).forEach((b) => {
        b.classList.remove('is-pinned');
        b.textContent = '☆';
      });
      syncCount();
      openSaved();
    }
  });

  fab.addEventListener('click', openSaved);
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  syncCount();
}

/* ---------- Quick View Dialog ---------- */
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

  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
}

/* ---------- Project Templates Grid with Dual-Image Hover ---------- */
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
      <article class="prop-card" data-cursor="قالب">
        <div class="prop-card__media">
          <img class="prop-card__img-main" src="${t.image}" alt="${t.title}" loading="lazy">
          <img class="prop-card__img-alt" src="${t.hoverImage || t.image}" alt="${t.title} — تفصيل إضافي" loading="lazy" aria-hidden="true">
          <span class="prop-card__plate">${t.code}</span>
          <span class="prop-card__mode">${t.category}</span>
          <div class="prop-card__hover-bar">
            <span>${t.plotArea}</span>
            <span>${t.duration}</span>
          </div>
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

/* ---------- Before / After Draggable Architectural Slider ---------- */
function initBeforeAfterSlider() {
  document.querySelectorAll('[data-compare]').forEach((stage) => {
    let dragging = false;
    const setPos = (clientX) => {
      const rect = stage.getBoundingClientRect();
      const pct = Math.min(94, Math.max(6, ((clientX - rect.left) / rect.width) * 100));
      stage.style.setProperty('--split', `${pct.toFixed(1)}%`);
    };
    stage.addEventListener('pointerdown', (e) => {
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      setPos(e.clientX);
    });
    stage.addEventListener('pointermove', (e) => {
      if (dragging) setPos(e.clientX);
    });
    stage.addEventListener('pointerup', () => (dragging = false));
    stage.addEventListener('pointercancel', () => (dragging = false));
  });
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
        <div class="mat-frame" data-cursor="خامة">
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
        <div class="mat-frame" data-cursor="استكشف">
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

/* ---------- Studio Team Grid ---------- */
function initTeamGrid() {
  const wrap = document.getElementById('team-grid');
  if (!wrap) return;
  wrap.innerHTML = TEAM_MEMBERS.map(
    (m) => `
    <article class="testimonial-card" data-cursor="فريقنا">
      <span class="edition-note">${m.code} · MEDARC STUDIO</span>
      <h3 style="margin:0;">${m.name}</h3>
      <div style="font-size:0.86rem;color:var(--color-accent);font-weight:500;">${m.role}</div>
      <p style="font-size:0.9rem;margin:0;">${m.bio}</p>
    </article>`
  ).join('');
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
        <div class="mat-frame" data-cursor="معرض">
          <div class="mat-frame__media" style="aspect-ratio:16/11;">
            <img id="detail-main-img" src="${p.image}" alt="${p.title}">
          </div>
          <div class="mat-frame__caption">
            <span>${p.plate} · ${p.district}</span>
            <span class="edition-note">${p.modeLabel} · ${p.delivery}</span>
          </div>
        </div>
        <div class="grid-2" style="margin-top:1rem;gap:1rem;">
          <button type="button" class="mat-frame" style="cursor:pointer;text-align:right;" data-swap-img="${p.image}">
            <div class="mat-frame__media"><img src="${p.image}" alt="الواجهة الرئيسية"></div>
            <div class="mat-frame__caption"><span>المنظور الرئيسي</span></div>
          </button>
          <button type="button" class="mat-frame" style="cursor:pointer;text-align:right;" data-swap-img="${p.hoverImage || p.image}">
            <div class="mat-frame__media"><img src="${p.hoverImage || p.image}" alt="المنظور الداخلي"></div>
            <div class="mat-frame__caption"><span>زاوية إضافية</span></div>
          </button>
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

  mount.querySelectorAll('[data-swap-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById('detail-main-img');
      if (target) target.src = btn.dataset.swapImg;
    });
  });
}

/* ---------- Journal Articles + Category Filter + Reader Modal ---------- */
function initJournal() {
  const grid = document.getElementById('journal-grid');
  if (!grid) return;
  const dialog = document.getElementById('article-dialog');
  const catRail = document.getElementById('journal-cat-rail');

  const render = (cat = 'all') => {
    const list = cat === 'all' ? JOURNAL_ARTICLES : JOURNAL_ARTICLES.filter((a) => a.category === cat);
    grid.innerHTML = list
      .map(
        (a) => `
      <article class="prop-card" data-cursor="اقرأ">
        <div class="prop-card__media">
          <img class="prop-card__img-main" src="${a.image}" alt="${a.title}" loading="lazy">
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
      )
      .join('');
  };

  catRail?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-jcat]');
    if (!btn) return;
    catRail.querySelectorAll('[data-jcat]').forEach((b) => b.classList.remove('is-selected'));
    btn.classList.add('is-selected');
    render(btn.dataset.jcat);
  });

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

  render('all');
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

/* ---------- Testimonials Grid + Live Review Submission ---------- */
function initTestimonials() {
  const wrap = document.getElementById('testimonials-grid');
  if (!wrap) return;
  const limit = Number(wrap.dataset.limit) || 0;

  const renderList = (extra = []) => {
    const all = [...extra, ...TESTIMONIALS];
    const items = limit > 0 ? all.slice(0, limit) : all;
    wrap.innerHTML = items
      .map(
        (t) => `
      <article class="testimonial-card" data-cursor="شهادة">
        <span class="edition-note">${t.project} · الإسكندرية ٢٠٢٥</span>
        <blockquote class="testimonial-quote" style="margin:0;">«${t.quote}»</blockquote>
        <div style="margin-top:auto;padding-top:0.85rem;border-top:1px solid var(--color-rule);">
          <strong style="color:var(--color-ink);display:block;">${t.name}</strong>
          <span style="font-size:0.84rem;color:var(--color-muted);">${t.role}</span>
        </div>
      </article>`
      )
      .join('');
  };

  renderList();

  const reviewForm = document.getElementById('review-form');
  reviewForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = reviewForm.querySelector('#rev-name')?.value.trim();
    const project = reviewForm.querySelector('#rev-project')?.value.trim() || 'مشروع ميدأرك الإسكندرية';
    const quote = reviewForm.querySelector('#rev-quote')?.value.trim();
    if (!name || !quote) return;
    renderList([{ name, role: 'عميل ميدأرك ٢٠٢٥', project, quote }]);
    const st = document.getElementById('review-status');
    if (st) st.textContent = 'شكراً لك! تمت إضافة شهادتك بنجاح في أعلى القائمة.';
    reviewForm.reset();
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initAtelierAir();
  initScrollProgress();
  initCustomCursor();
  initReactiveCards();
  initMagneticButtons();
  initHeader();
  initReveals();
  initCounters();
  initHeroSlider();
  initPropertyCatalog();
  initFavoritesDrawer();
  initQuickViewDialog();
  initTemplatesGrid();
  initBeforeAfterSlider();
  initMaterialStrips();
  initDistrictsExplorer();
  initTeamGrid();
  initCalculators();
  initProjectDetail();
  initJournal();
  initBookingForm();
  initCopyButtons();
  initTestimonials();
});
