/* ============================================================
   TRUCXPRESS — interactions & scroll animation
   On desktop the home page also loads gsap + ScrollTrigger for the pinned hero.
   ============================================================ */
(function () {
  'use strict';
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- nav scroll state ---- */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- mobile menu ---- */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      })
    );
  }

  /* ---- back to top ---- */
  const toTop = document.querySelector('.to-top');
  if (toTop) {
    window.addEventListener('scroll', () => {
      toTop.classList.toggle('show', window.scrollY > 700);
    }, { passive: true });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }));
  }

  /* ---- card spotlight + 3D tilt ---- */
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      if (finePointer && !REDUCED && !card.classList.contains('no-tilt') && !card.closest('.hiw')) {
        const rx = ((y / r.height) - 0.5) * -8;
        const ry = ((x / r.width) - 0.5) * 10;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      }
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  /* ---- scroll reveals (the motion itself is CSS: .in in style.css) ---- */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      revealIO.unobserve(e.target);
      if (e.target.hasAttribute('data-stagger')) {
        Array.from(e.target.children).forEach((c, i) => { c.style.animationDelay = i * 0.1 + 's'; c.classList.add('in'); });
      } else e.target.classList.add('in');
    });
  // the huge top margin also catches anything a fast scroll or an anchor jump skipped past
  }, { rootMargin: '100000px 0px -12% 0px' });
  document.querySelectorAll('.reveal, .reveal-l, .reveal-r, [data-stagger]').forEach((el) => revealIO.observe(el));

  /* ---- home hero: pinned scroll story + 3D, desktop only ----
     Phones, tablets, reduced-motion and data-saver visitors keep the still
     poster and a normal hero; they download neither GSAP nor the 3D. */
  const cine = document.querySelector('.hero[data-cinematic]');
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const desktop = window.matchMedia('(min-width: 900px) and (pointer: fine)').matches;
  const loadScript = (src) => new Promise((ok, fail) => {
    const el = document.createElement('script');
    el.src = src; el.onload = ok; el.onerror = fail;
    document.head.appendChild(el);
  });
  if (cine && desktop && !saveData && !REDUCED) {
    loadScript('/assets/vendor/gsap.min.js')
      .then(() => loadScript('/assets/vendor/ScrollTrigger.min.js'))
      .then(startHero)
      .catch((e) => console.warn('Hero scroll story disabled:', e));
  }
  function startHero() {
    gsap.registerPlugin(ScrollTrigger);
    // keep tween clocks tied to real time so the scrub stays in step even
    // when the GPU is slow and the frame rate drops
    gsap.ticker.lagSmoothing(0);

    // scrub progress feeds the 3D scene via window.__heroP; the text phases
    // crossfade along the same timeline
    window.__heroP = 0;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cine,
        start: 'top top',
        end: '+=220%',   // a little over two screens of scroll, then the page continues
        scrub: 0.7,
        pin: true,
        onUpdate: (self) => { window.__heroP = self.progress; },
      },
    });
    tl.to('.hero .scroll-hint', { autoAlpha: 0, duration: 0.04 }, 0.02)
      .to('.hero-content', { autoAlpha: 0, y: -90, ease: 'power1.in', duration: 0.12 }, 0.05)
      .fromTo('.hero-phase.p2', { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 0.1, ease: 'power2.out' }, 0.33)
      .to('.hero-phase.p2', { autoAlpha: 0, y: -70, duration: 0.09, ease: 'power1.in' }, 0.49)
      .fromTo('.hero-phase.p3', { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 0.1, ease: 'power2.out' }, 0.74)
      .to('.hero-phase.p3', { autoAlpha: 0, duration: 0.08 }, 0.92);

    // the 3D scene itself (bundled from src/hero.js). It starts once the page
    // has loaded and painted, so it never delays the headline; the poster
    // still covers the wait and simply stays if the scene fails.
    const start3D = () => setTimeout(() => {
      import(cine.dataset.cinematic)
        .then((m) => m.initCinematicHero(cine.querySelector('.hero-canvas')))
        .catch((e) => console.warn('3D hero disabled:', e));
    }, 150);
    if (document.readyState === 'complete') start3D();
    else window.addEventListener('load', start3D, { once: true });
  }

  /* ---- How It Works: route truck, step states, tilt cards ---- */
  const hiwGrid = document.getElementById('hiw-steps');
  if (hiwGrid) {
    const hiwSteps = Array.from(hiwGrid.querySelectorAll('.step'));
    const hiwFill = document.getElementById('hiw-fill');
    const hiwTruck = document.getElementById('hiw-truck');
    const total = hiwSteps.length;
    const fourCols = () => getComputedStyle(hiwGrid).gridTemplateColumns.split(' ').length === total;

    const setStep = (idx) => {
      hiwSteps.forEach((s, i) => {
        s.classList.toggle('done', idx >= 0 && i < idx);
        s.classList.toggle('active', i === idx);
        s.querySelector('.status').textContent =
          i < idx ? 'Completed' : i === idx ? `Step ${i + 1} of ${total}` : '';
      });
      let pct = 0;
      if (idx >= 0) pct = fourCols() ? idx * (100 / total) : ((idx + 1) / total) * 100;
      hiwFill.style.width = pct + '%';
      // orb centres sit at 12.5% + n * 25% when the steps form one row
      hiwTruck.style.left = (fourCols() ? 50 / total + pct : pct) + '%';
    };
    hiwSteps.forEach((s, i) => {
      s.addEventListener('pointerenter', () => setStep(i));
      s.addEventListener('focus', () => setStep(i));
      s.addEventListener('click', () => setStep(i));
    });
    hiwGrid.addEventListener('pointerleave', () => setStep(-1));
    window.addEventListener('resize', () => setStep(hiwSteps.findIndex((s) => s.classList.contains('active'))));

    const fine = window.matchMedia('(pointer: fine)').matches;
    hiwSteps.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty('--mx', x + 'px');
        card.style.setProperty('--my', y + 'px');
        if (fine && !REDUCED) {
          card.style.transform =
            `rotateX(${((y / r.height) - 0.5) * -10}deg) rotateY(${((x / r.width) - 0.5) * 12}deg) translateY(-6px)`;
        }
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ---- dispatch fee calculator (home) ---- */
  const calc = document.getElementById('fee-calc');
  if (calc) {
    const $ = (id) => document.getElementById(id);
    const gross = $('calc-gross'), rate = $('calc-rate');
    const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
    // build.py puts the real TrucXpress rate in data-rate once it is known
    const fixed = parseFloat(calc.dataset.rate);
    if (fixed) rate.value = fixed;
    const update = () => {
      const g = +gross.value, r = +rate.value;
      $('calc-gross-out').textContent = money(g);
      $('calc-rate-out').textContent = r + '%';
      $('calc-fee').textContent = money(g * r / 100);
      $('calc-keep').textContent = money(g - g * r / 100);
    };
    gross.addEventListener('input', update);
    rate.addEventListener('input', update);
    update();
  }

  /* ---- phone action bar: WhatsApp / Email / Apply on every page ---- */
  if (!location.pathname.startsWith('/apply')) {
    const bar = document.createElement('nav');
    bar.className = 'action-bar';
    bar.setAttribute('aria-label', 'Quick contact');
    bar.innerHTML = '<a href="https://wa.me/13134593803" target="_blank" rel="noopener">WhatsApp</a>'
      + '<a href="mailto:info@trucxpress.com">Email</a><a class="go" href="/apply">Apply</a>';
    document.body.appendChild(bar);
  }

  /* ---- footer year ---- */
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
