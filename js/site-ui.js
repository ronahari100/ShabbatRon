/* ==========================================================================
   ShabbatRon — Unified UI Enhancement Script (site-ui.js)
   1. Animated mobile drawer label (תפריט ↔ ✕ סגור) + tap-outside scrim
   2. Smart single "להורדה" pill in fixed sticky header (zero duplicates!)
   3. Instant segmented controls synced to #o-screen / #o-state + soft watch crossfade
   4. Interactive Review Dots (#10)
   5. Gentle Scroll Reveal (#8)
   6. Native Web Share + Clipboard fallback (#6)
   7. Auto-focus device search when arriving via #dev-q
   ========================================================================== */
(() => {
  const mq = window.matchMedia('(max-width: 820px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.querySelector('nav');
  const menuBtn = document.querySelector('.menu-btn');
  const headerDl = document.querySelector('.header-dl');

  /* Toast helper */
  let toastEl = null;
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'ui-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-open'), 2600);
  }

  /* 1. Mobile Menu Button Label + Tap-Outside Scrim */
  if (menuBtn && nav) {
    const scrim = document.createElement('div');
    scrim.className = 'mob-nav-scrim';
    scrim.setAttribute('aria-hidden', 'true');
    document.body.appendChild(scrim);

    scrim.addEventListener('click', () => {
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    const syncMenu = () => {
      const open = nav.classList.contains('open');
      const isEn = document.documentElement.lang === 'en';
      menuBtn.textContent = open ? (isEn ? '✕ Close' : '✕ סגור') : (isEn ? 'Menu' : 'תפריט');
      scrim.classList.toggle('is-open', open && mq.matches);
    };
    new MutationObserver(syncMenu).observe(nav, { attributes: true, attributeFilter: ['class'] });
    mq.addEventListener('change', syncMenu);
    if (typeof onLang !== 'undefined') onLang.push(syncMenu);
    syncMenu();
  }

  /* 2. Smart Single "להורדה" Pill in Fixed Sticky Header (Zero Duplicates!) */
  if (headerDl) {
    const pageDownloadTargets = [
      document.querySelector('.hero .btn-main'),
      document.querySelector('#price .btn-main'),
      document.getElementById('download'),
      document.querySelector('.dev-next .btn-main')
    ].filter(Boolean);

    const visibleCtas = new Set();

    const syncHeaderDl = () => {
      const suppressed = visibleCtas.size > 0;
      headerDl.classList.toggle('is-suppressed', suppressed);
      headerDl.setAttribute('aria-hidden', String(suppressed));
      headerDl.tabIndex = suppressed ? -1 : 0;
    };

    if (pageDownloadTargets.length > 0 && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) visibleCtas.add(e.target);
            else visibleCtas.delete(e.target);
          });
          syncHeaderDl();
        },
        { threshold: 0.05 }
      );
      pageDownloadTargets.forEach((el) => obs.observe(el));
    } else {
      // No on-page download CTA (e.g. guide.html) -> always visible!
      syncHeaderDl();
    }
  }

  /* 3. Instant Segmented Controls (outside <label>) + Soft Watch Crossfade (#9) */
  const bigFace = document.getElementById('big-face');
  let pulseTimer = null;
  function pulseWatch() {
    if (!bigFace || reducedMotion) return;
    bigFace.classList.add('is-switching');
    clearTimeout(pulseTimer);
    pulseTimer = setTimeout(() => bigFace.classList.remove('is-switching'), 160);
  }

  function attachSegmented(selectId) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    const label = sel.closest('label');
    if (!label) return;
    label.classList.add('has-seg');

    const wrap = document.createElement('div');
    wrap.className = 'seg-wrap';
    wrap.setAttribute('role', 'group');

    const syncButtons = () => {
      wrap.innerHTML = '';
      Array.from(sel.options).forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'seg-btn';
        btn.textContent = opt.textContent;
        btn.setAttribute('aria-pressed', String(sel.value === opt.value));
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (sel.value !== opt.value) {
            pulseWatch();
            sel.value = opt.value;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
          }
          syncButtons();
        });
        wrap.appendChild(btn);
      });
    };

    sel.addEventListener('change', syncButtons);
    if (typeof onLang !== 'undefined') onLang.push(syncButtons);
    label.insertAdjacentElement('afterend', wrap);
    syncButtons();
  }

  attachSegmented('o-screen');
  attachSegmented('o-state');

  const thumbs = document.getElementById('thumbs');
  const swatches = document.getElementById('swatches');
  if (thumbs) thumbs.addEventListener('click', (e) => { if (e.target.closest('button')) pulseWatch(); });
  if (swatches) swatches.addEventListener('click', (e) => { if (e.target.closest('button')) pulseWatch(); });

  /* 4. Interactive Dots Indicator for Mobile Reviews Carousel (#10) */
  const quotesList = document.querySelector('.quotes');
  const dotsWrap = document.getElementById('reviewDots');
  if (quotesList && dotsWrap) {
    const cards = Array.from(quotesList.querySelectorAll('li.card'));
    const dots = cards.map((card, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'review-dot';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(i === 0));
      btn.setAttribute('aria-label', `ביקורת ${i + 1}`);
      btn.addEventListener('click', () => {
        card.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      });
      dotsWrap.appendChild(btn);
      return btn;
    });

    const syncDots = () => {
      const listRect = quotesList.getBoundingClientRect();
      const center = listRect.left + listRect.width / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - center);
        if (dist < bestDist) { bestDist = dist; bestIdx = i; }
      });
      dots.forEach((d, i) => d.setAttribute('aria-selected', String(i === bestIdx)));
    };

    quotesList.addEventListener('scroll', () => requestAnimationFrame(syncDots), { passive: true });
  }

  /* 5. Gentle Scroll Reveal (#8) */
  const revealTargets = document.querySelectorAll('.reveal');
  if (revealTargets.length > 0) {
    if (!reducedMotion && 'IntersectionObserver' in window) {
      const revObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-revealed');
              revObs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      revealTargets.forEach((el) => revObs.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add('is-revealed'));
    }
  }

  /* 6. Native Web Share Button + Clipboard Fallback (#6) */
  document.querySelectorAll('.share-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const isEn = document.documentElement.lang === 'en';
      const shareData = {
        title: 'ShabbatRon — מצב שבת לשעוני Garmin',
        text: isEn
          ? 'Check out ShabbatRon — Shabbat mode for Garmin watches (always-on time, full lock, parasha & Shabbat times):'
          : 'מכיר את ShabbatRon? אפליקציית מצב שבת לשעוני Garmin (נעילה מלאה, שעה תמידית, פרשת השבוע וזמני שבת):',
        url: 'https://shabbatron.com/'
      };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText('https://shabbatron.com/');
        }
        showToast(isEn ? 'Link copied: ShabbatRon.com' : 'הקישור הועתק: ShabbatRon.com');
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        showToast(isEn ? 'Share link: ShabbatRon.com' : 'קישור לשיתוף: ShabbatRon.com');
      }
    });
  });

  /* 7. Auto-focus device search when navigating to devices.html#dev-q */
  if (location.hash === '#dev-q') {
    const q = document.getElementById('dev-q');
    if (q) setTimeout(() => q.focus({ preventScroll: false }), 250);
  }

  /* 8. מדידת כניסות ולחיצות על "להורדה" ב-GoatCounter (בלי עוגיות).
     לוח הנתונים: https://shabbatron.goatcounter.com . פועל רק באתר עצמו (לא בבדיקות מקומיות). */
  const GOATCOUNTER = 'shabbatron';
  if (GOATCOUNTER && location.hostname === 'shabbatron.com') {
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://gc.zgo.at/count.js';
    tag.dataset.goatcounter = `https://${GOATCOUNTER}.goatcounter.com/count`;
    document.head.append(tag);
    /* מאיזה כפתור לחצו: download-hero, download-header, download-price וכו' */
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="https://apps.garmin.com/"]');
      if (!link || !window.goatcounter || !window.goatcounter.count) return;
      const area = link.closest('header, footer, section, .hero, main');
      const place = link.classList.contains('header-dl') ? 'header'
        : area ? area.id || area.classList[0] || area.tagName.toLowerCase() : 'page';
      window.goatcounter.count({ path: `download-${place}`, title: 'Download click', event: true });
    }, true);
  }
})();
