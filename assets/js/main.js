/* Clínica Moreira · interações do site */
(() => {
  'use strict';

  // ---- Contato -------------------------------------------------------------
  // Número e mensagem do WhatsApp num lugar só. Troque aqui se a clínica usar outro número.
  const WHATSAPP = '5542988150530';
  const MENSAGEM = 'Olá! Vim pelo site e gostaria de agendar uma avaliação na Clínica Moreira.';
  const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM)}`;

  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = waHref;
    a.target = '_blank';
    a.rel = 'noopener';
  });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Entrada do hero -----------------------------------------------------
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('is-ready')));

  // ---- Navegação -----------------------------------------------------------
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  const floatBtn = document.querySelector('.wa-float');
  const hero = document.querySelector('.hero');

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only').textContent = open ? 'Fechar menu' : 'Abrir menu';
    menu.hidden = !open;
  };
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1101px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
    if (hero && floatBtn) floatBtn.classList.toggle('is-visible', hero.getBoundingClientRect().bottom < 0);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Leque de situações --------------------------------------------------
  const fan = document.querySelector('[data-fan]');
  if (fan) {
    const stage = fan.querySelector('[data-fan-stage]');
    const cards = [...stage.children];
    const total = cards.length;
    const indexEl = fan.querySelector('[data-fan-index]');
    fan.querySelector('[data-fan-total]').textContent = total;
    let active = 0;

    const layout = () => {
      const w = window.innerWidth;
      const spread = Math.min(250, Math.max(118, w * 0.2));
      cards.forEach((card, i) => {
        let d = i - active;
        if (d > total / 2) d -= total;
        if (d < -total / 2) d += total;
        const a = Math.abs(d);
        card.style.setProperty('--x', `${d * spread}px`);
        card.style.setProperty('--y', `${a * a * 10 + a * 18}px`);
        card.style.setProperty('--r', `${d * 8}deg`);
        card.style.setProperty('--s', String(1 - a * 0.06));
        card.style.setProperty('--z', String(20 - a));
        card.style.setProperty('--o', a > 2 ? '0' : '1');
        card.classList.toggle('is-active', d === 0);
        card.setAttribute('aria-current', d === 0 ? 'true' : 'false');
      });
      indexEl.textContent = active + 1;
    };
    const go = (n) => { active = (n + total) % total; layout(); };

    fan.classList.add('is-fan');
    layout();

    fan.querySelector('[data-fan-prev]').addEventListener('click', () => go(active - 1));
    fan.querySelector('[data-fan-next]').addEventListener('click', () => go(active + 1));
    cards.forEach((card, i) => card.addEventListener('click', () => { if (i !== active) go(i); }));
    stage.tabIndex = 0;
    stage.setAttribute('aria-label', 'Situações. Use as setas do teclado para navegar.');
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
    });

    // arrastar no celular
    let startX = null;
    stage.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    stage.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
      startX = null;
    });
    stage.addEventListener('pointercancel', () => { startX = null; });

    let t;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(layout, 120); });
  }

  // ---- Órbita dos tratamentos ---------------------------------------------
  const orbit = document.querySelector('[data-orbit]');
  if (orbit) {
    if (reduce || !('IntersectionObserver' in window)) {
      orbit.classList.add('is-in');
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { orbit.classList.add('is-in'); io.disconnect(); }
        });
      }, { threshold: 0.2 });
      io.observe(orbit);
    }
  }
})();
