// Content data. Edit text here. Media paths are relative (GitHub Pages project sites).
// Swap files in assets/video/<slug>.webm|.mp4 and assets/img/<slug>-poster.webp
const clip = (slug, o) => ({ slug, kind: 'video', w: 1920, h: 1080, duration: '13 s', ...o });

export const works = [
  clip('kinetic-typography', {
    title: 'Kinetic Typography', year: 2025, tools: ['Blender', 'After Effects'],
    desc: 'Animated type pieces where letterforms stretch, rotate and settle into place.',
    alt: '[Write: one-sentence summary of the clip.]',
    steps: ['[0–3 s: what appears first.]', '[3–8 s: what changes.]', '[8–13 s: how it ends and loops.]']
  }),
  clip('motion-grid-loop', {
    title: 'Motion Grid Backdrop Loop', year: 2025, tools: ['Cinema 4D', 'After Effects'],
    desc: 'A seamless looping grid background, built to sit behind interface and title work.',
    alt: '[Write: one-sentence summary of the clip.]',
    steps: ['[0–4 s: grid state.]', '[4–9 s: motion.]', '[9–13 s: return to the first frame.]']
  }),
  clip('animated-info-cards', {
    title: 'Animated Info Cards', year: 2024, tools: ['Blender', 'After Effects'],
    desc: 'UI-style cards that build, update and reorder as their information changes.',
    alt: '[Write: one-sentence summary of the clip.]',
    steps: ['[0–4 s: cards enter.]', '[4–9 s: data updates.]', '[9–13 s: cards exit.]']
  }),
  {
    slug: 'lighting-moods', kind: 'moods', w: 1600, h: 900, year: 2024, tools: ['Blender', 'Maya'],
    title: 'Lighting Moods', desc: 'One scene, three lighting setups. Switch between them to compare.',
    moods: [
      { id: 'warm', name: 'Golden hour', alt: '[Describe the scene lit by low warm light.]' },
      { id: 'cool', name: 'Overcast', alt: '[Describe the same scene under soft cool light.]' },
      { id: 'night', name: 'Night', alt: '[Describe the same scene lit by practical lights.]' }
    ]
  },
  clip('product-reveal', {
    title: 'Product Reveal', year: 2025, tools: ['Blender', 'Maya', 'After Effects'],
    desc: 'A cinematic reveal of a product, from silhouette to full-light hero shot.',
    alt: '[Write: one-sentence summary of the clip.]',
    steps: ['[0–4 s: dark opening.]', '[4–9 s: camera move and light sweep.]', '[9–13 s: hero shot and loop point.]']
  })
];
