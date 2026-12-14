// Splits text into word > letter spans (aria-hidden) and keeps one screen-reader copy.
export function splitText(el, start = 0) {
  const text = el.textContent.trim();
  let i = start;
  const words = text.split(/\s+/).map(w =>
    `<span class="w">${[...w].map(c => `<span class="l" style="--i:${i++}">${c}</span>`).join('')}</span>`
  ).join(' ');
  el.innerHTML = `<span class="sr-only">${text}</span><span aria-hidden="true">${words}</span>`;
  return i;
}

// Scroll-linked drift: sets --p (0..1) on the line; CSS turns it into a transform.
export function initScrollDrift(root = document) {
  const lines = [...root.querySelectorAll('.line-2')];
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const p = Math.min(1, scrollY / innerHeight);
      lines.forEach(l => l.style.setProperty('--p', p.toFixed(3)));
      ticking = false;
    });
  }, { passive: true });
}
