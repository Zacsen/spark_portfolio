// Light/dark toggle. Follows the OS by default; the button overrides it for this visit (no storage needed).
export function initTheme() {
  const root = document.documentElement, btn = document.getElementById('theme-toggle');
  const mq = matchMedia('(prefers-color-scheme: light)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches;
  const sync = () => btn.setAttribute('aria-pressed', String(isDark()));
  btn.addEventListener('click', () => { root.dataset.theme = isDark() ? 'light' : 'dark'; sync(); });
  mq.addEventListener('change', sync);
  sync();
}
