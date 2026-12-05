/* Paula Ojeda portfolio: generated covers, works filters, strata timeline. No libraries. */
{
const css = n => getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim();
const seed = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 2147483647; return () => (h = h * 16807 % 2147483647) / 2147483647; };
const lang = () => document.documentElement.getAttribute('data-lang') === 'es' ? 'es' : 'en';
const onLang = [];

/* 0. Language switch: one page, both languages; the choice is remembered. */
const lb = document.getElementById('langbtn');
if (lb) lb.addEventListener('click', () => {
  const l = lang() === 'es' ? 'en' : 'es', d = document.documentElement;
  d.setAttribute('data-lang', l); d.lang = l;
  try { localStorage.setItem('lang', l); } catch (e) {}
  onLang.forEach(f => f());
});

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* 1. Generated covers: fique threads, a different weave for each title. Only where there is no photo. */
for (const box of document.querySelectorAll('.cover[data-seed]')) {
  if (box.querySelector('img,iframe')) continue;
  const r = seed(box.dataset.seed); let p = '';
  const n = 10 + Math.floor(r() * 12);
  for (let i = 0; i < n; i++) {
    const y = 20 + i * (260 / n), a = 8 + r() * 30, f = 1 + r() * 3, ph = r() * 6;
    let d = `M0 ${y}`;
    for (let x = 0; x <= 400; x += 10) d += ` L${x} ${(y + Math.sin(x / 400 * f * 6.28 + ph) * a).toFixed(1)}`;
    p += `<path d="${d}" fill="none" stroke="var(--c, var(--ochre))" stroke-width="${(1 + r() * 3).toFixed(1)}" stroke-linecap="round" opacity="${(.45 + r() * .55).toFixed(2)}"/>`;
  }
  box.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${p}</svg>`);
}

/* 2. Filters on the works grid (line × medium). Remembers the line from ?line= links. */
const grid = document.getElementById('grid');
if (grid) {
  const cards = [...grid.querySelectorAll('.card')];
  const count = document.getElementById('count'), empty = document.getElementById('empty'), units = document.querySelectorAll('.count .unit');
  let line = new URLSearchParams(location.search).get('line') || 'all', medium = 'all';
  const apply = () => {
    let n = 0;
    for (const c of cards) {
      const ok = (line === 'all' || c.dataset.line === line) && (medium === 'all' || c.dataset.media.split('|').includes(medium));
      c.hidden = !ok; if (ok) n++;
    }
    count.textContent = n;
    units.forEach(u => u.textContent = n === 1 ? u.dataset.one : u.dataset.many);
    empty.hidden = n > 0;
    document.querySelectorAll('#byLine .chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.line === line));
    document.querySelectorAll('#byMedium .chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.medium === medium));
  };
  document.getElementById('byLine').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { line = b.dataset.line; apply(); } });
  document.getElementById('byMedium').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { medium = b.dataset.medium; apply(); } });
  apply();
}

/* 3. Strata: research lines as earth layers, each work a core sample at its year. */
const box = document.getElementById('strata');
if (box) {
  const W = JSON.parse(document.getElementById('works-data').textContent).filter(w => w.y > 0);
  const LINES = JSON.parse(document.getElementById('lines-data').textContent);
  const TX = JSON.parse(document.getElementById('strata-text').textContent);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  box.appendChild(svg);
  const y0 = 2022, y1 = 2029;
  const draw = () => {
    const Wd = box.clientWidth, H = box.clientHeight, small = Wd < 560;
    const top = H * .3, m = small ? 12 : 24, bandH = (H - top - 8) / LINES.length;
    const x = y => m + (y - y0) / (y1 - y0) * (Wd - 2 * m);
    const r = seed('andes');
    let ridge = `M0 ${top}`;
    for (let i = 0; i <= 60; i++) { const h = Math.sin(i / 60 * 3.1) * .55 + .45; ridge += ` L${(i / 60 * Wd).toFixed(1)} ${(top - h * (top - 28) * (.55 + r() * .45)).toFixed(1)}`; }
    let s = `<path d="${ridge} L${Wd} ${top} Z" fill="var(--ink)" opacity=".9"/>`;
    LINES.forEach((l, i) => {
      const yb = top + i * bandH;
      s += `<rect x="0" y="${yb}" width="${Wd}" height="${bandH}" fill="var(--${l.c})" opacity="${.85 - i * .1}"/>`;
      for (let k = 0; k < 5; k++) { const yy = yb + bandH * (k + .5) / 5; let d = `M0 ${yy}`; for (let xx = 0; xx <= Wd; xx += 24) d += ` L${xx} ${(yy + Math.sin(xx / 90 + k + i) * 2.5).toFixed(1)}`; s += `<path d="${d}" stroke="var(--bg)" stroke-opacity=".25" fill="none"/>`; }
      if (!small) s += `<text x="${m}" y="${yb + bandH - 10}">${esc(l[lang()])}</text>`;
    });
    for (let y = y0; y < y1; y += small ? 2 : 1) s += `<text x="${x(y + .5)}" y="${top - 8}" text-anchor="middle" style="fill:var(--bg);stroke:var(--ink)">${y}</text>`;
    s += `<line x1="${x(y1) - 2}" y1="${top - 24}" x2="${x(y1) - 2}" y2="${H}" stroke="var(--ink)" stroke-dasharray="3 4"/>`;
    s += `<text x="${x(y1) - 8}" y="${H - 10}" text-anchor="end">${esc(TX.mit[lang()])}</text>`;
    const tot = {}, by = {};
    W.forEach(w => tot[w.y] = (tot[w.y] || 0) + 1);
    const gap = Math.min(small ? 11 : 18, (Wd - 2 * m) / (y1 - y0) / 6);
    W.slice().sort((a, b) => LINES.findIndex(l => l.id === a.l) - LINES.findIndex(l => l.id === b.l)).forEach(w => {
      by[w.y] = (by[w.y] || 0) + 1;
      const n = by[w.y], i = Math.max(0, LINES.findIndex(l => l.id === w.l));
      const cx = x(w.y + .5) + (n - 1 - (tot[w.y] - 1) / 2) * gap, depth = i * bandH + bandH * (.4 + ((n * 37) % 30) / 100);
      s += `<a class="core" href="${esc(w.u)}" aria-label="${esc(w.t)}, ${w.y}"><title>${esc(w.t)}, ${w.y}</title><rect x="${cx - 4}" y="${top}" width="8" height="${depth}" rx="4" fill="var(--bg)" stroke="var(--ink)" stroke-opacity=".5"/><circle cx="${cx}" cy="${top + depth}" r="6" fill="var(--ink)"/></a>`;
    });
    svg.setAttribute('viewBox', `0 0 ${Wd} ${H}`);
    svg.innerHTML = s;
  };
  const ro = new ResizeObserver(draw);
  ro.observe(box);
  onLang.push(draw);
}
}
