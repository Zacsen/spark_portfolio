// Hash router: #/  #/work  #/work/<slug>  #/about  #/contact
import { works } from './works.js';
import { transition } from './transitions.js';
import { splitText } from './kinetic-type.js';
import { initMedia } from './media-controls.js';

const SITE = '[YOUR NAME]';
const $ = (s, r = document) => r.querySelector(s);
const pad = n => String(n + 1).padStart(2, '0');
let first = true;

const card = (w, i, h) => `<li><a class="card" href="#/work/${w.slug}">
  <img src="assets/img/${w.slug}-poster.png" alt="" width="640" height="360" loading="lazy">
  <p class="label">${pad(i)}</p><${h}>${w.title}</${h}>
  <p class="meta">${w.tools.join(', ')}, ${w.year}</p></a></li>`;

function detail(w, i) {
  const prev = works[i - 1], next = works[i + 1];
  const media = w.kind === 'moods' ? `
    <div class="tabs" role="tablist" aria-label="Lighting setup">
      ${w.moods.map((m, k) => `<button class="btn" role="tab" id="t-${m.id}" aria-controls="p-${m.id}" aria-selected="${k === 0}" tabindex="${k ? -1 : 0}" type="button">${m.name}</button>`).join('')}
    </div>
    ${w.moods.map((m, k) => `<div role="tabpanel" id="p-${m.id}" aria-labelledby="t-${m.id}" ${k ? 'hidden' : ''}>
      <!-- REPLACE: assets/img/lighting-${m.id}.png -->
      <img class="media" src="assets/img/lighting-${m.id}.png" alt="${m.alt}" width="${w.w}" height="${w.h}"></div>`).join('')}`
  : `<figure class="media" style="aspect-ratio:${w.w}/${w.h}">
      <!-- REPLACE: assets/video/${w.slug}.webm and .mp4, poster assets/img/${w.slug}-poster.png -->
      <video data-lazy muted loop playsinline preload="none" width="${w.w}" height="${w.h}"
        poster="assets/img/${w.slug}-poster.png" aria-label="${w.title}" aria-describedby="d-${w.slug} f-${w.slug}">
        <source data-src="assets/video/${w.slug}.webm" type="video/webm">
        <source data-src="assets/video/${w.slug}.mp4" type="video/mp4">
      </video>
      <button class="btn" type="button" data-play><span>Pause</span><span class="sr-only"> video: ${w.title}</span></button>
    </figure>`;
  const text = w.kind === 'moods'
    ? `<p class="meta">Each setup shows the same scene. Use the buttons or arrow keys to switch.</p>`
    : `<p id="d-${w.slug}" class="muted">${w.alt}</p>
       <details><summary>Full description</summary><ol id="f-${w.slug}">${w.steps.map(s => `<li>${s}</li>`).join('')}</ol></details>`;
  return `<div class="grid detail">
    <p class="span-label label"><a href="#/work">Work</a> / ${pad(i)}</p>
    <div class="span-main"><h1>${w.title}</h1><p class="intro">${w.desc}</p></div>
    <div class="grid detail-cols" style="padding:0;grid-column:1/-1">
      <div class="detail-media">${media}</div>
      <div class="detail-side">${text}
        <dl class="facts" style="margin-top:1.5rem"><dt>Tools</dt><dd>${w.tools.join(', ')}</dd><dt>Year</dt><dd>${w.year}</dd>
        ${w.kind === 'video' ? `<dt>Length</dt><dd>${w.duration}, silent loop</dd>` : ''}</dl></div></div>
    <nav class="pager grid-full" style="grid-column:1/-1" aria-label="More work">
      ${prev ? `<a href="#/work/${prev.slug}">Previous: ${prev.title}</a>` : '<span></span>'}
      ${next ? `<a href="#/work/${next.slug}">Next: ${next.title}</a>` : '<span></span>'}</nav></div>`;
}

function tabs(el) {
  const t = [...el.querySelectorAll('[role=tab]')];
  const pick = n => t.forEach((b, k) => {
    const on = k === n; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
    el.querySelector('#' + b.getAttribute('aria-controls')).hidden = !on; if (on) b.focus();
  });
  t.forEach((b, k) => {
    b.addEventListener('click', () => pick(k));
    b.addEventListener('keydown', e => {
      const n = { ArrowRight: k + 1, ArrowDown: k + 1, ArrowLeft: k - 1, ArrowUp: k - 1, Home: 0, End: t.length - 1 }[e.key];
      if (n === undefined) return; e.preventDefault(); pick((n + t.length) % t.length);
    });
  });
}

function parse() {
  const [a = 'home', b] = location.hash.replace(/^#\/?/, '').split('/');
  if (a === 'work' && b) { const i = works.findIndex(w => w.slug === b); if (i > -1) return { v: 'detail', i }; }
  return { v: ['work', 'about', 'contact'].includes(a) ? a : 'home' };
}

async function route() {
  const r = parse(); let title;
  await transition(() => {
    document.querySelectorAll('[data-view]').forEach(s => { s.hidden = s.dataset.view !== r.v; });
    if (r.v === 'detail') {
      const w = works[r.i], el = $('#detail'); el.innerHTML = detail(w, r.i); title = w.title;
      el.setAttribute('aria-label', w.title); initMedia(el); if (w.kind === 'moods') tabs(el);
    } else title = $(`[data-view=${r.v}]`).dataset.title;
    document.querySelectorAll('[data-nav]').forEach(a => {
      const on = a.dataset.nav === (r.v === 'detail' ? 'work' : r.v);
      on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    });
    document.title = `${title} — ${SITE}`;
    scrollTo(0, 0);
  });
  const h1 = $('[data-view]:not([hidden]) h1');
  if (!first && h1) { h1.tabIndex = -1; h1.focus(); $('#live').textContent = `${title}. Page loaded.`; }
  first = false;
  $('#nav').classList.remove('open'); $('#menu-btn').setAttribute('aria-expanded', 'false');
}

export function initRouter() {
  $('[data-cards=featured]').innerHTML = works.slice(0, 3).map((w, i) => card(w, i, 'h3')).join('');
  $('[data-cards=all]').innerHTML = works.map((w, i) => card(w, i, 'h2')).join('');
  let n = 0;
    document.querySelectorAll('[data-split]').forEach(el => {
      if (!el.closest('.hero-title')) n = 0;
      n = splitText(el, n);
    });
  addEventListener('hashchange', route); route();
}
