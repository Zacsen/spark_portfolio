// View Transitions API where supported; otherwise a CSS fade + 12px translate.
const main = () => document.getElementById('main');
export const motionOff = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'paused';

export async function transition(update) {
  if (motionOff()) return update();
  if (document.startViewTransition) {
    await document.startViewTransition(update).updateCallbackDone;
  } else {
    update();
    const m = main();
    m.classList.remove('enter'); void m.offsetWidth; m.classList.add('enter');
    m.addEventListener('animationend', () => m.classList.remove('enter'), { once: true });
  }
}
