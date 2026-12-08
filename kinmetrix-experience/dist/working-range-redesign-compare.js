const WR_SETUP_NAMES = {
  0: 'Forward',
  45: 'Forward right',
  90: 'Right',
  135: 'Rear right',
  180: 'Rear',
  225: 'Rear left',
  270: 'Left',
  315: 'Forward left'
};

const WR_DIRS = [
  { angle: 0, pad: 'in front of the head', start: 0, lastAvg: 48, reps: [56, 41, 52] },
  { angle: 45, pad: 'front-right of the head', start: 0, lastAvg: 47, reps: [50, 48, 51] },
  { angle: 90, pad: 'on the right of the head', start: 0, lastAvg: 44, reps: [46, 45, 47] },
  { angle: 135, pad: 'back-right of the head', start: 0, lastAvg: 50, reps: [54, 52, 55] },
  { angle: 180, pad: 'behind the head', start: 0, lastAvg: 58, reps: [62, 59, 63] },
  { angle: 225, pad: 'back-left of the head', start: 0, lastAvg: 51, reps: [53, 52, 54] },
  { angle: 270, pad: 'on the left of the head', start: 0, lastAvg: 43, reps: [45, 44, 46] },
  { angle: 315, pad: 'front-left of the head', start: 0, lastAvg: 46, reps: [49, 47, 48] }
];

const WR_PCT = 80;
const WR_NOTE =
  'Range assessment · Apr 12, 2026 · Applied by Sam Rivera. They stay facing forward. The pad turns to the angle you pick.';

const panelState = {
  dir1: { dir: 0, focus: null, liveCue: true },
  dir2: { dir: 0, focus: null },
  dir3: { dir: 0, focus: null }
};

function wrEscape(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrMean(ns) {
  return ns.reduce((a, b) => a + b, 0) / ns.length;
}

function wrRound(n) {
  return Math.round(n);
}

function wrPolar(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + Math.cos(rad) * r, cy + Math.sin(rad) * r];
}

function wrArc(cx, cy, r, a0, a1) {
  const [x0, y0] = wrPolar(cx, cy, r, a0);
  const [x1, y1] = wrPolar(cx, cy, r, a1);
  return `M ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
}

function wrWedge(cx, cy, r0, r1, a0, a1) {
  const [x0, y0] = wrPolar(cx, cy, r1, a0);
  const [x1, y1] = wrPolar(cx, cy, r1, a1);
  const [x2, y2] = wrPolar(cx, cy, r0, a1);
  const [x3, y3] = wrPolar(cx, cy, r0, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M ${x0} ${y0} A ${r1} ${r1} 0 ${large} 1 ${x1} ${y1} L ${x2} ${y2} A ${r0} ${r0} 0 ${large} 0 ${x3} ${y3} Z`;
}

function wrSweep(deg) {
  return (deg / 80) * 90;
}

function wrAnalyze(dir) {
  const avg = wrMean(dir.reps);
  const max = Math.max(...dir.reps);
  const working = dir.start + ((max - dir.start) * WR_PCT) / 100;
  const outliers = dir.reps
    .map((v, i) => {
      const gap = Math.abs(v - wrMean(dir.reps.filter((_, j) => j !== i)));
      return { i, v, gap, flag: gap >= 8 };
    })
    .filter(o => o.flag)
    .sort((a, b) => b.gap - a.gap);
  const worst = outliers[0];
  const without = worst ? wrMean(dir.reps.filter((_, i) => i !== worst.i)) : avg;
  const insight = worst
    ? `R${worst.i + 1} is ${wrRound(worst.gap)}° off the others. Without it the average is ${wrRound(without)}°.`
    : '';
  return { avg, max, working, outliers, insight, worst };
}

function wrGauge(dir, focus) {
  const a = wrAnalyze(dir);
  const cx = 210;
  const cy = 252;
  const inner = 78;
  const outer = 176;
  const step = 18;
  const workA = wrSweep(a.working);
  let marks = '';
  [0, 20, 40, 60, 80].forEach(t => {
    const ang = wrSweep(t);
    const [x, y] = wrPolar(cx, cy, outer + 18, ang);
    marks += `<text class="working-range-tick" x="${x}" y="${y + 4}" text-anchor="middle">${t}°</text>`;
  });
  const [wx, wy] = wrPolar(cx, cy, outer + 18, workA);
  marks += `<text class="working-range-tick is-strong" x="${wx}" y="${wy + 4}" text-anchor="${workA > 70 ? 'end' : 'middle'}">${wrRound(a.working)}°</text>`;
  const reps = dir.reps
    .map((v, i) => {
      const r = outer - 8 - i * step;
      const hot = focus === i;
      const out = a.worst?.i === i;
      const label = `<text class="working-range-rep-label${out ? ' is-out' : ''}" x="${wrPolar(cx, cy, r, -11)[0]}" y="${wrPolar(cx, cy, r, -11)[1] + 4}" text-anchor="end">R${i + 1}</text>`;
      return `<path class="working-range-rep-arc${out ? ' is-out' : ''}" d="${wrArc(cx, cy, r, 0, wrSweep(v))}" fill="none" stroke-width="${hot ? 8 : 6.5}" stroke-linecap="round"/>${label}`;
    })
    .join('');
  const [lx, ly] = wrPolar(cx, cy, outer, wrSweep(dir.lastAvg));
  const [lx0, ly0] = wrPolar(cx, cy, inner, wrSweep(dir.lastAvg));
  const needle = wrPolar(cx, cy, outer + 4, workA);
  return `<svg viewBox="-8 12 520 340" role="img" aria-label="Working travel ${wrRound(a.working)} degrees.">
  ${marks}
  <path d="${wrWedge(cx, cy, inner, outer, 0, wrSweep(80))}" fill="var(--muted)"/>
  <path d="${wrWedge(cx, cy, inner, outer, 0, workA)}" fill="var(--plot-fill)"/>
  <line class="working-range-last" x1="${lx0}" y1="${ly0}" x2="${lx}" y2="${ly}"/>
  ${reps}
  <line class="working-range-needle" x1="${cx}" y1="${cy}" x2="${needle[0]}" y2="${needle[1]}"/>
  <circle class="working-range-needle-tip" cx="${needle[0]}" cy="${needle[1]}" r="5.5"/>
 </svg>`;
}

function wrChips(d, focus, panelId) {
  const worst = wrAnalyze(d).worst;
  return d.reps
    .map(
      (v, i) =>
        `<button type="button" class="working-range-chip${worst?.i === i ? ' is-out' : ''}" data-wr-rep data-panel="${panelId}" data-i="${i}" aria-pressed="${focus === i}" aria-label="Rep ${i + 1}, ${v} degrees">R${i + 1} ${v}°</button>`
    )
    .join('');
}

function wrMeta(d, a) {
  const delta = wrRound(a.avg - d.lastAvg);
  return `<div class="working-range-stat"><strong>${wrRound(a.working)}°</strong><span>working travel · ${WR_PCT}% of ${wrRound(a.max)}° measured</span></div>
  <span class="working-range-delta">${delta >= 0 ? '+' : '−'}${Math.abs(delta)}° avg vs last</span>`;
}

function wrBreadcrumb() {
  return `<p class="wr-compare-breadcrumb">Alex Morgan · Profile / <strong>Personal working range</strong></p>`;
}

function wrHead() {
  return `<header class="working-range-head"><h2>Personal working range</h2><span class="badge neutral">Coach applied · ${WR_PCT}%</span></header>`;
}

function wrStaticCue(angle, panelId) {
  return `<div class="wr-static-cue" aria-label="Pad position around a still head">
    <img alt="" data-wr-thumb="${angle}" width="200" height="160">
  </div>`;
}

function wrLiveCueHost(panelId) {
  return `<div class="working-range-cue" id="wr-cue-${panelId}" role="img" aria-label="Pad position around a still head"></div>`;
}

function markupDir1(panelId) {
  const ui = panelState[panelId];
  const d = WR_DIRS[ui.dir];
  const a = wrAnalyze(d);
  const name = WR_SETUP_NAMES[d.angle];
  const rail = `<div class="working-range-rail" role="listbox" aria-label="Pad position">${WR_DIRS.map((item, i) => {
    const flagged = !!wrAnalyze(item).worst;
    const dn = WR_SETUP_NAMES[item.angle];
    return `<button type="button" data-wr-dir data-panel="${panelId}" data-i="${i}" aria-pressed="${ui.dir === i}" aria-label="${item.angle} degrees, ${dn}${flagged ? ', uneven reps' : ''}">
   <img alt="" data-wr-thumb="${item.angle}">
   <b>${item.angle}°</b>
   <small>${wrEscape(dn)}</small>
  </button>`;
  }).join('')}</div>`;
  return `${wrBreadcrumb()}<section class="working-range-board" aria-label="Personal working range">${wrHead()}${rail}
  <div class="working-range-hero">
   <div class="working-range-copy">
    <p class="working-range-kicker">${d.angle}° · ${wrEscape(name)} · pad ${wrEscape(d.pad)}</p>
    ${wrMeta(d, a)}
    <div class="working-range-chips">${wrChips(d, ui.focus, panelId)}</div>
    <p class="working-range-insight">${wrEscape(a.insight)}</p>
   </div>
   <div class="working-range-cue-cell">${wrLiveCueHost(panelId)}</div>
   <div class="working-range-gauge">${wrGauge(d, ui.focus)}</div>
  </div>
  <p class="working-range-note">${wrEscape(WR_NOTE)}</p></section>`;
}

function markupDir2(panelId) {
  const ui = panelState[panelId];
  const d = WR_DIRS[ui.dir];
  const a = wrAnalyze(d);
  const name = WR_SETUP_NAMES[d.angle];
  const rail = WR_DIRS.map((item, i) => {
    const dn = WR_SETUP_NAMES[item.angle];
    return `<button type="button" data-wr-dir data-panel="${panelId}" data-i="${i}" aria-pressed="${ui.dir === i}" aria-label="${item.angle} degrees, ${dn}">
      <b>${item.angle}°</b>
      <small>${wrEscape(dn.split(' ')[0])}</small>
    </button>`;
  }).join('');
  return `${wrBreadcrumb()}${wrHead()}
  <div class="wr-d2-board">
    <nav class="wr-d2-rail" aria-label="Pad position">${rail}</nav>
    <div class="wr-d2-stats">
      <p class="wr-d2-kicker">${d.angle}° · ${wrEscape(name)} · pad ${wrEscape(d.pad)}</p>
      ${wrMeta(d, a)}
    </div>
    <div class="wr-d2-cue-wrap">
      <div class="wr-d2-copy">
        <div class="working-range-chips">${wrChips(d, ui.focus, panelId)}</div>
        <p class="working-range-insight">${wrEscape(a.insight)}</p>
      </div>
      ${wrStaticCue(d.angle, panelId)}
    </div>
    <div class="wr-d2-gauge">${wrGauge(d, ui.focus)}</div>
  </div>
  <p class="working-range-note">${wrEscape(WR_NOTE)}</p>`;
}

function markupDir3(panelId) {
  const ui = panelState[panelId];
  const d = WR_DIRS[ui.dir];
  const a = wrAnalyze(d);
  const name = WR_SETUP_NAMES[d.angle];
  const strip = WR_DIRS.map((item, i) => {
    const dn = WR_SETUP_NAMES[item.angle];
    const short = dn === 'Forward right' ? 'Fwd R' : dn === 'Forward left' ? 'Fwd L' : dn === 'Rear right' ? 'Rear R' : dn === 'Rear left' ? 'Rear L' : dn;
    return `<button type="button" data-wr-dir data-panel="${panelId}" data-i="${i}" aria-pressed="${ui.dir === i}" aria-label="${item.angle} degrees, ${dn}">
      <b>${item.angle}°</b>
      <small>${wrEscape(short)}</small>
    </button>`;
  }).join('');
  return `${wrBreadcrumb()}${wrHead()}
  <section class="wr-d3-board">
    <div class="wr-d3-strip" role="listbox" aria-label="Pad position">${strip}</div>
    <div class="wr-d3-mid">
      <div class="wr-d3-cue">${wrStaticCue(d.angle, panelId)}</div>
      <div class="wr-d3-side">
        <p class="working-range-kicker">${d.angle}° · ${wrEscape(name)}</p>
        ${wrMeta(d, a)}
        <div class="working-range-chips">${wrChips(d, ui.focus, panelId)}</div>
        <p class="working-range-insight">${wrEscape(a.insight)}</p>
        <p class="working-range-kicker" style="margin-top:8px">Pad ${wrEscape(d.pad)}</p>
      </div>
    </div>
    <div class="wr-d3-gauge">${wrGauge(d, ui.focus)}</div>
  </section>
  <p class="working-range-note">${wrEscape(WR_NOTE)}</p>`;
}

const DIRECTIONS = [
  {
    id: 'dir1',
    title: 'Incumbent board',
    note: 'Today’s structure: eight-across direction rail with pad thumbs, copy and gauge sharing the left stack, live 3D cue in the right column. Baseline for comparison.'
  },
  {
    id: 'dir2',
    title: 'Vertical direction rail',
    note: 'Directions collapse into a left spine so the pad column and travel gauge get uninterrupted width. Stats lead; rep chips sit beside the cue instead of under the headline.'
  },
  {
    id: 'dir3',
    title: 'Evidence band',
    note: 'Compact angle strip (labels only), then cue and interpretation side by side, with the radial gauge as a full-width footer band for at-a-glance travel.'
  }
];

function hostPane(html) {
  return `<div class="member-chrome-body">${html}</div>`;
}

function renderPanel(d) {
  const body =
    d.id === 'dir1' ? markupDir1(d.id) : d.id === 'dir2' ? markupDir2(d.id) : markupDir3(d.id);
  return `<article class="wr-compare-panel" data-direction="${d.id}">
    <header class="wr-compare-panel-head">
      <h2>Direction ${d.id.replace('dir', '')}: ${d.title}</h2>
      <p>${d.note}</p>
    </header>
    <div class="wr-compare-frame">${hostPane(body)}</div>
  </article>`;
}

function attachLiveCue() {
  const host = document.getElementById('wr-cue-dir1');
  if (!host || !window.WorkingRangeCue) return;
  const angle = WR_DIRS[panelState.dir1.dir].angle;
  window.WorkingRangeCue.detach?.();
  window.WorkingRangeCue.attach(host, angle);
}

function bootstrapThumbs() {
  const boot = document.getElementById('wr-cue-bootstrap');
  if (!boot || !window.WorkingRangeCue) return;
  window.WorkingRangeCue.attach(boot, 0);
  window.WorkingRangeCue.detach?.();
  window.WorkingRangeCue.fillThumbs?.();
}

function renderAll() {
  const root = document.getElementById('wr-compare-grid');
  if (!root) return;
  root.innerHTML = DIRECTIONS.map(renderPanel).join('');
  window.WorkingRangeCue?.fillThumbs?.();
  attachLiveCue();
}

function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  const label = next === 'dark' ? 'Light mode' : 'Dark mode';
  const headerTheme = document.getElementById('wr-compare-theme-header');
  if (headerTheme) headerTheme.textContent = label;
}

document.addEventListener('click', event => {
  const dirBtn = event.target.closest('[data-wr-dir]');
  if (dirBtn) {
    const panel = dirBtn.dataset.panel;
    const i = Number(dirBtn.dataset.i);
    if (!panelState[panel] || !Number.isInteger(i)) return;
    panelState[panel].dir = i;
    panelState[panel].focus = null;
    renderAll();
    return;
  }
  const repBtn = event.target.closest('[data-wr-rep]');
  if (repBtn) {
    const panel = repBtn.dataset.panel;
    const i = Number(repBtn.dataset.i);
    if (!panelState[panel] || !Number.isInteger(i)) return;
    const ui = panelState[panel];
    ui.focus = ui.focus === i ? null : i;
    renderAll();
  }
});

document.getElementById('wr-compare-theme-header')?.addEventListener('click', toggleTheme);

function start() {
  renderAll();
  const tryCue = () => {
    if (!window.WorkingRangeCue) return false;
    bootstrapThumbs();
    window.WorkingRangeCue.fillThumbs?.();
    attachLiveCue();
    return true;
  };
  if (tryCue()) return;
  let n = 0;
  const tick = () => {
    if (tryCue() || n++ > 120) return;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

start();