(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const eps = window.rowanEpisodes;
  const id = new URLSearchParams(location.search).get('ep');
  const index = eps.findIndex(ep => ep.id === id);
  if (index < 0) {
    location.replace('index.html#videos');
    return;
  }
  const current = eps[index];
  document.title = current.title + ' · Rowan Klips';
  byId('title').textContent = current.title;
  byId('summary').textContent = current.description;
  byId('episode').textContent = 'Episode ' + current.id;
  byId('time').textContent = Math.floor(current.duration/60) + ':' + String(current.duration%60).padStart(2,'0');
  byId('back').href = 'index.html?ep=' + current.id + '#videos';
  for (const [key, item] of [['previous',eps[index-1]], ['next',eps[index+1]]]) {
    const el = byId(key);
    if (!item) {
      el.hidden = true;
      continue;
    }
    el.href = 'watch.html?ep=' + item.id;
    el.title = item.title;
    el.setAttribute('aria-label', (key==='next'?'Susunod na episode, ':'Nakaraang episode, ') + item.title);
  }
  const player = byId('player');
  player.poster = current.poster;
  player.addEventListener('error', () => {
    byId('direct').href = current.video;
    byId('error').hidden = false;
  });
  player.src = current.video;
  // Only request playback after navigation from this site's gallery or episode links.
  // Native controls remain visible if the browser requires another tap.
  if (document.referrer && new URL(document.referrer).origin===location.origin &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    player.play().catch(() => {});
  }
  window.addEventListener('pagehide',()=>player.pause());
})();
