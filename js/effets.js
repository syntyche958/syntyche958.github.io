/* Effets visuels (désactivés automatiquement si l'utilisateur a demandé moins d'animations) */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 1. Barre de progression de lecture */
  const bar = document.getElementById('progress-bar');
  const updateBar = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', updateBar, { passive: true });
  updateBar();

  if (reduce) {
    document.querySelectorAll('.counter').forEach((c) => { c.textContent = c.dataset.target + (c.dataset.suffix || ''); });
    return;
  }

  /* 2. Titre d'accueil : les mots apparaissent un à un */
  const h1 = document.querySelector('.hero h1');
  if (h1) {
    const words = h1.textContent.trim().split(/\s+/);
    h1.setAttribute('aria-label', h1.textContent.trim());
    h1.innerHTML = words.map((w, i) => `<span class="word" aria-hidden="true" style="--d:${i * 90}ms"><span>${w}</span></span>`).join(' ');
    const last = h1.querySelectorAll('.word');
    if (last.length) last[last.length - 1].classList.add('word--accent');
  }

  /* 3. Titres de zone « décodés » comme dans un terminal quand ils arrivent à l'écran */
  const glyphs = '<>/{}[]#$%&*+=?01';
  const decode = (el) => {
    const final = el.textContent;
    el.setAttribute('aria-label', final);
    let frame = 0;
    const total = 22;
    const run = () => {
      const progress = frame / total;
      el.textContent = [...final].map((ch, i) => {
        if (ch === ' ' || i / final.length < progress) return ch;
        return glyphs[Math.floor(Math.random() * glyphs.length)];
      }).join('');
      if (frame++ < total) requestAnimationFrame(run);
      else { el.textContent = final; el.removeAttribute('aria-label'); }
    };
    run();
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      decode(e.target);
      io.unobserve(e.target);
    }), { threshold: 0.6 });
    document.querySelectorAll('.section-heading h2, .contact-head h2').forEach((h) => io.observe(h));
  }

  /* 4. Compteurs qui défilent */
  const counters = document.querySelectorAll('.counter');
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.target, suffix = el.dataset.suffix || '';
      const t0 = performance.now(), dur = 1300;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + (k === 1 ? suffix : '');
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      co.unobserve(el);
    }), { threshold: 0.8 });
    counters.forEach((c) => { c.textContent = '0'; co.observe(c); });
  }

  /* 5. Frise du parcours : la ligne se dessine au défilement */
  const timeline = document.querySelector('.timeline');
  if (timeline) {
    const drawLine = () => {
      const r = timeline.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / r.height));
      timeline.style.setProperty('--line', k.toFixed(3));
      timeline.querySelectorAll('.timeline-item').forEach((item) => {
        item.classList.toggle('is-reached', item.getBoundingClientRect().top < innerHeight * 0.75);
      });
    };
    addEventListener('scroll', drawLine, { passive: true });
    drawLine();
  }

  /* 6. Filigranes « Zone 0X » qui glissent légèrement (effet de profondeur) */
  const zones = [...document.querySelectorAll('.world-zone')];
  const parallax = () => {
    zones.forEach((z) => {
      const r = z.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      z.style.setProperty('--px', ((r.top / innerHeight) * 60).toFixed(1) + 'px');
    });
  };
  addEventListener('scroll', parallax, { passive: true });
  parallax();

  if (!finePointer) return;   // les effets suivants ne concernent que la souris

  /* 7. Cartes en 3D qui suivent la souris, avec reflet lumineux */
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.tilt, .skill-card, .watch-card, .experience-card, .dev-console');
    document.querySelectorAll('.is-tilting').forEach((c) => { if (c !== card) { c.classList.remove('is-tilting'); c.style.transform = ''; } });
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const max = card.classList.contains('skill-card') ? 3 : card.classList.contains('dev-console') ? 5 : 7;
    card.classList.add('is-tilting');
    card.style.transform = `perspective(900px) rotateX(${((0.5 - y) * max).toFixed(2)}deg) rotateY(${((x - 0.5) * max).toFixed(2)}deg) translateY(-4px)`;
    card.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
    card.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
  }, { passive: true });
  document.addEventListener('pointerleave', () => document.querySelectorAll('.is-tilting').forEach((c) => { c.classList.remove('is-tilting'); c.style.transform = ''; }));

  /* 8. Boutons « magnétiques » qui suivent légèrement la souris */
  document.querySelectorAll('.btn-lg, .btn-send').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1)}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });
})();
