// Lazy-load, in-view play/pause, per-clip Play/Pause button (2.2.2), and the global "Pause animations" toggle.
const root = document.documentElement;
const globalPaused = () => root.dataset.motion === 'paused';
let io;

export function initMotionToggle() {
  const btn = document.getElementById('motion-toggle');
  const set = p => {
    if (p) root.dataset.motion = 'paused'; else delete root.dataset.motion;
    btn.setAttribute('aria-pressed', String(p));
    document.dispatchEvent(new Event('motionchange'));
  };
  // Reduced-motion users start paused: no autoplay, poster only.
  set(matchMedia('(prefers-reduced-motion: reduce)').matches);
  btn.addEventListener('click', () => set(!globalPaused()));
}

// A per-clip choice (data-user = play | pause) overrides the global setting.
const wants = v => v.dataset.user ? v.dataset.user === 'play' : !globalPaused();

function load(v) {
  if (v.dataset.loaded) return;
  v.querySelectorAll('source[data-src]').forEach(s => { s.src = s.dataset.src; });
  v.load(); v.dataset.loaded = '1';
}
function apply(v) {
  if (v.dataset.visible === '1' && wants(v)) { load(v); v.play().catch(() => {}); }
  else v.pause();
}

export function initMedia(scope) {
  io?.disconnect();
  const vids = [...scope.querySelectorAll('video[data-lazy]')];
  io = new IntersectionObserver(es => es.forEach(e => {
    e.target.dataset.visible = e.isIntersecting ? '1' : '0'; apply(e.target);
  }), { rootMargin: '100px' });
  vids.forEach(v => {
    const btn = v.parentElement.querySelector('[data-play]');
    const label = () => { btn.firstElementChild.textContent = v.paused ? 'Play' : 'Pause'; };
    v.addEventListener('play', label); v.addEventListener('pause', label); label();
    btn.addEventListener('click', () => {
      if (v.paused) { v.dataset.user = 'play'; load(v); v.play().catch(() => {}); }
      else { v.dataset.user = 'pause'; v.pause(); }
    });
    io.observe(v);
  });
  document.addEventListener('motionchange', () => vids.forEach(v => { delete v.dataset.user; apply(v); }));
}
