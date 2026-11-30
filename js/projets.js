/* Section Projets : cartes, filtres et carrousels (images + vidéos).
   Les données sont dans js/projets-data.js — ce fichier-ci n'a pas besoin d'être modifié. */
(() => {
  const projets = window.PROJETS || [];
  const grid = document.getElementById('pgrid');
  if (!grid) return;

  const CATEGORIES = { web: 'Web', iot: 'IoT & embarqué', ia: 'Intelligence artificielle', creatif: 'Jeu & multimédia' };
  const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const liensValides = (p) => (p.liens || []).filter((l) => l.url && !l.url.includes('TODO'));

  /* ---------- Diapositives ---------- */
  const slideHTML = (p, m, i) => {
    if (m.video) {
      return `<li class="carousel__slide carousel__slide--video">
        <video controls playsinline preload="none"${m.poster ? ` poster="${esc(m.poster)}"` : ''} aria-label="${esc(m.alt || 'Vidéo de démonstration : ' + p.titre)}">
          <source src="${esc(m.video)}" type="video/mp4">
          Votre navigateur ne peut pas lire cette vidéo.
        </video>
      </li>`;
    }
    return `<li class="carousel__slide">
      <img src="${esc(m.src)}" alt="${esc(m.alt || p.titre + ' — capture ' + (i + 1))}" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async" width="1600" height="1000">
    </li>`;
  };
  const sketchHTML = (p) => {
    const c = p.croquis || { viewBox: '0 0 400 220', label: p.titre, svg: '' };
    return `<li class="carousel__slide carousel__slide--sketch">
      <svg viewBox="${c.viewBox}" class="mock" role="img" aria-label="${esc(c.label)}"><g class="draw" fill="none">${c.svg}</g></svg>
    </li>`;
  };

  const carouselHTML = (p) => {
    const medias = p.images || [];
    const n = medias.length || 1;
    const hasVideo = medias.some((m) => m.video);
    const slides = medias.length ? medias.map((m, i) => slideHTML(p, m, i)).join('') : sketchHTML(p);
    const controls = n > 1 ? `
      <button class="carousel__btn carousel__btn--prev" type="button" aria-label="Image précédente : ${esc(p.titre)}">‹</button>
      <button class="carousel__btn carousel__btn--next" type="button" aria-label="Image suivante : ${esc(p.titre)}">›</button>
      <div class="carousel__dots">${Array.from({ length: n }, (_, i) =>
        `<button type="button" aria-label="Image ${i + 1} sur ${n}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('')}</div>
      <span class="carousel__count" aria-hidden="true">1 / ${n}</span>` : '';
    const badge = hasVideo ? '<span class="carousel__badge" aria-hidden="true">▶ Démo vidéo</span>' : '';
    return `<div class="carousel${hasVideo ? ' has-video' : ''}" data-count="${n}" role="group" aria-roledescription="carrousel" aria-label="Images du projet ${esc(p.titre)}">
      <ul class="carousel__track"${n > 1 ? ' tabindex="0"' : ''}>${slides}</ul>${badge}${controls}
    </div>`;
  };

  /* ---------- Comportement d'un carrousel ---------- */
  const initCarousel = (root) => {
    const n = Number(root.dataset.count);
    if (n < 2) return;
    const track = root.querySelector('.carousel__track');
    const dots = [...root.querySelectorAll('.carousel__dots button')];
    const count = root.querySelector('.carousel__count');
    let index = 0;
    const pauseVideos = () => track.querySelectorAll('video').forEach((v) => v.pause());
    const go = (i) => {
      index = (i + n) % n;   // après la dernière image, on revient à la première
      pauseVideos();
      track.scrollTo({ left: track.clientWidth * index, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    const sync = () => {
      index = Math.round(track.scrollLeft / track.clientWidth);
      dots.forEach((d, k) => (k === index ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
      count.textContent = `${index + 1} / ${n}`;
    };
    let t;
    track.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(sync, 60); }, { passive: true });
    root.querySelector('.carousel__btn--prev').addEventListener('click', () => go(index - 1));
    root.querySelector('.carousel__btn--next').addEventListener('click', () => go(index + 1));
    dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
    track.addEventListener('keydown', (e) => {
      if (e.target !== track) return;          // laisse les touches à la vidéo quand elle a le focus
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });
    // Ordinateur : on peut aussi faire glisser les images à la souris (pas sur une vidéo)
    let startX = null, startScroll = 0;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.target.closest('video')) return;
      startX = e.clientX; startScroll = track.scrollLeft;
      track.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', (e) => { if (startX !== null) track.scrollLeft = startScroll - (e.clientX - startX); });
    window.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      track.classList.remove('is-dragging');
      go(Math.abs(dx) > 50 ? index + (dx < 0 ? 1 : -1) : index);
    });
  };

  /* ---------- Cartes ---------- */
  const meta = (k, v) => (v ? `<li><span>${k}</span>${esc(v)}</li>` : '');
  const githubIcon = '<svg class="ico" aria-hidden="true"><use href="#i-github"/></svg>';
  grid.innerHTML = projets.map((p) => {
    const tech = (p.technologies || []).map((t) => `<li>${esc(t)}</li>`).join('');
    const liens = liensValides(p);
    const infos = meta('Quand', p.date) + meta('Cadre', p.cadre) + meta('Équipe', p.equipe) + meta('Mon rôle', p.role);
    return `
    <article class="pcard${p.vedette ? ' pcard--vedette' : ''}" data-cat="${p.categorie}" id="projet-${p.id}" data-reveal>
      ${carouselHTML(p)}
      <div class="pcard__body">
        <p class="tag${p.enCours ? ' tag--live' : ''}">${esc(p.badge)}</p>
        <h3 class="pcard__title">${esc(p.titre)}</h3>
        <p class="pcard__text">${esc(p.accroche)}</p>
        ${infos ? `<ul class="pcard__meta">${infos}</ul>` : ''}
        ${tech ? `<ul class="tech-stack">${tech}</ul>` : ''}
        ${liens.length ? `<div class="project-actions">${liens.map((l) => `<a class="btn btn-sm btn-outline-primary" href="${esc(l.url)}" target="_blank" rel="noopener">${/github\.com/.test(l.url) ? githubIcon : ''} ${esc(l.texte)}<span class="sr"> du projet ${esc(p.titre)} (nouvel onglet)</span></a>`).join('')}</div>` : ''}
      </div>
    </article>`;
  }).join('');
  grid.querySelectorAll('.carousel').forEach(initCarousel);
  // Dès qu'une carte approche de l'écran, on charge toutes ses images (défilement fluide)
  if ('IntersectionObserver' in window) {
    const pre = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
      pre.unobserve(e.target);
    }), { rootMargin: '400px 0px' });
    grid.querySelectorAll('.carousel').forEach((c) => pre.observe(c));
  }

  /* ---------- Filtres ---------- */
  const filters = document.getElementById('pfilters');
  if (filters) {
    const counts = projets.reduce((acc, p) => ((acc[p.categorie] = (acc[p.categorie] || 0) + 1), acc), {});
    filters.innerHTML = [['tous', 'Tous', projets.length], ...Object.entries(CATEGORIES).filter(([k]) => counts[k]).map(([k, v]) => [k, v, counts[k]])]
      .map(([k, label, n], i) => `<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${label} <span class="count">${n}</span></button>`).join('');
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const f = btn.dataset.filter;
      filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      grid.classList.toggle('is-filtered', f !== 'tous');
      grid.querySelectorAll('.pcard').forEach((c) => { c.hidden = f !== 'tous' && c.dataset.cat !== f; });
    });
  }
})();
