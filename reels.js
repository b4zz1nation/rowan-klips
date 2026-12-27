(() => {
  'use strict';

  const gallery = document.getElementById('gallery');
  const episodes = window.rowanEpisodes;
  if (!gallery || !episodes?.length) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const total = episodes.length;
  const indexOf = id => episodes.findIndex(episode => episode.id === id);
  const clock = seconds => {
    const time = Math.max(0, Math.round(seconds) || 0);
    return Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0');
  };
  const arrows = '<svg aria-hidden="true" viewBox="0 0 30 30"><path d="M16 5L6 15l10 10M7 15l18-.5"/></svg>';

  gallery.innerHTML = `
    <div class="rk-layout">
      <button type="button" class="rk-arrow rk-prev" aria-label="Mga naunang video" aria-controls="rk-strip">${arrows}</button>
      <ol id="rk-strip" class="rk-strip" aria-label="Mga episode" tabindex="-1"></ol>
      <button type="button" class="rk-arrow rk-next" aria-label="Mga susunod na video" aria-controls="rk-strip">${arrows}</button>
      <div class="rk-toolbar">
        <label class="rk-picker">
          <span class="rk-count" aria-live="polite" aria-atomic="true"></span>
          <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M3 7l7 7 7-7"/></svg>
          <select aria-label="Pumili ng episode" aria-controls="rk-strip"></select>
        </label>
        <button class="rk-toggle" type="button" aria-controls="rk-strip">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path class="rk-pause" d="M5 4h5v16H5zM14 4h5v16h-5z"/>
            <path class="rk-play" d="M6 3l15 9-15 9z"/>
          </svg>
        </button>
      </div>
    </div>`;
  const find = selector => gallery.querySelector(selector);
  const strip = find('.rk-strip'), picker = find('select'), count = find('.rk-count');
  const prev = find('.rk-prev'), next = find('.rk-next'), toggle = find('.rk-toggle');
  let playing = !motion.matches, pageActive = true;

  const cards = episodes.map((episode, index) => {
    const item = document.createElement('li');
    item.className = 'rk-card';
    item.innerHTML = `
      <a class="rk-link">
        <h3></h3>
        <div class="rk-frame" aria-hidden="true">
          <img alt="" decoding="async">
          <video muted loop playsinline preload="none" disablepictureinpicture tabindex="-1"></video>
          <span class="rk-badge"></span>
          <span class="rk-watch">
            <svg viewBox="0 0 32 32"><path d="M10 6Q10 4 13 6L27 15Q29 16 26 18L12 27Q9 28 10 24Z"/></svg>
            Panoorin
          </span>
          <span class="rk-time"></span>
        </div>
      </a>`;
    const link = item.querySelector('a');
    const video = item.querySelector('video');
    const poster = item.querySelector('img');
    const duration = clock(episode.duration);
    link.href = 'watch.html?ep=' + encodeURIComponent(episode.id);
    link.setAttribute('aria-label', episode.title + '. Panoorin ang episode ' + episode.id + ', ' + duration);
    item.querySelector('h3').textContent = episode.title;
    item.querySelector('.rk-badge').textContent = 'EP ' + episode.id;
    item.querySelector('.rk-time').textContent = duration;
    video.muted = true;
    video.addEventListener('playing', () => { video.classList.add('rk-ready'); });
    video.addEventListener('error', () => { video.classList.remove('rk-ready'); });
    link.addEventListener('click', () => remember(index));
    picker.add(new Option(episode.id + ' · ' + episode.title, String(index)));
    strip.append(item);
    return { episode, item, link, video, poster, visible:false, requested:false };
  });

  // Only visible cards fetch MP4 previews. Keep just one neighbor per
  // side in memory and leave the posters in place on autoplay rejection.
  function syncMedia() {
    const active = pageActive && !document.hidden && !gallery.inert &&
      gallery.getAttribute('aria-hidden') !== 'true';
    cards.forEach((card, i) => {
      const { episode, video, poster } = card;
      if (card.visible && !poster.hasAttribute('src')) poster.src = episode.poster;
      const wanted = active && playing && card.visible;
      if (wanted && !card.requested) {
        if (!video.hasAttribute('src')) video.src = episode.preview;
        card.requested = true;
        video.play().catch(() => { /* A poster is also a complete watch link. */ });
      } else if (!wanted && card.requested) {
        card.requested = false;
        video.pause();
      }
      if (!wanted && (i < first - 1 || i > first + visible) && video.hasAttribute('src')) {
        video.classList.remove('rk-ready');
        video.removeAttribute('src');
        video.load();
      }
    });
  }
  function setPlayback(value) {
    playing = value;
    toggle.dataset.playing = String(playing);
    const label = playing ? 'I-pause ang mga preview' : 'I-play ang mga preview';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    syncMedia();
  }

  // Preserve the selected link AND the visible range on Back. A direct
  // return from watch.html only needs ?ep=NN#videos to locate the episode.
  function remember(index) {
    const id = episodes[index].id;
    const position = { id, first, visible };
    const state = { ...history.state, rowanReels:position };
    const url = new URL(location.href);
    url.searchParams.set('ep',id);
    url.hash = 'videos';
    try { history.replaceState(state, '', url); }
    catch {
      // Some local file viewers disallow changing the query string.
      try { history.replaceState(state, '', '#videos'); } catch {}
    }
    try { sessionStorage.setItem('rowanReels',JSON.stringify(position)); } catch {}
  }

  function requestedRange() {
    const id = new URLSearchParams(location.search).get('ep') || history.state?.rowanReels?.id;
    const index = indexOf(id);
    if (index < 0) return 0;
    let saved = history.state?.rowanReels;
    if (!saved) {
      try { saved = JSON.parse(sessionStorage.getItem('rowanReels')); } catch {}
    }
    if (saved?.id === id && saved.visible === visible && saved.first <= index &&
        index < saved.first + visible) return saved.first;
    return Math.floor(index / visible) * visible;
  }

  let first = 0, visible = 1, stride = 0, initialized = false;
  const limit = index => Math.max(0,Math.min(total - visible,index));
  function update(index) {
    first = limit(index);
    const last = first + visible;
    const current = visible === 1 ? first + 1 : (first + 1) + '–' + last;
    count.textContent = current + ' / ' + total;
    picker.selectedIndex = first;
    prev.setAttribute('aria-disabled',String(first === 0));
    next.setAttribute('aria-disabled',String(last === total));
    cards.forEach(({link}, i) => { link.tabIndex = i >= first && i < last ? 0 : -1; });
  }

  function go(index, smooth = true) {
    const target = limit(index);
    const animate = smooth && !motion.matches && Math.abs(target - first) <= visible;
    strip.scrollTo({ left:target * stride, behavior:animate ? 'smooth' : 'instant' });
    if (!animate) update(target);
  }

  function measure() {
    const oldVisible = visible;
    visible = Math.min(total, Number(getComputedStyle(gallery).getPropertyValue('--rk-visible')) || 1);
    stride = total > 1 ? cards[1].item.getBoundingClientRect().left -
      cards[0].item.getBoundingClientRect().left : 0;
    let start = initialized ? first : requestedRange();
    if (initialized && oldVisible !== visible) {
      const chosen = cards.findIndex(({link}) => link === document.activeElement);
      if (chosen >= 0) start = chosen;
    }
    go(start,false);
    initialized = true;
  }

  const page = direction => {
    if (direction > 0) go(first + visible);
    else go(first % visible === 0 ? first - visible : first - first % visible);
  };
  prev.addEventListener('click', () => page(-1));
  next.addEventListener('click', () => page(1));
  picker.addEventListener('change', () => go(picker.selectedIndex, false));
  toggle.addEventListener('click', () => setPlayback(!playing));
  strip.addEventListener('scroll', () => {
    if (!stride) return;
    const current = limit(Math.round(strip.scrollLeft / stride));
    if (current !== first) update(current);
  }, {passive:true});

  gallery.addEventListener('keydown', event => {
    if (event.target === picker || event.altKey || event.ctrlKey || event.metaKey) return;
    const actions = {ArrowLeft:-1, ArrowRight:1, Home:-total, End:total};
    const delta = actions[event.key];
    if (!delta) return;
    event.preventDefault();
    const focused = cards.findIndex(({link}) => link === event.target);
    if (focused < 0) {
      go(first + delta);
    } else {
      const index = Math.max(0,Math.min(total - 1,focused + delta));
      if (index < first || index >= first + visible) go(index,false);
      cards[index].link.focus({preventScroll:true});
    }
  });

  measure();
  new ResizeObserver(measure).observe(strip);
  const inView = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const card = cards.find(card => card.video === entry.target);
      card.visible = entry.isIntersecting && entry.intersectionRatio >= .55;
    }
    syncMedia();
  }, {threshold:[0,.55]});
  cards.forEach(({video}) => inView.observe(video));
  new MutationObserver(syncMedia).observe(gallery,{attributes:true,attributeFilter:['aria-hidden','inert']});
  motion.addEventListener('change', () => setPlayback(!motion.matches));
  document.addEventListener('visibilitychange', syncMedia);
  window.addEventListener('pagehide', () => { pageActive = false; syncMedia(); });
  window.addEventListener('pageshow', event => {
    pageActive = true;
    if (event.persisted) measure();
    syncMedia();
  });
  setPlayback(playing);
})();

