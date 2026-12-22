(() => {
  const slides = [...document.querySelectorAll('.slide')];
  if (!slides.length) return;

  document.body.insertAdjacentHTML('beforeend', `
    <nav id="bottom-hud" class="font-mono text-xs" aria-label="Nawigacja prezentacji">
      <div id="top-progress-track" class="hud-progress" aria-hidden="true">
        <div id="top-progress-bar"></div>
      </div>
      <a href="/slides/" aria-label="Powrót do katalogu prezentacji" title="Katalog prezentacji">↩<span> /slides</span></a>
      <button id="open-list" aria-haspopup="dialog" aria-label="Spis slajdów" title="Spis slajdów (M)">☰<span> Spis slajdów</span></button>
      <span id="hud-counter" aria-live="polite" aria-atomic="true"></span>
      <span id="hud-slide-title" class="font-sans truncate"></span>
      <button id="btn-prev" aria-label="Poprzedni slajd">←<span> Poprzedni</span></button>
      <button id="btn-next" aria-label="Następny slajd"><span>Następny </span>→</button>
      <button id="open-grid" aria-haspopup="dialog" title="Siatka slajdów (G)">Siatka</button>
      <button id="print-deck">PDF / Drukuj</button>
      <button id="btn-theme" aria-pressed="false" aria-label="Ciemny motyw" title="Ciemny motyw (T)">◐<span> Motyw</span></button>
      <button id="fullscreen" aria-label="Pełny ekran" title="Pełny ekran (F)">⛶</button>
    </nav>
    <dialog id="overview" aria-labelledby="overview-title">
      <header>
        <h2 id="overview-title" class="font-serif text-3xl"></h2>
        <button id="close-overview" autofocus>Zamknij ×</button>
      </header>
      <div id="slide-links"></div>
      <p class="text-xs text-muted font-mono">← / → / Spacja · Slajdy　 M · Spis　 G · Siatka　 T · Motyw　 F · Pełny ekran　 Esc · Zamknij</p>
    </dialog>
  `);

  const byId = id => document.getElementById(id);
  const overview = byId('overview');
  const prev = byId('btn-prev');
  const next = byId('btn-next');
  const theme = byId('btn-theme');
  const fullscreen = byId('fullscreen');
  const number = n => String(n).padStart(2, '0');
  let current = 0;

  slides.forEach((slide, i) => {
    slide.setAttribute('aria-label', `${i + 1} z ${slides.length}. ${slide.dataset.title}`);
    const button = document.createElement('button');
    button.textContent = `${number(i + 1)} · ${slide.dataset.title}`;
    button.onclick = () => {
      overview.close();
      show(i);
    };
    byId('slide-links').append(button);
  });

  function show(index) {
    if (!slides[index]) return;
    slides[current].classList.remove('active');
    current = index;
    const slide = slides[index];
    slide.classList.add('active');
    slide.scrollTop = 0;
    window.scrollTo(0, 0);
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    byId('hud-counter').textContent = `${number(index + 1)} / ${number(slides.length)}`;
    byId('hud-slide-title').textContent = slide.dataset.title;
    byId('top-progress-bar').style.width = (index + 1) * 100 / slides.length + '%';
    const hash = '#slide-' + (index + 1);
    if (location.hash !== hash) history.replaceState(null, '', hash);
  }

  function showFromUrl() {
    const match = /^#slide-(\d+)$/.exec(location.hash);
    const index = match ? Number(match[1]) - 1 : 0;
    overview.close();
    show(slides[index] ? index : 0);
  }

  function openOverview(grid) {
    overview.classList.toggle('is-grid', grid);
    byId('overview-title').textContent = grid ? 'Wszystkie slajdy' : 'Spis slajdów';
    const links = byId('slide-links').children;
    for (const link of links) link.removeAttribute('aria-current');
    links[current].setAttribute('aria-current', 'step');
    overview.showModal();
    links[current].focus();
  }

  prev.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  byId('open-list').onclick = () => openOverview(false);
  byId('open-grid').onclick = () => openOverview(true);
  byId('close-overview').onclick = () => overview.close();
  overview.onclick = event => {
    const bounds = overview.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) overview.close();
  };
  byId('print-deck').onclick = () => window.print();
  theme.onclick = () => {
    const dark = document.documentElement.classList.toggle('dark');
    theme.setAttribute('aria-pressed', String(dark));
  };
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.onclick = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  };

  window.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.isComposing) return;
    const key = e.key.toLowerCase();
    if (overview.open) {
      if (key === 'm' || key === 'g') overview.close();
      return;
    }
    if (e.target.closest('input, textarea, select, [contenteditable]')) return;
    if (key === ' ' && e.target.closest('button, a')) return;
    switch (key) {
      case 'arrowright': case 'pagedown': case ' ': show(current + 1); break;
      case 'arrowleft': case 'pageup': show(current - 1); break;
      case 'home': show(0); break;
      case 'end': show(slides.length - 1); break;
      case 'm': openOverview(false); break;
      case 'g': openOverview(true); break;
      case 't': theme.click(); break;
      case 'f': if (!fullscreen.hidden) fullscreen.click(); break;
      default: return;
    }
    e.preventDefault();
  });

  const viewport = byId('presentation-viewport');
  let start;
  viewport.addEventListener('touchstart', e => {
    start = e.touches.length === 1 && !e.target.closest('button, a, input') ? e.touches[0] : null;
  }, { passive: true });
  viewport.addEventListener('touchcancel', () => { start = null; });
  viewport.addEventListener('touchend', e => {
    if (!start) return;
    const dx = start.clientX - e.changedTouches[0].clientX;
    const dy = start.clientY - e.changedTouches[0].clientY;
    start = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      show(current + Math.sign(dx));
    }
  }, { passive: true });

  window.addEventListener('hashchange', showFromUrl);
  showFromUrl();
})();
