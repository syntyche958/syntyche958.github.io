/* Portfolio Syntyche Djuissi — interactions (sans dépendance) */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menu : ombre, rubrique active, menu mobile ---------- */
  const navbar = document.getElementById('nav');
  const links = [...document.querySelectorAll('.nav-link')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    const y = window.scrollY + 140;
    let current = '';
    // position réelle de chaque zone dans la page (offsetTop serait relatif au <main>)
    sections.forEach((s) => { if (y >= s.getBoundingClientRect().top + window.scrollY) current = s.id; });
    links.forEach((a) => {
      const on = a.getAttribute('href') === '#' + current;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    burger.querySelector('.sr').textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); burger.focus(); } });

  /* ---------- Halo qui suit la souris ---------- */
  document.addEventListener('pointermove', (e) => {
    document.documentElement.style.setProperty('--mx', e.clientX + 'px');
    document.documentElement.style.setProperty('--my', e.clientY + 'px');
  }, { passive: true });

  /* ---------- Apparition au défilement ---------- */
  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item, i) => { item.style.transitionDelay = (i % 4) * 90 + 'ms'; obs.observe(item); });
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ---------- Console : code qui s'écrit tout seul ---------- */
  const typing = document.getElementById('typing-code');
  if (typing) {
    const snippets = [
      "const developer = {\n  name: 'Syntyche',\n  role: 'Full-stack junior',\n  focus: ['web', 'data', 'UX'],\n  mindset: 'learn, build, improve'\n};",
      "function solveNeed(context) {\n  const data = model(context);\n  const app = buildInterface(data);\n  return testAndImprove(app);\n}",
      "stage.project('absences')\n  .analyseNeeds()\n  .designDatabase()\n  .buildTracking()\n  .shipBetterWorkflow();"
    ];
    if (reduceMotion) {
      typing.textContent = snippets[0];
    } else {
      let s = 0, c = 0, deleting = false;
      const tick = () => {
        const text = snippets[s];
        typing.textContent = text.slice(0, c) + (deleting ? '' : '|');
        if (!deleting && c < text.length) { c += 1; return setTimeout(tick, 22); }
        if (!deleting) { deleting = true; return setTimeout(tick, 1800); }
        if (c > 0) { c = Math.max(0, c - 2); return setTimeout(tick, 12); }
        deleting = false; s = (s + 1) % snippets.length; setTimeout(tick, 280);
      };
      tick();
    }
  }

  /* ---------- Fond animé de l'accueil (mots-clés qui tombent) ---------- */
  const canvas = document.getElementById('code-canvas');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    const tokens = ['{ }', '</>', 'SQL', 'API', 'JS', 'UX', 'git', 'run', 'test', 'data'];
    let particles = [];
    let visible = true;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(canvas.offsetWidth * ratio);
      canvas.height = Math.floor(canvas.offsetHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(42, Math.max(18, Math.floor(canvas.offsetWidth / 30)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.offsetWidth, y: Math.random() * canvas.offsetHeight,
        speed: 0.18 + Math.random() * 0.45, token: tokens[Math.floor(Math.random() * tokens.length)], alpha: 0.12 + Math.random() * 0.22
      }));
    };
    const draw = () => {
      if (visible) {
        ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
        ctx.font = '600 13px "JetBrains Mono", monospace';
        particles.forEach((p) => {
          p.y += p.speed;
          if (p.y > canvas.offsetHeight + 20) { p.y = -20; p.x = Math.random() * canvas.offsetWidth; }
          ctx.fillStyle = `rgba(160, 220, 255, ${p.alpha})`;
          ctx.fillText(p.token, p.x, p.y);
        });
      }
      requestAnimationFrame(draw);
    };
    // On n'anime que lorsque l'accueil est visible (économise la batterie)
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
    window.addEventListener('resize', resize);
    // Démarrage après le chargement complet, pour ne pas ralentir l'affichage
    const start = () => setTimeout(() => { resize(); draw(); }, 600);
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
  }

  /* ---------- Liens pas encore renseignés (TODO) : masqués pour éviter un lien cassé ---------- */
  document.querySelectorAll('a[href*="/TODO"]').forEach((a) => (a.closest('.ctile') || a).remove());

  /* ---------- Copier l'adresse e-mail ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2200);
  };
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try { await navigator.clipboard.writeText(value); }
      catch {
        const t = document.createElement('textarea');
        t.value = value; t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();
      }
      btn.classList.add('is-done');
      btn.querySelector('.copy__txt').textContent = 'Copié ✓';
      showToast('Adresse e-mail copiée dans le presse-papiers');
      setTimeout(() => { btn.classList.remove('is-done'); btn.querySelector('.copy__txt').textContent = 'Copier'; }, 2200);
    });
  });

  /* ---------- Formulaire de contact ---------- */
  const form = document.getElementById('form');
  if (!form) return;
  const status = document.getElementById('form-status');
  const sendBtn = form.querySelector('.btn-send');
  const sendLabel = form.querySelector('.btn-send__label');
  const message = form.elements.message;
  const counter = document.getElementById('message-count');
  const updateCount = () => {
    const n = message.value.length;
    counter.textContent = `${n} / 1000`;
    counter.classList.toggle('is-near', n > 900);
  };
  message.addEventListener('input', updateCount);

  const rules = {
    nom: (v) => v.trim().length >= 2 || 'Indiquez votre nom.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Adresse e-mail invalide.',
    message: (v) => v.trim().length >= 10 || 'Votre message doit faire au moins 10 caractères.',
  };
  const check = (field) => {
    const res = rules[field.name](field.value);
    const ok = res === true;
    field.setAttribute('aria-invalid', String(!ok));
    const ids = [field.name + '-err'];
    if (field.name === 'message') ids.push('message-count');
    field.setAttribute('aria-describedby', ids.join(' '));
    document.getElementById(field.name + '-err').textContent = ok ? '' : res;
    return ok;
  };
  Object.keys(rules).forEach((name) => form.elements[name].addEventListener('blur', (e) => check(e.target)));

  const setState = (state) => {
    form.dataset.state = state;
    sendBtn.disabled = state === 'sending';
    sendLabel.textContent = { idle: 'Envoyer le message', sending: 'Envoi en cours…', sent: 'Message envoyé ✓' }[state];
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = Object.keys(rules).map((n) => form.elements[n]);
    if (!fields.map(check).every(Boolean)) {
      form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
      fields.find((f) => f.getAttribute('aria-invalid') === 'true').focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    // Formulaire pas encore relié à Formspree : on ouvre la messagerie à la place
    if (form.action.includes('TODO')) {
      window.location.href = `mailto:syntychedjuissi@gmail.com?subject=${encodeURIComponent(d.sujet + ' — ' + d.nom)}&body=${encodeURIComponent(d.message + '\n\n' + d.nom + ' — ' + d.email)}`;
      return;
    }
    setState('sending');
    status.textContent = '';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      setState('sent');
      status.textContent = 'Merci ! Votre message est bien parti, je vous réponds très vite.';
      form.reset(); updateCount();
      setTimeout(() => setState('idle'), 4000);
    } catch {
      setState('idle');
      status.textContent = "Oups, l'envoi a échoué. Écrivez-moi directement à syntychedjuissi@gmail.com.";
    }
  });
})();
