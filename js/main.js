import { initRouter } from './router.js';
import { initTheme } from './theme.js';
import { initMotionToggle } from './media-controls.js';
import { initScrollDrift } from './kinetic-type.js';

initTheme();
initMotionToggle();
initRouter();
initScrollDrift();
document.getElementById('yr').textContent = new Date().getFullYear();

// Mobile menu: button toggles; Escape closes and returns focus.
const btn = document.getElementById('menu-btn'), nav = document.getElementById('nav');
btn.addEventListener('click', () => btn.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));
addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
});

// Contact form: visible, specific errors; focus moves to the first problem.
const form = document.getElementById('contact-form');
form.addEventListener('submit', e => {
  let bad = null;
  form.querySelectorAll('input,textarea').forEach(f => {
    const err = document.getElementById('e-' + f.id.slice(2)), ok = f.checkValidity() && f.value.trim();
    err.hidden = !!ok; f.setAttribute('aria-invalid', String(!ok)); if (!ok && !bad) bad = f;
  });
  if (bad) { e.preventDefault(); bad.focus(); }
});
