import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function layout({ file, title, description, body }) {
  const active = (f) => (file === f ? ' is-active' : '');
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="icon" type="image/svg+xml" href="assets/brand/medarc-mark.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Hanken+Grotesk:wght@400;500&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link href="https://api.fontshare.com/v2/css?f[]=sentient@300,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <canvas id="atelier-air-canvas" aria-hidden="true"></canvas>
  <div class="page-shell">
    <header class="site-header">
      <div class="header-topbar">
        <div class="container header-topbar__inner">
          <span>ميدأرك للعقارات والتصميم المعماري · الإسكندرية ٢٠٢٥ — كفر عبده وسان ستيفانو</span>
          <span>السبت – الخميس · ١٠:٠٠ ص – ٨:٠٠ م · +20 3 546 2025</span>
        </div>
      </div>
      <div class="container header-main">
        <a class="brand-link" href="index.html" aria-label="الرئيسية — ميدأرك الإسكندرية">
          <img src="assets/brand/medarc-logo.svg" alt="شعار ميدأرك للعقارات والتصميم المعماري">
        </a>
        <nav aria-label="التنقل الرئيسي">
          <ul class="nav-primary">
            <li><a class="nav-link${active('index.html')}" href="index.html">الرئيسية</a></li>
            <li>
              <a class="nav-link${active('properties-sale.html')}${active('properties-rent.html')}${active('alexandria-2025.html')}" href="properties-sale.html">العقارات ▾</a>
              <ul class="nav-dropdown">
                <li><a href="properties-sale.html"><span>عقارات للبيع</span><span class="edition-note">SALE</span></a></li>
                <li><a href="properties-rent.html"><span>عقارات للإيجار</span><span class="edition-note">RENT</span></a></li>
                <li><a href="alexandria-2025.html"><span>خريطة الإسكندرية ٢٠٢٥</span><span class="edition-note">GUIDE</span></a></li>
              </ul>
            </li>
            <li>
              <a class="nav-link${active('architecture.html')}${active('interior-design.html')}${active('templates.html')}" href="architecture.html">الأتيليه المعماري ▾</a>
              <ul class="nav-dropdown">
                <li><a href="architecture.html"><span>التصميم المعماري والإنشائي</span><span class="edition-note">ARCH</span></a></li>
                <li><a href="interior-design.html"><span>التصميم الداخلي والديكور</span><span class="edition-note">INTERIOR</span></a></li>
                <li><a href="templates.html"><span>قوالب المشاريع (أسعار مبدئية)</span><span class="edition-note">TEMPLATES</span></a></li>
              </ul>
            </li>
            <li>
              <a class="nav-link${active('projects.html')}${active('project-detail.html')}" href="projects.html">المشاريع ▾</a>
              <ul class="nav-dropdown">
                <li><a href="projects.html"><span>معرض المشاريع ٢٠٢٥</span><span class="edition-note">PORTFOLIO</span></a></li>
                <li><a href="project-detail.html"><span>مشروع ستانلي المميز</span><span class="edition-note">PLATE 01</span></a></li>
              </ul>
            </li>
            <li><a class="nav-link${active('services.html')}" href="services.html">خدماتنا</a></li>
            <li>
              <a class="nav-link${active('about.html')}${active('testimonials.html')}${active('journal.html')}" href="about.html">عن ميدأرك ▾</a>
              <ul class="nav-dropdown">
                <li><a href="about.html"><span>قصة الأتيليه ورؤيتنا</span><span class="edition-note">STUDIO</span></a></li>
                <li><a href="testimonials.html"><span>آراء العملاء</span><span class="edition-note">REVIEWS</span></a></li>
                <li><a href="journal.html"><span>المجلة المعمارية</span><span class="edition-note">JOURNAL</span></a></li>
              </ul>
            </li>
            <li><a class="nav-link${active('contact.html')}" href="contact.html">تواصل معنا</a></li>
          </ul>
        </nav>
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <a class="btn btn--sm btn--ink" href="contact.html">احجز استشارة</a>
          <button type="button" id="nav-toggle" class="nav-toggle" aria-expanded="false" aria-controls="mobile-drawer">القائمة ☰</button>
        </div>
      </div>
    </header>

    <div id="mobile-drawer" class="mobile-drawer" aria-hidden="true">
      <div class="mobile-drawer__panel">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-family:var(--font-display);font-size:1.35rem;">ميدأرك الإسكندرية</strong>
          <button type="button" id="drawer-close" class="btn btn--sm">إغلاق</button>
        </div>
        <ul class="mobile-drawer__list">
          <li><a href="index.html"><span>الرئيسية</span><span class="edition-note">01</span></a></li>
          <li><a href="about.html"><span>عن ميدأرك</span><span class="edition-note">02</span></a></li>
          <li><a href="properties-sale.html"><span>عقارات للبيع</span><span class="edition-note">03</span></a></li>
          <li><a href="properties-rent.html"><span>عقارات للإيجار</span><span class="edition-note">04</span></a></li>
          <li><a href="architecture.html"><span>التصميم المعماري</span><span class="edition-note">05</span></a></li>
          <li><a href="interior-design.html"><span>التصميم الداخلي</span><span class="edition-note">06</span></a></li>
          <li><a href="templates.html"><span>قوالب المشاريع (أسعار مبدئية)</span><span class="edition-note">07</span></a></li>
          <li><a href="projects.html"><span>معرض المشاريع</span><span class="edition-note">08</span></a></li>
          <li><a href="project-detail.html"><span>تفاصيل المشروع</span><span class="edition-note">09</span></a></li>
          <li><a href="alexandria-2025.html"><span>خريطة الإسكندرية ٢٠٢٥</span><span class="edition-note">10</span></a></li>
          <li><a href="services.html"><span>خدماتنا المتكاملة</span><span class="edition-note">11</span></a></li>
          <li><a href="testimonials.html"><span>آراء العملاء</span><span class="edition-note">12</span></a></li>
          <li><a href="journal.html"><span>المجلة المعمارية</span><span class="edition-note">13</span></a></li>
          <li><a href="contact.html"><span>تواصل معنا وحجز استشارة</span><span class="edition-note">14</span></a></li>
        </ul>
      </div>
    </div>

    <main id="main-content">
      ${body}
    </main>

    <dialog id="quickview-dialog" class="atelier-dialog" aria-label="معاينة سريعة للوحدة">
      <div class="dialog-inner"></div>
    </dialog>
    <dialog id="article-dialog" class="atelier-dialog" aria-label="قراءة المقال المعماري">
      <div class="dialog-inner"></div>
    </dialog>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <h3>ميدأرك — MEDARC</h3>
            <p style="font-size:0.92rem;max-width:34ch;">دار سكندرية للعقارات والتصميم المعماري والداخلي. نجمع بين الوساطة العقارية المختارة (بيع وإيجار) والأتيليه الهندسي المتكامل في الإسكندرية عام ٢٠٢٥.</p>
            <p class="edition-note" style="color:oklch(78% 0.012 76);">المقر الرئيسي: ١٨ شارع أحمد شوقي، كفر عبده، الإسكندرية<br>صالة المبيعات: كورنيش سان ستيفانو · مصر</p>
          </div>
          <div>
            <h4>العقارات والأحياء</h4>
            <ul class="footer-links">
              <li><a href="properties-sale.html">عقارات للبيع في الإسكندرية</a></li>
              <li><a href="properties-rent.html">عقارات للإيجار الشهري والسنوي</a></li>
              <li><a href="alexandria-2025.html">خريطة أحياء الإسكندرية ٢٠٢٥</a></li>
              <li><a href="projects.html">معرض المشاريع المختارة</a></li>
              <li><a href="project-detail.html">تفاصيل مشروع ستانلي</a></li>
            </ul>
          </div>
          <div>
            <h4>الأتيليه المعماري</h4>
            <ul class="footer-links">
              <li><a href="architecture.html">التصميم المعماري والإنشائي</a></li>
              <li><a href="interior-design.html">التصميم الداخلي والديكور</a></li>
              <li><a href="templates.html">قوالب مشاريع بأسعار مبدئية</a></li>
              <li><a href="services.html">خدماتنا الهندسية والعقارية</a></li>
            </ul>
          </div>
          <div>
            <h4>عن الدار والتواصل</h4>
            <ul class="footer-links">
              <li><a href="about.html">عن ميدأرك الإسكندرية</a></li>
              <li><a href="testimonials.html">آراء وشهادات العملاء</a></li>
              <li><a href="journal.html">المجلة المعمارية ٢٠٢٥</a></li>
              <li><a href="contact.html">احجز استشارة خاصة</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ٢٠٢٥ ميدأرك للعقارات والتصميم المعماري — الإسكندرية، مصر. جميع الحقوق محفوظة.</span>
          <span>جميع الأسعار المعلنة مبدئية استرشادية قابلة للتحديث لحين التعاقد الرسمي.</span>
        </div>
      </div>
    </footer>
  </div>
  <script type="module" src="js/app.js"></script>
</body>
</html>`;
}

const PAGES = [
  {
    file: 'index.html',
    title: 'ميدأرك للعقارات والتصميم المعماري | الإسكندرية ٢٠٢٥',
    description: 'ميدأرك دار سكندرية للعقارات والتصميم المعماري والداخلي في الإسكندرية ٢٠٢٥ — بيع وإيجار، قوالب مشاريع بأسعار مبدئية، وتصميمات متوسطية معاصرة.',
    body: `
    <section id="hero-slider" class="hero-slider" aria-label="عرض المشاريع الرئيسية">
      <div class="hero-slides"></div>
      <div class="container hero-content">
        <div class="hero-grid">
          <div>
            <div id="hero-kicker" class="hero-kicker">ميدأرك للعقارات والتصميم المعماري — الإسكندرية ٢٠٢٥</div>
            <h1 id="hero-title">عمارة متوسطية معاصرة تليق بأفق الإسكندرية</h1>
            <p id="hero-subtitle">نصمم ونطور ونُسوق وحدات سكنية وتجارية وساحلية مختارة في أرقى أحياء الإسكندرية؛ من كفر عبده وستانلي حتى سان ستيفانو والساحل الشمالي.</p>
            <div class="hero-actions">
              <a id="hero-cta-1" class="btn btn--light" href="properties-sale.html">استعرض عقارات للبيع</a>
              <a id="hero-cta-2" class="btn btn--light" href="templates.html">قوالب المشاريع والأسعار المبدئية</a>
            </div>
          </div>
          <aside class="hero-plate-card" aria-live="polite">
            <div id="hero-plate-num" class="hero-plate-card__num">PLATE 01 · ALEXANDRIA 2025</div>
            <div id="hero-plate-title" class="hero-plate-card__title">أبراج ستانلي المتوسطية</div>
            <div class="hero-plate-card__meta">
              <span id="hero-plate-district">ستانلي · كورنيش الإسكندرية</span>
              <strong id="hero-plate-price">١٤,٨٠٠,٠٠٠ ج.م (مبدئي)</strong>
            </div>
          </aside>
        </div>
        <div class="hero-controls">
          <div id="hero-dots" class="hero-dots" role="tablist" aria-label="شرائح العرض الرئيسي"></div>
          <div class="hero-nav-btns">
            <button type="button" id="hero-prev" class="icon-btn" aria-label="الشريحة السابقة">→</button>
            <button type="button" id="hero-pause" class="icon-btn" aria-label="إيقاف أو تشغيل العرض التلقائي" aria-pressed="false">❚❚</button>
            <button type="button" id="hero-next" class="icon-btn" aria-label="الشريحة التالية">←</button>
          </div>
        </div>
      </div>
    </section>

    <div class="arch-marquee" aria-label="أحياء ومجالات ميدأرك الإسكندرية ٢٠٢٥">
      <div class="arch-marquee__track">
        <span class="arch-marquee__item">كفر عبده · المقر الرئيسي</span>
        <span class="arch-marquee__item">ستانلي · واجهات بحرية</span>
        <span class="arch-marquee__item">سان ستيفانو · ريزيدنس ومعارض</span>
        <span class="arch-marquee__item">سموحة · مقار إدارية</span>
        <span class="arch-marquee__item">جليم · بنتهاوس بانوراما</span>
        <span class="arch-marquee__item">رشدي · عمارة بوتيك</span>
        <span class="arch-marquee__item">الساحل الشمالي · فلل شاطئية</span>
        <span class="arch-marquee__item">قوالب معمارية بأسعار مبدئية ٢٠٢٥</span>
        <span class="arch-marquee__item">كفر عبده · المقر الرئيسي</span>
        <span class="arch-marquee__item">ستانلي · واجهات بحرية</span>
        <span class="arch-marquee__item">سان ستيفانو · ريزيدنس ومعارض</span>
        <span class="arch-marquee__item">سموحة · مقار إدارية</span>
      </div>
    </div>

    <section class="section section--paper" data-reveal>
      <div class="container">
        <div class="grid-2" style="align-items:start;">
          <div>
            <span class="wall-label"><strong>بيان ميدأرك ٢٠٢٥</strong> · ALEXANDRIA MANIFESTO</span>
            <h2 style="margin-top:0.6rem;">دار واحدة تجمع بين جمال العمارة المتوسطية وقيمة الاستثمار العقاري</h2>
            <p class="edition-note">الطبعة الأولى · الإسكندرية ٢٠٢٥ · كفر عبده / ستانلي / سموحة</p>
          </div>
          <div>
            <p class="dropcap">تأسست ميدأرك في قلب الإسكندرية عام ٢٠٢٥ لتسد الفجوة بين المكتب المعماري المتخصص والوساطة العقارية الموثوقة. نحن لا نعرض جدراناً فحسب؛ بل نصمم الفيلات والعمارات البوتيك، نُجهز المساحات الداخلية، ونُرشح لعملائنا أفضل الفرص السكنية والإدارية للبيع والإيجار وفق دراسة هندسية ومالية دقيقة.</p>
            <div style="display:flex;gap:1.5rem;flex-wrap:wrap;margin-top:1.5rem;">
              <a class="link-slate" href="about.html">اقرأ قصة ميدأرك بالكامل ←</a>
              <a class="link-slate" href="alexandria-2025.html">استكشف خريطة الإسكندرية ٢٠٢٥ ←</a>
            </div>
          </div>
        </div>

        <div class="stats-strip" style="margin-top:3.5rem;">
          <div class="stat-item">
            <div class="stat-item__num" data-count="56" data-suffix="+">56+</div>
            <div class="stat-item__label">مشروعاً ووحدة نشطة في الإسكندرية ٢٠٢٥</div>
          </div>
          <div class="stat-item">
            <div class="stat-item__num" data-count="8" data-suffix="">8</div>
            <div class="stat-item__label">أحياء رئيسية نغطيها بيعاً وإيجاراً</div>
          </div>
          <div class="stat-item">
            <div class="stat-item__num" data-count="14" data-suffix="">14</div>
            <div class="stat-item__label">قالب تصميم ومشروع جاهز للتخصيص</div>
          </div>
          <div class="stat-item">
            <div class="stat-item__num" data-count="98" data-suffix="٪">98٪</div>
            <div class="stat-item__label">نسبة رضا العملاء والالتزام بالجدول</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tinted" data-reveal>
      <div class="container">
        <div class="section-head">
          <div class="section-head__meta">
            <span class="wall-label"><strong>مختارات ٢٠٢٥</strong> · FEATURED LISTINGS</span>
            <h2 style="margin:0;">عقارات مختارة للبيع والإيجار في الإسكندرية</h2>
          </div>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
            <a class="btn btn--sm" href="properties-sale.html">كل عقارات للبيع</a>
            <a class="btn btn--sm" href="properties-rent.html">كل عقارات للإيجار</a>
          </div>
        </div>
        <div class="prelim-notice">
          <span><strong>ملاحظة تسعير مبدئي:</strong> جميع الأسعار المعلنة استرشادية لعام ٢٠٢٥ لحين التعديل والاعتماد النهائي عند المعاينة والتعاقد.</span>
          <a class="link-slate" href="templates.html">راجع قوالب المشاريع ←</a>
        </div>
        <div id="property-grid" class="grid-3" data-mode="all" data-limit="6"></div>
      </div>
    </section>

    <section class="section section--paper" data-reveal>
      <div class="container">
        <div class="section-head">
          <div class="section-head__meta">
            <span class="wall-label"><strong>قوالب جاهزة للتنفيذ</strong> · ARCHITECTURAL TEMPLATES</span>
            <h2 style="margin:0;">قوالب مشاريع معمارية بأسعار مبدئية واضحة</h2>
          </div>
          <a class="btn btn--sm btn--ink" href="templates.html">استعرض جميع القوالب</a>
        </div>
        <div id="templates-grid" class="grid-3" data-limit="3"></div>
      </div>
    </section>

    <section class="section section--tinted" data-reveal>
      <div class="container">
        <div class="section-head">
          <div class="section-head__meta">
            <span class="wall-label"><strong>حضورنا في المدينة</strong> · ALEXANDRIA 2025 DISTRICTS</span>
            <h2 style="margin:0;">تغطية ميدانية لأرقى أحياء الإسكندرية</h2>
          </div>
          <a class="link-slate" href="alexandria-2025.html">دليل الإسكندرية ٢٠٢٥ الكامل ←</a>
        </div>
        <div id="district-rail" class="chip-group" style="margin-bottom:1.75rem;"></div>
        <div id="district-stage"></div>
      </div>
    </section>

    <section class="section section--paper" data-reveal>
      <div class="container">
        <div class="section-head">
          <div class="section-head__meta">
            <span class="wall-label"><strong>لوحة الخامات</strong> · ATELIER MATERIAL STRIPS</span>
            <h2 style="margin:0;">خامات طبيعية مُختبرة لمناخ البحر المتوسط</h2>
          </div>
          <a class="link-slate" href="architecture.html">صفحة التصميم المعماري ←</a>
        </div>
        <div id="material-strip-rail" class="strip-rail" role="tablist"></div>
        <div id="material-strip-panel"></div>
      </div>
    </section>

    <section class="section section--tinted" data-reveal>
      <div class="container">
        <div class="section-head">
          <div class="section-head__meta">
            <span class="wall-label"><strong>شهادات حقيقية</strong> · CLIENT VOICES</span>
            <h2 style="margin:0;">آراء عملائنا في الإسكندرية</h2>
          </div>
          <a class="link-slate" href="testimonials.html">جميع قصص النجاح ←</a>
        </div>
        <div id="testimonials-grid" class="grid-3" data-limit="3"></div>
      </div>
    </section>

    <section class="section section--paper" data-reveal>
      <div class="container">
        <div class="stock stock--framed">
          <div class="grid-2" style="align-items:center;">
            <div>
              <span class="wall-label"><strong>دعوة لزيارة الأتيليه</strong> · KAFR ABDO STUDIO</span>
              <h2 style="margin-top:0.5rem;">هل تخطط لشراء أو تأجير أو تصميم مشروعك القادم في الإسكندرية؟</h2>
              <p class="lead">احجز جلسة استشارية فردية مع فريقنا المعماري والعقاري في مقر كفر عبده أو عبر اجتماع مرئي لمناقشة احتياجاتك والميزانية المبدئية.</p>
            </div>
            <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:flex-end;">
              <a class="btn btn--ink" href="contact.html">احجز موعدك الآن</a>
              <a class="btn" href="services.html">تعرّف على خدماتنا</a>
            </div>
          </div>
        </div>
      </div>
    </section>`,
  },
  {
    file: 'about.html',
    title: 'عن ميدأرك الإسكندرية ٢٠٢٥ | قصتنا وفلسفتنا المعمارية',
    description: 'تعرف على دار ميدأرك للعقارات والتصميم المعماري في الإسكندرية ٢٠٢٥ — فريقنا، فلسفتنا المتوسطية، ومقرنا في كفر عبده.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb" aria-label="مسار الصفحة"><a href="index.html">الرئيسية</a> / <span>عن ميدأرك</span></nav>
        <span class="wall-label"><strong>EST. 2025 · ALEXANDRIA</strong> · ABOUT THE HOUSE</span>
        <h1 style="margin-top:0.5rem;">عمارة هادئة، وساطة أمينة، وهوية سكندرية أصيلة</h1>
        <p class="lead">بدأت ميدأرك في الإسكندرية عام ٢٠٢٥ كأتيليه معماري ودار عقارية متكاملة تجمع بين دقة المهندس وبصيرة المستشار العقاري.</p>
      </div>
    </section>
    <section class="section section--paper" data-reveal>
      <div class="container grid-2" style="align-items:center;">
        <div class="mat-frame">
          <div class="mat-frame__media"><img src="assets/images/prop-timber-atrium.jpg" alt="أتيليه ميدأرك المعماري بالإسكندرية"></div>
          <div class="mat-frame__caption"><span>أتيليه كفر عبده — الإسكندرية ٢٠٢٥</span><span class="edition-note">PLATE AB-01</span></div>
        </div>
        <div>
          <h2>لماذا أسسنا ميدأرك في الإسكندرية؟</h2>
          <p class="dropcap">لطالما كانت الإسكندرية مدينة للعمارة الرفيعة والنسب المتزنة. في عام ٢٠٢٥ أطلقنا ميدأرك لإعادة هذا المعيار عبر منظومة موحدة: نصمم المباني السكنية والتجارية، نشرف على تشطيبها بخامات صادقة، ونوفر لعملائنا وحدات مختارة للبيع والإيجار بشفافية كاملة في التسعير والتوثيق.</p>
          <p>يعمل داخل الأتيليه فريق متعدد التخصصات من المعماريين والمهندسين الإنشائيين ومصممي الديكور ومستشاري الاستثمار العقاري لتقديم تجربة سلسة من الفكرة الأولى حتى استلام المفتاح.</p>
        </div>
      </div>
    </section>
    <section class="section section--tinted" data-reveal>
      <div class="container">
        <div class="section-head">
          <div class="section-head__meta">
            <span class="wall-label"><strong>مبادئ العمل</strong> · FOUR PILLARS</span>
            <h2 style="margin:0;">أربع ركائز تحكم كل مشروع في ميدأرك</h2>
          </div>
        </div>
        <ul class="ruled">
          <li class="ruled-row"><span class="edition-note">01</span><strong>مقاومة المناخ البحري</strong><span>كل واجهة وتشطيب يُختار لتحمل الرطوبة والملوحة لسنوات طويلة.</span><span class="edition-note">COASTAL</span></li>
          <li class="ruled-row"><span class="edition-note">02</span><strong>شفافية التسعير المبدئي</strong><span>نعلن الأسعار المبدئية بوضوح منذ اليوم الأول دون رسوم خفية.</span><span class="edition-note">CLARITY</span></li>
          <li class="ruled-row"><span class="edition-note">03</span><strong>فحص هندسي وقانوني</strong><span>لا نعرض أي وحدة للبيع أو الإيجار قبل التأكد من أوراقها وسلامتها الإنشائية.</span><span class="edition-note">TRUST</span></li>
          <li class="ruled-row"><span class="edition-note">04</span><strong>جمال هادئ يدوم</strong><span>نبتعد عن الزخارف المؤقتة ونصمم فراغات تحافظ على قيمتها الجمالية والمالية.</span><span class="edition-note">TIMELESS</span></li>
        </ul>
      </div>
    </section>
    <section class="section section--paper" data-reveal>
      <div class="container">
        <div class="section-head">
          <div class="section-head__meta">
            <span class="wall-label"><strong>قيادات الأتيليه</strong> · STUDIO LEADERSHIP</span>
            <h2 style="margin:0;">الفريق المعماري والعقاري في الإسكندرية ٢٠٢٥</h2>
          </div>
        </div>
        <div id="team-grid" class="grid-4"></div>
      </div>
    </section>`,
  },
  {
    file: 'properties-sale.html',
    title: 'عقارات للبيع في الإسكندرية ٢٠٢٥ | ميدأرك العقارية',
    description: 'تصفح شقق وفيلات وبنتهاوس ومقار إدارية للبيع في ستانلي وكفر عبده وجليم وسموحة وسان ستيفانو بأسعار مبدئية ٢٠٢٥ وحاسبة تقسيط.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <span>عقارات للبيع</span></nav>
        <span class="wall-label"><strong>SALE CATALOG 2025</strong> · ALEXANDRIA</span>
        <h1 style="margin-top:0.5rem;">عقارات مختارة للبيع في الإسكندرية ٢٠٢٥</h1>
        <p class="lead">فيلات مستقلة، شقق بحرية، بنتهاوس، ومقار إدارية مفحوصة هندسياً وقانونياً في أرقى أحياء المدينة.</p>
      </div>
    </section>
    <section class="section section--paper">
      <div class="container">
        <div class="prelim-notice">
          <span><strong>تنويه:</strong> جميع أسعار البيع المعروضة أسعار مبدئية لعام ٢٠٢٥ لحين التحديث النهائي وفق نظام السداد وتاريخ التعاقد.</span>
          <span id="catalog-count" class="edition-note"></span>
        </div>
        <div class="filter-bar" role="search" aria-label="تصفية عقارات للبيع">
          <div class="field">
            <label for="filter-search">بحث بالاسم أو المواصفات</label>
            <input id="filter-search" type="search" placeholder="مثال: ستانلي، فيلا، بحر...">
          </div>
          <div class="field">
            <label for="filter-district">الحي</label>
            <select id="filter-district">
              <option value="all">جميع أحياء الإسكندرية</option>
              <option value="ستانلي">ستانلي</option>
              <option value="كفر عبده">كفر عبده</option>
              <option value="جليم">جليم</option>
              <option value="سان ستيفانو">سان ستيفانو</option>
              <option value="رشدي">رشدي</option>
              <option value="سموحة">سموحة</option>
              <option value="المنتزه">المنتزه</option>
              <option value="الساحل الشمالي">الساحل الشمالي</option>
            </select>
          </div>
          <div class="field">
            <label for="filter-type">نوع الوحدة</label>
            <select id="filter-type">
              <option value="all">كل الأنواع</option>
              <option value="شقة فاخرة">شقة فاخرة</option>
              <option value="فيلا مستقلة">فيلا مستقلة</option>
              <option value="بنتهاوس">بنتهاوس</option>
              <option value="دوبلكس">دوبلكس</option>
              <option value="تاون هاوس">تاون هاوس</option>
              <option value="شاليه ساحلي">شاليه ساحلي</option>
              <option value="مقر إداري">مقر إداري</option>
            </select>
          </div>
          <div class="field">
            <label for="filter-sort">الترتيب</label>
            <select id="filter-sort">
              <option value="featured">الأكثر تميزاً</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
              <option value="area-desc">المساحة: الأكبر أولاً</option>
            </select>
          </div>
        </div>
        <div id="property-grid" class="grid-3" data-mode="sale"></div>
      </div>
    </section>
    <section class="section section--tinted" data-reveal>
      <div class="container">
        <div class="stock stock--framed">
          <span class="wall-label"><strong>حاسبة التقسيط المبدئية</strong> · INSTALLMENT ESTIMATOR</span>
          <h2 style="margin-top:0.5rem;">احسب خطة السداد التقديرية</h2>
          <form id="installment-calc" class="grid-3" style="margin-top:1.5rem;">
            <div class="field">
              <label for="calc-price">سعر الوحدة المبدئي (ج.م)</label>
              <input id="calc-price" type="number" value="14800000" min="1000000" step="250000">
            </div>
            <div class="field">
              <label for="calc-down">نسبة المقدم (%)</label>
              <input id="calc-down" type="number" value="20" min="10" max="80">
            </div>
            <div class="field">
              <label for="calc-years">عدد سنوات التقسيط</label>
              <input id="calc-years" type="number" value="5" min="1" max="10">
            </div>
          </form>
          <div class="stats-strip" style="margin-top:2rem;">
            <div class="stat-item"><div id="res-down" class="stat-item__num">—</div><div class="stat-item__label">قيمة المقدم</div></div>
            <div class="stat-item"><div id="res-financed" class="stat-item__num">—</div><div class="stat-item__label">المبلغ المتبقي</div></div>
            <div class="stat-item"><div id="res-monthly" class="stat-item__num">—</div><div class="stat-item__label">القسط الشهري التقديري</div></div>
            <div class="stat-item"><div id="res-quarterly" class="stat-item__num">—</div><div class="stat-item__label">القسط الربع سنوي</div></div>
          </div>
        </div>
      </div>
    </section>`,
  },
  {
    file: 'properties-rent.html',
    title: 'عقارات للإيجار في الإسكندرية ٢٠٢٥ | ميدأرك العقارية',
    description: 'شقق مفروشة، فيلات دبلوماسية، مقار إدارية ومعارض تجارية للإيجار الشهري والسنوي والموسمي في الإسكندرية ٢٠٢٥.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <span>عقارات للإيجار</span></nav>
        <span class="wall-label"><strong>CURATED LEASING 2025</strong> · ALEXANDRIA</span>
        <h1 style="margin-top:0.5rem;">عقارات للإيجار السكني والإداري والموسمي</h1>
        <p class="lead">وحدات جاهزة للسكن الفوري أو التشغيل الإداري بعقود موثقة وإدارة صيانة مستمرة من ميدأرك.</p>
      </div>
    </section>
    <section class="section section--paper">
      <div class="container">
        <div class="prelim-notice">
          <span><strong>مرونة التعاقد:</strong> تتوفر عقود سنوية، شهرية للشركات والمغتربين، وموسمية لصيف ٢٠٢٥ بأسعار مبدئية قابلة للتفاوض حسب المدة.</span>
          <span id="catalog-count" class="edition-note"></span>
        </div>
        <div class="filter-bar" role="search" aria-label="تصفية عقارات للإيجار">
          <div class="field">
            <label for="filter-search">ابحث في الإيجارات</label>
            <input id="filter-search" type="search" placeholder="مفروش، سموحة، معرض...">
          </div>
          <div class="field">
            <label for="filter-district">الحي</label>
            <select id="filter-district">
              <option value="all">جميع الأحياء</option>
              <option value="ستانلي">ستانلي</option>
              <option value="سموحة">سموحة</option>
              <option value="كفر عبده">كفر عبده</option>
              <option value="سان ستيفانو">سان ستيفانو</option>
              <option value="رشدي">رشدي</option>
              <option value="الساحل الشمالي">الساحل الشمالي</option>
            </select>
          </div>
          <div class="field">
            <label for="filter-type">النوع</label>
            <select id="filter-type">
              <option value="all">الكل</option>
              <option value="شقة مفروشة">شقة مفروشة</option>
              <option value="مقر إداري">مقر إداري</option>
              <option value="فيلا مفروشة">فيلا مفروشة</option>
              <option value="معرض تجاري">معرض تجاري</option>
              <option value="استوديو فندقي">استوديو فندقي</option>
              <option value="شاليه صيفي">شاليه صيفي</option>
            </select>
          </div>
          <div class="field">
            <label for="filter-sort">الترتيب</label>
            <select id="filter-sort">
              <option value="featured">الأكثر تميزاً</option>
              <option value="price-asc">الإيجار: الأقل أولاً</option>
              <option value="price-desc">الإيجار: الأعلى أولاً</option>
              <option value="area-desc">المساحة: الأكبر أولاً</option>
            </select>
          </div>
        </div>
        <div id="property-grid" class="grid-3" data-mode="rent"></div>
      </div>
    </section>`,
  },
  {
    file: 'architecture.html',
    title: 'التصميم المعماري والإنشائي | أتيليه ميدأرك الإسكندرية',
    description: 'تصميم الفيلات والعمارات البوتيك والمشروعات الساحلية والتجارية بنمذجة BIM وواجهات مقاومة لمناخ الإسكندرية.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <span>التصميم المعماري</span></nav>
        <span class="wall-label"><strong>ARCHITECTURAL STUDIO</strong> · MEDARC ALEXANDRIA</span>
        <h1 style="margin-top:0.5rem;">التصميم المعماري والإنشائي بمعايير البحر المتوسط</h1>
        <p class="lead">من الفكرة المعمارية الأولى والرسومات التنفيذية BIM حتى استخراج التراخيص والإشراف الكامل على الموقع.</p>
      </div>
    </section>
    <section class="section section--paper" data-reveal>
      <div class="container">
        <div class="mat-frame">
          <img src="assets/brand/blueprint-elevation.svg" alt="مخطط واجهة معمارية لفيلا ساحلية من تصميم ميدأرك" style="width:100%;height:auto;">
          <div class="mat-frame__caption">
            <span>لوحة واجهة معمارية لفيلا متوسطية — مقياس ١:١٠٠</span>
            <span class="edition-note">PLATE MA-2025-ELV-01</span>
          </div>
        </div>
      </div>
    </section>
    <section class="section section--tinted" data-reveal>
      <div class="container">
        <div class="section-head">
          <div class="section-head__meta">
            <span class="wall-label"><strong>لوحة الخامات التفاعلية</strong> · MATERIAL BLOTTER STRIPS</span>
            <h2 style="margin:0;">اختر خامة لاستعراض مواصفاتها المعمارية</h2>
          </div>
        </div>
        <div id="material-strip-rail" class="strip-rail" role="tablist"></div>
        <div id="material-strip-panel"></div>
      </div>
    </section>
    <section class="section section--paper" data-reveal>
      <div class="container">
        <div class="section-head">
          <div class="section-head__meta">
            <span class="wall-label"><strong>منهجية العمل</strong> · 5 STAGES</span>
            <h2 style="margin:0;">مراحل التصميم المعماري في ميدأرك</h2>
          </div>
          <a class="btn btn--ink" href="templates.html">استعرض قوالب التصميم الجاهزة</a>
        </div>
        <ul class="ruled">
          <li class="ruled-row"><span class="edition-note">٠١</span><strong>دراسة الموقع والمناخ</strong><span>تحليل توجيه الشمس والرياح البحرية والارتفاعات المسموحة في حي الإسكندرية.</span><span class="edition-note">أسبوع ١</span></li>
          <li class="ruled-row"><span class="edition-note">٠٢</span><strong>الفكرة المعمارية والمناظير</strong><span>تطوير الكتلة المعمارية وتوزيع الفراغات مع مناظير ٣D واقعية.</span><span class="edition-note">أسبوع ٢ – ٤</span></li>
          <li class="ruled-row"><span class="edition-note">٠٣</span><strong>الرسومات التنفيذية BIM</strong><span>لوحات إنشائية وكهرباء وصحية وتكييف متناسقة دون تعارضات.</span><span class="edition-note">أسبوع ٥ – ٧</span></li>
          <li class="ruled-row"><span class="edition-note">٠٤</span><strong>جدول الكميات والميزانية</strong><span>تسعير دقيق للخامات والبنود لتفادي أي مفاجآت أثناء التنفيذ.</span><span class="edition-note">أسبوع ٨</span></li>
          <li class="ruled-row"><span class="edition-note">٠٥</span><strong>الإشراف الهندسي والتسليم</strong><span>زيارات ميدانية أسبوعية وتقارير جودة حتى الاستلام النهائي.</span><span class="edition-note">طوال التنفيذ</span></li>
        </ul>
      </div>
    </section>`,
  },
  {
    file: 'interior-design.html',
    title: 'التصميم الداخلي والديكور وتسليم المفتاح | ميدأرك الإسكندرية',
    description: 'تصميم داخلي وتشطيب متكامل تسليم مفتاح في الإسكندرية بباقات سيلفر وجولد وأتيليه سيجنتشر مع حاسبة تكلفة مبدئية.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <span>التصميم الداخلي</span></nav>
        <span class="wall-label"><strong>INTERIOR ATELIER</strong> · TURNKEY FINISHING</span>
        <h1 style="margin-top:0.5rem;">تصميم داخلي هادئ وتسليم مفتاح بمعايير الأتيليه</h1>
        <p class="lead">نحول الشقق والفيلات والمكاتب إلى فراغات دافئة تجمع بين الوظيفة اليومية والخامات الطبيعية الراقية.</p>
      </div>
    </section>
    <section class="section section--paper" data-reveal>
      <div class="container grid-3">
        <article class="stock">
          <span class="edition-note">PACKAGE 01 · SILVER</span>
          <h3 style="margin-top:0.5rem;">باقة سيلفر الهندسية</h3>
          <p>تشطيب متكامل عالي الجودة للأرضيات والأسقف والإضاءة والتأسيسات المعتمدة.</p>
          <p style="font-family:var(--font-display);font-size:1.35rem;color:var(--color-ink);">٧,٥٠٠ – ٩,٥٠٠ ج.م / م²</p>
          <span class="prelim-tag">سعر مبدئي ٢٠٢٥ لحين المعاينة</span>
        </article>
        <article class="stock stock--framed">
          <span class="edition-note" style="color:var(--color-accent);">PACKAGE 02 · GOLD (الأكثر طلباً)</span>
          <h3 style="margin-top:0.5rem;">باقة جولد المعمارية</h3>
          <p>رخام وتجاليد خشبية، إضاءة معمارية مخفية، ومطابخ وحمامات بتجهيزات أوروبية.</p>
          <p style="font-family:var(--font-display);font-size:1.35rem;color:var(--color-ink);">١٠,٥٠٠ – ١٣,٥٠٠ ج.م / م²</p>
          <span class="prelim-tag">سعر مبدئي ٢٠٢٥ لحين المعاينة</span>
        </article>
        <article class="stock">
          <span class="edition-note">PACKAGE 03 · ATELIER SIGNATURE</span>
          <h3 style="margin-top:0.5rem;">باقة أتيليه سيجنتشر</h3>
          <p>ترافرتين طبيعي، جير معماري، نجارة بلوط مخصصة، ونظام منزل ذكي KNX متكامل.</p>
          <p style="font-family:var(--font-display);font-size:1.35rem;color:var(--color-ink);">١٤,٥٠٠ – ١٩,٠٠٠ ج.م / م²</p>
          <span class="prelim-tag">سعر مبدئي ٢٠٢٥ لحين المعاينة</span>
        </article>
      </div>
    </section>
    <section class="section section--paper" data-reveal>
      <div class="container">
        <div class="section-head">
          <div class="section-head__meta">
            <span class="wall-label"><strong>مقارنة تفاعلية</strong> · BEFORE &amp; AFTER ATELIER</span>
            <h2 style="margin:0;">اسحب للمقارنة بين التصميم المعماري والتشطيب النهائي</h2>
          </div>
        </div>
        <div class="compare-stage" data-compare data-cursor="اسحب" style="--split:52%;">
          <img src="assets/images/prop-villa-cavrois.jpg" alt="قبل التجديد المعماري">
          <div class="compare-after">
            <img src="assets/images/hero-coastal-lobby.jpg" alt="بعد التشطيب بأتيليه ميدأرك">
          </div>
          <div class="compare-handle" aria-hidden="true"><div class="compare-knob">⇄</div></div>
          <span class="compare-tag compare-tag--before">المساحة قبل التطوير</span>
          <span class="compare-tag compare-tag--after">تشطيب أتيليه ميدأرك ٢٠٢٥</span>
        </div>
      </div>
    </section>
    <section id="estimator" class="section section--tinted" data-reveal>
      <div class="container">
        <div class="stock stock--framed">
          <span class="wall-label"><strong>حاسبة التشطيب المبدئية</strong> · INTERACTIVE ESTIMATOR</span>
          <h2 style="margin-top:0.5rem;">قدّر ميزانية تشطيب وحدتك خلال ثوانٍ</h2>
          <form id="interior-calc" class="grid-2" style="margin-top:1.5rem;">
            <div class="field">
              <label for="int-area">مساحة الوحدة (بالمتر المربع)</label>
              <input id="int-area" type="number" value="220" min="50" max="2000" step="10">
            </div>
            <div class="field">
              <label for="int-tier">مستوى التشطيب المطلوب</label>
              <select id="int-tier">
                <option value="silver">باقة سيلفر (٧,٥٠٠ – ٩,٥٠٠ ج.م/م²)</option>
                <option value="gold" selected>باقة جولد (١٠,٥٠٠ – ١٣,٥٠٠ ج.م/م²)</option>
                <option value="atelier">باقة أتيليه سيجنتشر (١٤,٥٠٠ – ١٩,٠٠٠ ج.م/م²)</option>
              </select>
            </div>
          </form>
          <div id="int-result" style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--color-ink);"></div>
        </div>
      </div>
    </section>`,
  },
  {
    file: 'templates.html',
    title: 'قوالب ومشاريع معمارية جاهزة بأسعار مبدئية | ميدأرك ٢٠٢٥',
    description: 'قوالب مشاريع فلل وعمارات بوتيك وشاليهات وتشطيب داخلي بأسعار مبدئية واضحة لحين التعديل والتخصيص في الإسكندرية ٢٠٢٥.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <span>قوالب المشاريع</span></nav>
        <span class="wall-label"><strong>PROJECT TEMPLATES 2025</strong> · PRELIMINARY PRICING</span>
        <h1 style="margin-top:0.5rem;">قوالب مشاريع جاهزة بأسعار مبدئية قابلة للتخصيص</h1>
        <p class="lead">اختر قالباً معمارياً مدروساً مسبقاً لتوفير الوقت والتكلفة مع وضوح كامل في الأسعار المبدئية لحين تعديلها وفق قطعة أرضك.</p>
      </div>
    </section>
    <section class="section section--paper">
      <div class="container">
        <div class="prelim-notice">
          <span><strong>ملاحظة هامة:</strong> جميع أسعار القوالب المنشورة أدناه أسعار مبدئية لعام ٢٠٢٥ لحين تغييرها وتحديثها بعد المعاينة وتحديد نطاق التخصيص.</span>
          <div class="field" style="min-width:210px;">
            <label for="tpl-category">تصفية القوالب حسب النوع</label>
            <select id="tpl-category">
              <option value="all">جميع القوالب</option>
              <option value="فلل سكنية">فلل سكنية</option>
              <option value="عمارات بوتيك">عمارات بوتيك</option>
              <option value="ساحلي ومصيفي">ساحلي ومصيفي</option>
              <option value="تصميم داخلي">تصميم داخلي</option>
              <option value="تجاري وإداري">تجاري وإداري</option>
              <option value="ترميم وتطوير">ترميم وتطوير</option>
            </select>
          </div>
        </div>
        <div id="templates-grid" class="grid-3"></div>
      </div>
    </section>`,
  },
  {
    file: 'projects.html',
    title: 'معرض مشاريع ميدأرك ٢٠٢٥ | الإسكندرية والساحل الشمالي',
    description: 'استعرض معرض مشاريع ميدأرك المعمارية والعقارية لعام ٢٠٢٥ في ستانلي وكفر عبده وسموحة وسان ستيفانو والساحل الشمالي.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <span>معرض المشاريع</span></nav>
        <span class="wall-label"><strong>PORTFOLIO ARCHIVE 2025</strong> · SELECTED WORKS</span>
        <h1 style="margin-top:0.5rem;">معرض المشاريع السكنية والتجارية والساحلية</h1>
        <p class="lead">توثيق بصري لأبرز الوحدات والمشروعات التي صممها أو يسوّقها أتيليه ميدأرك في الإسكندرية خلال عام ٢٠٢٥.</p>
      </div>
    </section>
    <section class="section section--paper">
      <div class="container">
        <div id="portfolio-cat-rail" class="chip-group" style="margin-bottom:2rem;">
          <button type="button" class="chip-btn is-selected" data-cat="all">جميع المشاريع (١٨)</button>
          <button type="button" class="chip-btn" data-cat="sale">للبيع</button>
          <button type="button" class="chip-btn" data-cat="rent">للإيجار</button>
          <button type="button" class="chip-btn" data-cat="فلل وقصور">فلل وقصور</button>
          <button type="button" class="chip-btn" data-cat="سكني بحري">سكني بحري</button>
          <button type="button" class="chip-btn" data-cat="تجاري وإداري">تجاري وإداري</button>
          <button type="button" class="chip-btn" data-cat="ساحلي ومصيفي">ساحلي ومصيفي</button>
        </div>
        <div id="property-grid" class="grid-3" data-mode="all"></div>
      </div>
    </section>`,
  },
  {
    file: 'project-detail.html',
    title: 'تفاصيل المشروع | ميدأرك الإسكندرية ٢٠٢٥',
    description: 'تفاصيل كاملة للمشروع والوحدة العقارية: المساحات، المواصفات المعمارية، الأسعار المبدئية، وخيارات حجز المعاينة.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <a href="projects.html">المشاريع</a> / <span id="detail-crumb">تفاصيل المشروع</span></nav>
        <span class="wall-label"><strong>PROJECT DOSSIER</strong> · ALEXANDRIA 2025</span>
        <h1 id="detail-h1" style="margin-top:0.5rem;">أبراج ستانلي المتوسطية — جناح بحري بانورامي</h1>
      </div>
    </section>
    <section class="section section--paper">
      <div id="project-detail-mount" class="container"></div>
    </section>`,
  },
  {
    file: 'alexandria-2025.html',
    title: 'الإسكندرية ٢٠٢٥ — خريطة الأحياء ومؤشر الأسعار | ميدأرك',
    description: 'دليل ميدأرك الشامل لأحياء الإسكندرية ٢٠٢٥: كفر عبده، ستانلي، سان ستيفانو، جليم، رشدي، سموحة، المنتزه، والساحل الشمالي.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <span>الإسكندرية ٢٠٢٥</span></nav>
        <span class="wall-label"><strong>ALEXANDRIA 2025 INTELLIGENCE</strong> · NEIGHBORHOODS</span>
        <h1 style="margin-top:0.5rem;">خريطة الإسكندرية العقارية والمعمارية لعام ٢٠٢٥</h1>
        <p class="lead">قراءة ميدانية لثمانية أحياء رئيسية: متوسط أسعار المتر المبدئية، العائد الإيجاري المتوقع، والطابع المعماري لكل حي.</p>
      </div>
    </section>
    <section class="section section--paper">
      <div class="container">
        <div id="district-rail" class="chip-group" style="margin-bottom:2rem;"></div>
        <div id="district-stage"></div>
      </div>
    </section>
    <section class="section section--tinted" data-reveal>
      <div class="container">
        <h2>مؤشر الأسعار المبدئي لأحياء الإسكندرية ٢٠٢٥</h2>
        <div style="overflow-x:auto;">
          <table class="atelier-table">
            <thead>
              <tr><th>الحي</th><th>متوسط سعر المتر (مبدئي)</th><th>متوسط الإيجار الشهري</th><th>العائد الإيجاري التقديري</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>ستانلي</strong></td><td>٥٨,٠٠٠ – ٧٥,٠٠٠ ج.م</td><td>٦٠,٠٠٠ – ١٢٠,٠٠٠ ج.م</td><td>٩.٢٪ سنوياً</td></tr>
              <tr><td><strong>كفر عبده</strong></td><td>٥٢,٠٠٠ – ٦٨,٠٠٠ ج.م</td><td>٥٥,٠٠٠ – ١٥٠,٠٠٠ ج.م</td><td>٨.٥٪ سنوياً</td></tr>
              <tr><td><strong>سان ستيفانو</strong></td><td>٥٥,٠٠٠ – ٧٢,٠٠٠ ج.م</td><td>٦٥,٠٠٠ – ١٤٠,٠٠٠ ج.م</td><td>٩.٠٪ سنوياً</td></tr>
              <tr><td><strong>جليم</strong></td><td>٤٨,٠٠٠ – ٦٢,٠٠٠ ج.م</td><td>٤٨,٠٠٠ – ٩٥,٠٠٠ ج.م</td><td>٨.٨٪ سنوياً</td></tr>
              <tr><td><strong>سموحة</strong></td><td>٤٢,٠٠٠ – ٥٨,٠٠٠ ج.م</td><td>٤٥,٠٠٠ – ١١٠,٠٠٠ ج.م</td><td>٩.٦٪ (مقار إدارية)</td></tr>
              <tr><td><strong>رشدي</strong></td><td>٤٤,٠٠٠ – ٥٦,٠٠٠ ج.م</td><td>٣٨,٠٠٠ – ٧٢,٠٠٠ ج.م</td><td>٨.٢٪ سنوياً</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>`,
  },
  {
    file: 'services.html',
    title: 'خدمات ميدأرك العقارية والهندسية | الإسكندرية ٢٠٢٥',
    description: 'الوساطة العقارية بيع وإيجار، التصميم المعماري والإنشائي، التشطيب الداخلي، القوالب الجاهزة، وإدارة الأصول للمغتربين.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <span>خدماتنا</span></nav>
        <span class="wall-label"><strong>INTEGRATED SERVICES</strong> · SIX DISCIPLINES</span>
        <h1 style="margin-top:0.5rem;">منظومة خدمات عقارية ومعمارية تحت سقف واحد</h1>
        <p class="lead">نرافق عملاءنا في كل خطوة: من اختيار الأرض أو الوحدة وحتى التصميم والتشطيب وإدارة العائد الإيجاري.</p>
      </div>
    </section>
    <section class="section section--paper">
      <div class="container grid-3">
        <article class="stock"><span class="edition-note">01 · SALES</span><h3>الوساطة العقارية — بيع وشراء</h3><p>تسويق واختيار الشقق البحرية والفيلات والمقار الإدارية مع مراجعة قانونية وهندسية شاملة.</p><a class="link-slate" href="properties-sale.html">تصفح عقارات للبيع ←</a></article>
        <article class="stock"><span class="edition-note">02 · LEASING</span><h3>الإيجارات السكنية والتجارية</h3><p>تأجير الوحدات المفروشة والفيلات والمكاتب والمعارض بعقود موثقة وإدارة صيانة دورية.</p><a class="link-slate" href="properties-rent.html">تصفح عقارات للإيجار ←</a></article>
        <article class="stock"><span class="edition-note">03 · ARCHITECTURE</span><h3>التصميم المعماري والإنشائي</h3><p>تصميم كامل بنمذجة BIM وواجهات مقاومة لمناخ الإسكندرية مع استخراج التراخيص.</p><a class="link-slate" href="architecture.html">الأتيليه المعماري ←</a></article>
        <article class="stock"><span class="edition-note">04 · INTERIORS</span><h3>التصميم الداخلي وتسليم المفتاح</h3><p>باقات تشطيب شفافة ولوحات خامات طبيعية وإشراف يومي حتى استلام المفتاح.</p><a class="link-slate" href="interior-design.html">باقات التشطيب ←</a></article>
        <article class="stock"><span class="edition-note">05 · TEMPLATES</span><h3>قوالب المشاريع الجاهزة</h3><p>نماذج معمارية وعقارية مدروسة مسبقاً بأسعار مبدئية قابلة للتخصيص السريع.</p><a class="link-slate" href="templates.html">استعرض القوالب ←</a></article>
        <article class="stock"><span class="edition-note">06 · EXPAT ADVISORY</span><h3>إدارة الأصول للمغتربين</h3><p>خدمة متكاملة للمصريين بالخارج لشراء وتشطيب وتأجير وحداتهم بالإسكندرية بتقارير شهرية.</p><a class="link-slate" href="contact.html">احجز استشارة ←</a></article>
      </div>
    </section>`,
  },
  {
    file: 'testimonials.html',
    title: 'آراء العملاء وقصص النجاح | ميدأرك الإسكندرية ٢٠٢٥',
    description: 'شهادات موثقة من ملاك الفيلات والشقق والمستثمرين والمستأجرين مع ميدأرك في الإسكندرية ٢٠٢٥.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <span>آراء العملاء</span></nav>
        <span class="wall-label"><strong>CLIENT REVIEWS</strong> · ALEXANDRIA 2025</span>
        <h1 style="margin-top:0.5rem;">ماذا يقول عملاؤنا عن تجربتهم مع ميدأرك؟</h1>
        <p class="lead">شهادات حقيقية من ملاك وحدات ومستثمرين ومطورين تعاملوا مع فريقنا العقاري والمعماري في الإسكندرية.</p>
      </div>
    </section>
    <section class="section section--paper">
      <div class="container">
        <div id="testimonials-grid" class="grid-3"></div>
      </div>
    </section>
    <section class="section section--tinted" data-reveal>
      <div class="container">
        <form id="review-form" class="stock stock--framed">
          <span class="wall-label"><strong>شارك تجربتك</strong> · ADD YOUR REVIEW</span>
          <h2 style="margin-top:0.5rem;">أضف رأيك حول تجربتك مع ميدأرك</h2>
          <div class="grid-2" style="margin-top:1rem;">
            <div class="field">
              <label for="rev-name">الاسم *</label>
              <input id="rev-name" type="text" required placeholder="مثال: م. خالد العطار">
            </div>
            <div class="field">
              <label for="rev-project">اسم المشروع أو الحي</label>
              <input id="rev-project" type="text" placeholder="مثال: فيلا كفر عبده / شقة ستانلي">
            </div>
          </div>
          <div class="field" style="margin-top:1rem;">
            <label for="rev-quote">رأيك وتجربتك *</label>
            <textarea id="rev-quote" rows="3" required placeholder="اكتب انطباعك عن التصميم أو المعاينة أو التسليم..."></textarea>
          </div>
          <div style="display:flex;align-items:center;gap:1rem;margin-top:1.25rem;flex-wrap:wrap;">
            <button type="submit" class="btn btn--ink">نشر الشهادة فوراً</button>
            <span id="review-status" role="status" aria-live="polite" style="color:var(--color-accent);font-size:0.9rem;"></span>
          </div>
        </form>
      </div>
    </section>`,
  },
  {
    file: 'journal.html',
    title: 'المجلة المعمارية وأخبار السوق ٢٠٢٥ | ميدأرك الإسكندرية',
    description: 'مقالات وتحليلات معمارية وعقارية حول سوق الإسكندرية ٢٠٢٥، العمارة الساحلية، الخامات الطبيعية، والعائد الاستثماري.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <span>المجلة المعمارية</span></nav>
        <span class="wall-label"><strong>MEDARC JOURNAL</strong> · 2025 INSIGHTS</span>
        <h1 style="margin-top:0.5rem;">المجلة المعمارية وتحليلات عقارات الإسكندرية ٢٠٢٥</h1>
        <p class="lead">دراسات قصيرة ومقالات عملية يكتبها مهندسو ومستشارو ميدأرك حول العمارة الساحلية والاستثمار العقاري الذكي.</p>
      </div>
    </section>
    <section class="section section--paper">
      <div class="container">
        <div id="journal-cat-rail" class="chip-group" style="margin-bottom:2rem;">
          <button type="button" class="chip-btn is-selected" data-jcat="all">جميع المقالات</button>
          <button type="button" class="chip-btn" data-jcat="سوق الإسكندرية ٢٠٢٥">سوق الإسكندرية ٢٠٢٥</button>
          <button type="button" class="chip-btn" data-jcat="عمارة ساحلية">عمارة ساحلية</button>
          <button type="button" class="chip-btn" data-jcat="تصميم داخلي">تصميم داخلي</button>
          <button type="button" class="chip-btn" data-jcat="قوالب وميزانية">قوالب وميزانية</button>
          <button type="button" class="chip-btn" data-jcat="استثمار وإيجار">استثمار وإيجار</button>
          <button type="button" class="chip-btn" data-jcat="تراث سكندري">تراث سكندري</button>
        </div>
        <div id="journal-grid" class="grid-3"></div>
      </div>
    </section>`,
  },
  {
    file: 'contact.html',
    title: 'تواصل معنا وحجز استشارة | ميدأرك الإسكندرية ٢٠٢٥',
    description: 'احجز موعد استشارة معمارية أو معاينة عقارية في مقر ميدأرك بكفر عبده أو صالة سان ستيفانو بالإسكندرية.',
    body: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb"><a href="index.html">الرئيسية</a> / <span>تواصل معنا</span></nav>
        <span class="wall-label"><strong>BOOKING &amp; STUDIO</strong> · KAFR ABDO, ALEXANDRIA</span>
        <h1 style="margin-top:0.5rem;">احجز استشارتك المعمارية أو معاينتك العقارية</h1>
        <p class="lead">اختر اليوم والوقت المناسبين لزيارة أتيليه كفر عبده أو لتحديد معاينة ميدانية لأي وحدة أو قالب مشروع.</p>
      </div>
    </section>
    <section class="section section--paper">
      <div class="container grid-2" style="align-items:start;">
        <form id="booking-form" class="stock stock--framed" novalidate>
          <span class="wall-label"><strong>بطاقة حجز الأتيليه</strong> · LETTERPRESS CARD</span>
          <h2 style="margin-top:0.5rem;">تأكيد موعد الاستشارة</h2>
          <div style="display:grid;gap:1.1rem;margin-top:1.25rem;">
            <div class="field">
              <label for="bk-name">الاسم الكامل *</label>
              <input id="bk-name" type="text" required placeholder="مثال: م. أحمد المنصوري">
              <span class="field-error" data-err="name" aria-live="polite"></span>
            </div>
            <div class="grid-2" style="gap:1rem;">
              <div class="field">
                <label for="bk-phone">رقم الهاتف (مصر) *</label>
                <input id="bk-phone" type="tel" required placeholder="01012345678">
                <span class="field-error" data-err="phone" aria-live="polite"></span>
              </div>
              <div class="field">
                <label for="bk-email">البريد الإلكتروني (اختياري)</label>
                <input id="bk-email" type="email" placeholder="name@example.com">
                <span class="field-error" data-err="email" aria-live="polite"></span>
              </div>
            </div>
            <div class="field">
              <label for="bk-service">نوع الخدمة المطلوبة *</label>
              <select id="bk-service" required>
                <option value="">— اختر الخدمة —</option>
                <option value="buy">شراء عقار في الإسكندرية</option>
                <option value="rent">استئجار وحدة سكنية أو إدارية</option>
                <option value="architectural-design">تصميم معماري وإنشائي</option>
                <option value="interior-design">تصميم داخلي وتشطيب تسليم مفتاح</option>
                <option value="template">طلب وتخصيص قالب مشروع جاهز</option>
              </select>
              <span class="field-error" data-err="service" aria-live="polite"></span>
            </div>
            <div>
              <span class="wall-label" style="margin-bottom:0.5rem;">اختر اليوم المفضل</span>
              <div class="chip-group">
                <button type="button" class="chip-btn" data-day="السبت">السبت</button>
                <button type="button" class="chip-btn" data-day="الأحد">الأحد</button>
                <button type="button" class="chip-btn is-selected" data-day="الثلاثاء">الثلاثاء</button>
                <button type="button" class="chip-btn" data-day="الأربعاء">الأربعاء</button>
                <button type="button" class="chip-btn" data-day="الخميس">الخميس</button>
              </div>
            </div>
            <div>
              <span class="wall-label" style="margin-bottom:0.5rem;">اختر التوقيت</span>
              <div class="chip-group">
                <button type="button" class="chip-btn" data-time="11:00">١١:٠٠ ص</button>
                <button type="button" class="chip-btn is-selected" data-time="14:00">٢:٠٠ م</button>
                <button type="button" class="chip-btn" data-time="17:00">٥:٠٠ م</button>
                <button type="button" class="chip-btn" data-time="19:00">٧:٠٠ م</button>
              </div>
            </div>
            <div class="field">
              <label for="bk-notes">تفاصيل إضافية أو كود الوحدة</label>
              <textarea id="bk-notes" rows="3" placeholder="اكتب الحي المفضل، المساحة، أو كود القالب..."></textarea>
            </div>
            <button type="submit" class="btn btn--ink">تأكيد طلب الاستشارة</button>
            <div id="booking-status" role="status" aria-live="polite" style="font-size:0.92rem;color:var(--color-accent);"></div>
          </div>
        </form>

        <aside style="display:flex;flex-direction:column;gap:1.5rem;">
          <div class="stock">
            <h3>مقارنا في الإسكندرية ٢٠٢٥</h3>
            <p><strong>أتيليه التصميم الرئيسي:</strong> ١٨ شارع أحمد شوقي، كفر عبده، الإسكندرية.</p>
            <p><strong>صالة المبيعات والإيجارات:</strong> كورنيش سان ستيفانو، الإسكندرية.</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-top:1rem;">
              <button type="button" class="btn btn--sm" data-copy="+2035462025">نسخ الهاتف: 03-5462025</button>
              <button type="button" class="btn btn--sm" data-copy="studio@medarc-alex.com">نسخ البريد الإلكتروني</button>
            </div>
          </div>
          <div class="stock">
            <h3>مواعيد استقبال الأتيليه</h3>
            <table class="atelier-table">
              <tbody>
                <tr><th>السبت – الأربعاء</th><td>١٠:٠٠ صباحاً – ٨:٠٠ مساءً</td></tr>
                <tr><th>الخميس</th><td>١٠:٠٠ صباحاً – ٦:٠٠ مساءً</td></tr>
                <tr><th style="color:var(--color-muted);">الجمعة</th><td style="color:var(--color-muted);">معاينات خاصة بموعد مسبق فقط</td></tr>
              </tbody>
            </table>
          </div>
          <div class="stock">
            <h3>أسئلة شائعة</h3>
            <details class="atelier-faq" open>
              <summary>هل الأسعار المعروضة على الموقع نهائية؟</summary>
              <p>جميع الأسعار المنشورة هي أسعار مبدئية استرشادية لعام ٢٠٢٥ لحين المعاينة الهندسية وتحديد خطة السداد أو التخصيص المطلوب.</p>
            </details>
            <details class="atelier-faq">
              <summary>هل يمكن تخصيص قوالب المشاريع لأرض بمساحة مختلفة؟</summary>
              <p>نعم، يقوم فريقنا المعماري بتعديل أبعاد القالب وتوزيعه الداخلي ليتوافق تماماً مع أبعاد أرضك واشتراطات الحي بالإسكندرية.</p>
            </details>
            <details class="atelier-faq">
              <summary>هل توفرون خدمة إدارة العقارات للمصريين بالخارج؟</summary>
              <p>نعم، نقدم عقوداً كاملة لتمثيل الملاك بالخارج في الشراء والتشطيب والتأجير مع تقارير شهرية مصورة.</p>
            </details>
          </div>
        </aside>
      </div>
    </section>`,
  },
];

for (const page of PAGES) {
  const html = layout(page);
  fs.writeFileSync(path.join(ROOT, page.file), html, 'utf8');
  console.log(`Built ${page.file} (${Buffer.byteLength(html)} bytes)`);
}
console.log(`Successfully built all ${PAGES.length} MedArc Alexandria 2025 pages.`);
