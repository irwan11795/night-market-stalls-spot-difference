// Canvas renderer: two near-identical night-market panels, dense 4-side HUD,
// swap arrows as the hero visual, stall map, stamp album and win screen.
import { STALLS, ROWS, FRONT_X, BACK_X } from './stalls.js';

export const W = 1280, H = 480;
const PANEL_W = 624, PANEL_Y = 52, PANEL_H = 376;

function rr(c, x, y, w, h, r, fill, stroke, lw = 1) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function ell(c, x, y, rx, ry, fill, stroke, lw = 1) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function poly(c, pts, fill, stroke) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts.slice(1)) c.lineTo(p[0], p[1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.stroke(); }
}
function line(c, pts, stroke, lw = 2) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts.slice(1)) c.lineTo(p[0], p[1]);
  c.strokeStyle = stroke; c.lineWidth = lw; c.stroke();
}
function text(c, x, y, s, size, fill = '#fff', align = 'center', weight = 800) {
  c.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  const dark = ['#411900','#5a3200','#462300'].includes(fill);
  c.lineWidth = dark ? 1.5 : Math.max(2, size / 6);
  c.strokeStyle = dark ? 'rgba(255,244,200,.55)' : 'rgba(18,8,42,.85)';
  c.strokeText(s, x, y); c.fillStyle = fill; c.fillText(s, x, y);
}
const seeded = seed => () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;

function lantern(c, x, y, r, color, lit = true) {
  if (lit) ell(c, x, y, r * 1.8, r * 1.6, 'rgba(255,190,70,.20)');
  ell(c, x, y, r, r * 0.82, lit ? color : '#5f5a6e', '#46231a', 1);
  for (const k of [-0.55, 0, 0.55]) line(c, [[x + k * r, y - r * 0.78], [x + k * r, y + r * 0.78]], 'rgba(120,60,30,.8)', 1);
  c.fillStyle = '#3c2319';
  c.fillRect(x - r * 0.35, y - r * 0.98, r * 0.7, r * 0.2);
  c.fillRect(x - r * 0.35, y + r * 0.78, r * 0.7, r * 0.2);
}

function steam(c, x, y) {
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2;
  for (const dx of [-14, 0, 14]) {
    c.beginPath(); c.moveTo(x + dx, y);
    c.bezierCurveTo(x + dx - 5, y - 8, x + dx + 5, y - 14, x + dx, y - 22); c.stroke();
  }
}

// Recognisable food per stall, big enough to read at thumbnail size.
function food(c, cx, cy, kind, mut) {
  if (kind === 'takoyaki') {
    rr(c, cx - 38, cy - 6, 76, 26, 6, '#f5f0e1', '#785a3c');
    for (let i = 0; i < 6; i++) {
      const x = cx - 25 + (i % 3) * 25, y = cy + 1 + Math.floor(i / 3) * 13;
      ell(c, x, y, 11, 9, '#cd8241', '#824b23');
      ell(c, x - 3, y - 3, 4, 3, '#ffebbe');
      if (!mut.has('takoyaki-sauce')) line(c, [[x - 8, y - 2], [x, y + 3], [x + 8, y - 2]], '#6e3418', 2);
      ell(c, x + 4, y - 5, 2.5, 2, '#3fae5a');
    }
    steam(c, cx, cy - 10);
  } else if (kind === 'taiyaki') {
    const n = mut.has('taiyaki-two') ? 2 : 3;
    for (let i = 0; i < n; i++) {
      const x = cx - 26 + i * 27, y = cy + 4;
      poly(c, [[x - 18, y + 9], [x - 5, y - 14], [x + 13, y - 9], [x + 20, y + 2], [x + 9, y + 14], [x - 9, y + 15]], '#ebb34b', '#965a23');
      poly(c, [[x - 14, y + 5], [x - 24, y - 8], [x - 23, y + 12]], '#d99a35', '#965a23');
      ell(c, x + 6, y - 4, 2.6, 2.6, '#3c2314');
      line(c, [[x - 2, y - 8], [x + 2, y + 8]], '#b97c2a', 2);
      line(c, [[x + 7, y - 7], [x + 10, y + 7]], '#b97c2a', 2);
    }
    steam(c, cx, cy - 14);
  } else if (kind === 'kakigori') {
    const cols = ['#50c8ff', mut.has('kakigori-green') ? '#57d977' : '#ff78be', '#96ffbe'];
    cols.forEach((col, i) => {
      const x = cx - 28 + i * 28;
      poly(c, [[x - 14, cy + 18], [x + 14, cy + 18], [x + 9, cy - 2], [x - 9, cy - 2]], '#f5faff', '#5a82aa');
      poly(c, [[x - 12, cy - 1], [x, cy - 24], [x + 12, cy - 1]], col);
      ell(c, x, cy - 20, 4, 3.5, '#ffffff');
      line(c, [[x + 6, cy - 16], [x + 13, cy - 30]], '#ff5470', 3);
    });
  } else if (kind === 'yakisoba') {
    ell(c, cx, cy + 6, 42, 16, '#f5f5f0', '#6e6e82');
    ell(c, cx, cy + 4, 36, 12, '#f5be5f');
    c.strokeStyle = '#be782d'; c.lineWidth = 2.4;
    for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(cx - 26 + i * 7, cy + 3, 9, 0.2, 2.8); c.stroke(); }
    if (!mut.has('yakisoba-plain')) for (let i = 0; i < 6; i++)
      ell(c, cx - 24 + i * 10, cy + (i % 2) * 7, 4, 3, '#46b45a');
    line(c, [[cx + 18, cy - 2], [cx + 40, cy - 24]], '#8a5a30', 3);
    line(c, [[cx + 24, cy + 2], [cx + 44, cy - 16]], '#8a5a30', 3);
    steam(c, cx - 8, cy - 8);
  } else if (kind === 'okonomi') {
    ell(c, cx, cy + 6, 42, 17, '#faf8f0', '#786e64');
    ell(c, cx, cy + 4, 34, 13, '#e1a555', '#a0642d');
    if (!mut.has('okonomi-plain')) for (let i = 0; i < 4; i++)
      line(c, [[cx - 28, cy - 2 + i * 5], [cx + 28, cy - 5 + i * 5]], '#fffaf0', 2.4);
    for (let i = 0; i < 7; i++) ell(c, cx - 22 + i * 7, cy - 3 + (i % 3) * 5, 2.4, 1.8, '#3fae5a');
    if (!mut.has('egg-gone')) { ell(c, cx, cy + 1, 12, 8, '#fff5dc'); ell(c, cx + 1, cy, 5.5, 4.5, '#ffb423'); }
    steam(c, cx + 10, cy - 10);
  }
}

function backGoods(c, x, y, kind, mut) {
  for (let k = 0; k < 5; k++) {
    const gx = x + 22 + k * 19;
    if (kind === 'choco') {
      if (mut.has('choco-missing') && k === 4) continue;
      line(c, [[gx, y + 80], [gx + 5, y + 52]], '#f0dcb4', 3);
      ell(c, gx + 3, y + 50, 7, 10, mut.has('choco-pink') && k === 3 ? '#ff78be' : '#78462d');
      ell(c, gx + 1, y + 44, 3, 4, '#a06a42');
    } else if (kind === 'ringo') {
      if (mut.has('ringo-missing') && k === 4) continue;
      line(c, [[gx, y + 80], [gx, y + 58]], '#f0dcb4', 2);
      ell(c, gx, y + 50, 9, 9, mut.has('ringo-green') && k === 2 ? '#3cd264' : '#eb2d46');
      ell(c, gx - 3, y + 46, 3, 2.4, 'rgba(255,255,255,.8)');
    } else if (kind === 'ikayaki') {
      if (mut.has('ikayaki-missing') && k === 4) continue;
      line(c, [[gx, y + 82], [gx, y + 44]], '#f0dcb4', 2);
      poly(c, [[gx - 8, y + 64], [gx, y + 44], [gx + 8, y + 64], [gx + 4, y + 74], [gx - 4, y + 74]], '#fab496', '#c87a50');
      line(c, [[gx - 6, y + 58], [gx + 6, y + 58]], '#c87a50', 1.6);
    } else if (kind === 'shooting') {
      const pts = mut.has('shooting-flip') ? [50, 40, 30, 20, 10] : [10, 20, 30, 40, 50];
      ell(c, gx, y + 58, 9, 10, ['#ff78a0', '#78c8ff', '#ffd25a'][k % 3]);
      text(c, gx, y + 58, String(pts[k]), 8, '#fff');
    } else { // goldfish bags
      ell(c, gx, y + 60, 10, 14, 'rgba(190,235,255,.55)', '#78c8eb');
      const empty = mut.has('goldfish-empty') && k === 1;
      if (!empty) {
        const col = mut.has('goldfish-blue') && k === 2 ? '#3a7bd5' : '#ff822d';
        poly(c, [[gx - 5, y + 62], [gx + 3, y + 56], [gx + 3, y + 68]], col);
        ell(c, gx + 3, y + 59, 1.8, 1.8, '#1e283c');
      }
    }
  }
}

function vendor(c, x, y, hatColor) {
  // Full head, hachimaki, apron body — never clipped by the counter.
  rr(c, x - 16, y + 14, 32, 30, 7, '#3a5a8c');
  rr(c, x - 9, y + 18, 18, 26, 5, '#f5f0e6');
  ell(c, x, y + 4, 12, 13, '#ffcdA5');
  c.fillStyle = hatColor; c.fillRect(x - 13, y - 9, 26, 8);
  ell(c, x, y - 5, 3.4, 3.4, '#fff');
  poly(c, [[x + 13, y - 8], [x + 22, y - 2], [x + 13, y + 1]], hatColor);
  ell(c, x - 4.5, y + 5, 1.8, 2.2, '#3c281e'); ell(c, x + 4.5, y + 5, 1.8, 2.2, '#3c281e');
  c.beginPath(); c.arc(x, y + 9, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = '#8a4a30'; c.lineWidth = 1.8; c.stroke();
  ell(c, x - 9, y + 9, 3, 2, 'rgba(255,130,130,.65)'); ell(c, x + 9, y + 9, 3, 2, 'rgba(255,130,130,.65)');
}

// Which stall sign a panel shows, after the hero swap mutation.
function shownSign(row, mut, i) {
  const swap = row.diffs.find(d => d.swap);
  if (mut && swap && (i === swap.swap[0] || i === swap.swap[1]))
    return STALLS[i === swap.swap[0] ? swap.swap[1] : swap.swap[0]].name;
  return STALLS[i].name;
}
function shownPrice(row, mut, i) {
  if (mut) { const d = row.diffs.find(d => d.stall === i && d.to && d.id.startsWith('price')); if (d) return d.to; }
  return STALLS[i].price;
}
function norenColor(row, mut, i) {
  if (mut) { const d = row.diffs.find(d => d.stall === i && d.id.startsWith('noren')); if (d) return d.to; }
  return STALLS[i].color;
}

export function drawPanel(c, px, side, state) {
  const row = ROWS[state.row];
  const mut = side === 'right' ? new Set(row.diffs.map(d => d.id)) : new Set();
  const g = c.createLinearGradient(0, PANEL_Y, 0, PANEL_Y + PANEL_H);
  g.addColorStop(0, row.sky[0]); g.addColorStop(1, row.sky[1]);
  c.fillStyle = g; c.fillRect(px, PANEL_Y, PANEL_W, PANEL_H);
  const rnd = seeded(7);
  c.fillStyle = 'rgba(255,255,220,.85)';
  for (let i = 0; i < 45; i++) c.fillRect(px + 8 + rnd() * 608, 58 + rnd() * 92, 2, 2);
  ell(c, px + 571, 83, 19, 19, '#fff0be'); ell(c, px + 561, 77, 19, 19, row.sky[0]);
  if (state.row === 1) { // fireworks over row 2
    for (const [fx, fy, col] of [[120, 92, '#ff78be'], [430, 78, '#78e6ff']])
      for (let a = 0; a < 12; a++) {
        const t = a / 12 * Math.PI * 2;
        line(c, [[px + fx + Math.cos(t) * 8, fy + Math.sin(t) * 8],
                 [px + fx + Math.cos(t) * 24, fy + Math.sin(t) * 24]], col, 2);
      }
  }
  // String lanterns (two rows); diffs darken / recolour single lanterns.
  const lanternCols = ['#ff5a5a', '#ffbe46', '#5adcc8', '#ff8cc8'];
  [78, 112].forEach((y0, r) => {
    const pts = Array.from({ length: 17 }, (_, i) => [px + 10 + i * 38, y0 + Math.sin(i * 0.9) * 7]);
    line(c, pts, '#1e1937', 2);
    for (let i = 1; i < 16; i += 2) {
      const [x, y] = pts[i];
      let col = lanternCols[(i + r) % 4], lit = true;
      if (side === 'right' && r === 0) {
        if (mut.has('lantern-out') && i === 9) lit = false;
        if (mut.has('lantern-out-2') && i === 13) lit = false;
        if (mut.has('lantern-purple') && i === 5) col = '#b45ae0';
      }
      lantern(c, x, y + 15, 11, col, lit);
    }
  });
  // Back stalls: taller signs, bigger prices (Yua legibility revision).
  for (let i = 5; i < 10; i++) {
    const s = STALLS[i], x = px + BACK_X(i), y = 126;
    c.fillStyle = '#3a2a4e'; c.fillRect(x + 6, y + 40, 106, 58);
    for (let k = 0; k < 6; k++)
      poly(c, [[x + k * 20, y + 40], [x + 10 + k * 20, y + 20], [x + 20 + k * 20, y + 40]],
        k % 2 === 0 ? s.color : '#faf0dc');
    rr(c, x + 2, y - 2, 114, 22, 5, '#fff8e1', '#5a3c28', 2);
    text(c, x + 59, y + 9, shownSign(row, side === 'right', i), s.name.length > 10 ? 12 : 13.5, '#37234a');
    backGoods(c, x, y + 6, s.kind, mut);
    rr(c, x + 76, y + 76, 38, 18, 4, '#ffeb96', '#96642e', 1);
    text(c, x + 95, y + 85, '¥' + shownPrice(row, side === 'right', i), 12, '#8c3c00');
  }
  // Front stalls.
  for (let i = 0; i < 5; i++) {
    const s = STALLS[i], x = px + FRONT_X(i), y = 232;
    c.fillStyle = '#483048'; c.fillRect(x + 4, y + 58, 110, 130);
    for (let k = 0; k < 6; k++)
      poly(c, [[x + k * 20, y + 58], [x + 10 + k * 20, y + 30], [x + 20 + k * 20, y + 58]],
        k % 2 === 0 ? s.color : '#fff4dc');
    rr(c, x + 2, y - 4, 114, 34, 6, '#fffae8', '#5f3c23', 2);
    const nm = shownSign(row, side === 'right', i);
    text(c, x + 59, y + 13, nm, nm.length > 10 ? 13 : 15.5, '#3c2048');
    const ncol = norenColor(row, side === 'right', i);
    for (let k = 0; k < 4; k++) {
      const nx = x + 12 + k * 26;
      c.fillStyle = ncol; c.fillRect(nx, y + 60, 22, 44);
      ell(c, nx + 11, y + 75, 5, 5, 'rgba(255,255,255,.9)');
      line(c, [[nx + 11, y + 104], [nx + 11, y + 96]], 'rgba(0,0,0,.25)', 2);
    }
    const hat = side === 'right' && mut.has('vendor-hat') && i === 1 ? '#2d82d2' : '#e13746';
    vendor(c, x + 30, y + 112, hat);
    c.fillStyle = '#915a37'; c.fillRect(x + 2, y + 148, 112, 18);
    c.fillStyle = '#5f3a2a'; c.fillRect(x + 2, y + 166, 112, 26);
    food(c, x + 68, y + 150, s.kind, mut);
    rr(c, x + 72, y + 106, 42, 24, 5, '#ffeb96', '#96642e', 1.5);
    text(c, x + 93, y + 118, '¥' + shownPrice(row, side === 'right', i), 14, '#8c3c00');
    lantern(c, x + 14, y + 126, 10, '#ffbe50');
  }
  // Crowd silhouettes along the bottom.
  c.fillStyle = '#2d2046'; c.fillRect(px, 420, PANEL_W, 8);
  for (let i = 0; i < 9; i++) {
    const x = px + 35 + i * 70;
    ell(c, x, 413, 7, 7, 'rgba(35,28,68,.9)');
    poly(c, [[x - 11, 428], [x - 7, 418], [x + 7, 418], [x + 11, 428]], 'rgba(35,28,68,.9)');
  }
  rr(c, px + 8, 56, 104, 22, 6, 'rgba(0,0,0,.55)');
  text(c, px + 60, 67, side === 'left' ? 'ORIGINAL' : 'SWAPPED?', 11.5, '#fff');
  c.strokeStyle = '#ffd678'; c.lineWidth = 2; c.strokeRect(px, PANEL_Y, PANEL_W, PANEL_H);
}

// Hero swap arrows between the two swapped signs, shown once that swap is found.
function swapArrows(c, px, state) {
  const swap = ROWS[state.row].diffs.find(d => d.swap);
  if (!swap || !state.found.has(swap.id)) return;
  const pos = i => i < 5
    ? { x: px + FRONT_X(i) + 59, y: 226 }
    : { x: px + BACK_X(i) + 59, y: 118 };
  const a = pos(swap.swap[0]), b = pos(swap.swap[1]);
  const midY = Math.min(a.y, b.y) - 26;
  c.strokeStyle = '#ffd23e'; c.lineWidth = 4; c.setLineDash([7, 5]);
  c.beginPath(); c.moveTo(a.x, a.y);
  c.quadraticCurveTo((a.x + b.x) / 2, midY, b.x, b.y); c.stroke();
  c.setLineDash([]);
  for (const [p, dir] of [[a, -1], [b, 1]]) {
    poly(c, [[p.x, p.y + 2], [p.x - 8, p.y - 12], [p.x + 8, p.y - 12]], '#ffd23e', '#8c5a00');
    void dir;
  }
  const mx = (a.x + b.x) / 2;
  rr(c, mx - 52, midY - 4, 104, 27, 9, '#ffd23e', '#8c5a00', 2.5);
  text(c, mx, midY + 10, '⇄ SWAP!', 17, '#5a3200');
}

function markers(c, px, state, now) {
  for (const d of ROWS[state.row].diffs) {
    if (!state.found.has(d.id)) continue;
    ell(c, px + d.x, d.y, d.rx, d.ry, null, '#50ff96', 4);
    ell(c, px + d.x, d.y, d.rx + 4, d.ry + 4, null, 'rgba(255,255,255,.75)', 1.5);
  }
  if (state.hintPulse && now < state.hintPulse.until) {
    const d = state.hintPulse.diff, t = 1 + 0.25 * Math.sin(now / 90);
    ell(c, px + d.x, d.y, d.rx * t, d.ry * t, null, '#ffd23e', 4);
  }
}

function heart(c, x, y, on) {
  const col = on ? '#ff4669' : '#4a4066';
  ell(c, x - 6.5, y - 3, 7, 7, col); ell(c, x + 6.5, y - 3, 7, 7, col);
  poly(c, [[x - 12, y + 1], [x + 12, y + 1], [x, y + 17]], col);
}

function hud(c, state) {
  const g = c.createLinearGradient(0, 0, 0, 48);
  g.addColorStop(0, '#241458'); g.addColorStop(1, '#180e3c');
  c.fillStyle = g; c.fillRect(0, 0, W, 48);
  text(c, 14, 16, '10 NIGHT-MARKET STALLS', 19, '#ffd65a', 'left');
  text(c, 14, 37, `Spot 9 Swapped Signs & Snacks · ${ROWS[state.row].title}`, 10.5, '#d2cdff', 'left', 600);
  const left = 9 - state.found.size;
  rr(c, 438, 4, 172, 40, 10, '#ffb020', '#fff0b4', 2);
  text(c, 524, 25, `${left} LEFT`, 27, '#411900');
  const mm = String(Math.floor(Math.max(0, state.time) / 60)).padStart(2, '0');
  const ss = String(Math.floor(Math.max(0, state.time) % 60)).padStart(2, '0');
  const cells = [
    ['FOUND', `${state.found.size}/9`, '#5ae6a0'], ['TIME', `${mm}:${ss}`, state.time < 30 ? '#ff8098' : '#fff'],
    ['COMBO', 'x' + state.combo, '#ffa050'], ['HINT', 'x' + state.hints, '#ffe678'],
    ['SCORE', state.score.toLocaleString('en-US'), '#a0dcff'],
  ];
  cells.forEach(([label, val, col], i) => {
    const x = 622 + i * 74;
    rr(c, x, 5, 68, 38, 8, '#231c52', '#7869d2');
    text(c, x + 34, 14, label, 8.5, '#beb8eb');
    text(c, x + 34, 30, val, 16, col);
  });
  for (let i = 0; i < 3; i++) heart(c, 1012 + i * 34, 17, i < state.hearts);
  rr(c, 1132, 5, 136, 38, 8, '#5f1937', '#ff7896');
  text(c, 1200, 14, 'WRONG CLICK', 8.5, '#ffbed2');
  text(c, 1200, 30, '-5s · -1 ♥', 14, '#fff');
}

function bottomStrip(c, state) {
  rr(c, 8, 434, 1264, 40, 8, '#1c1646', '#7869d2');
  text(c, 18, 454, 'STALL MAP', 10, '#beb8eb', 'left');
  const stamped = state.stamps[state.row];
  for (let i = 0; i < 10; i++) {
    const x = 92 + i * 38;
    rr(c, x, 442, 32, 24, 7, stamped.has(i) ? '#46c88c' : '#37306e', '#a096e6');
    text(c, x + 16, 455, String(i + 1), 12, '#fff');
  }
  text(c, 492, 454, 'FESTIVAL STAMPS', 10, '#beb8eb', 'left');
  const totalStamps = state.stamps.reduce((n, s) => n + s.size, 0);
  for (let i = 0; i < 10; i++) {
    const x = 612 + i * 30;
    ell(c, x + 12, 454, 12, 12, i < stamped.size ? '#ffb020' : '#37306e', i < stamped.size ? '#ffe6a0' : '#8278c8');
    text(c, x + 12, 455, i < stamped.size ? '★' : '·', 11, i < stamped.size ? '#5a2d00' : '#aaa5dc');
  }
  text(c, 918, 454, `${totalStamps}/30`, 11, '#ffd65a', 'left');
  // SWAP BOARD hero: board with crossing arrows, fixed count.
  rr(c, 952, 439, 312, 30, 7, '#5f2d6e', '#ffaaDC', 1.5);
  c.strokeStyle = '#ffd23e'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(972, 447); c.quadraticCurveTo(992, 438, 1012, 447); c.stroke();
  c.beginPath(); c.moveTo(1012, 461); c.quadraticCurveTo(992, 470, 972, 461); c.stroke();
  poly(c, [[1012, 447], [1002, 442], [1003, 452]], '#ffd23e');
  poly(c, [[972, 461], [982, 466], [981, 456]], '#ffd23e');
  text(c, 1148, 455, `SWAP BOARD  ${state.found.size}/9 FIXED`, 14, '#ffebfa');
}

export function drawPlay(c, state, now) {
  c.fillStyle = '#0d0a26'; c.fillRect(0, 0, W, H);
  const shake = state.shakeUntil > now ? Math.sin(now / 18) * 5 : 0;
  c.save(); c.translate(shake, 0);
  drawPanel(c, 8, 'left', state);
  drawPanel(c, 648, 'right', state);
  swapArrows(c, 8, state); swapArrows(c, 648, state);
  markers(c, 8, state, now); markers(c, 648, state, now);
  rr(c, 632, 210, 16, 60, 6, '#ffb020');
  text(c, 640, 240, 'VS', 11, '#462300');
  c.restore();
  hud(c, state);
  bottomStrip(c, state);
  if (state.toast && now < state.toast.until) {
    rr(c, 440, 58, 400, 34, 10, 'rgba(20,60,40,.92)', '#50ff96', 2);
    text(c, 640, 76, state.toast.msg, 15, '#c8ffe0');
  }
  drawLens(c, state);
}

// Magnifier lens following the cursor / keyboard focus point.
export function drawLens(c, state) {
  const { x, y } = state.lens;
  if (x < 0 || state.screen !== 'play') return;
  const px = x < 640 ? 8 : 648, side = x < 640 ? 'left' : 'right';
  c.save();
  c.beginPath(); c.arc(x, y, 54, 0, Math.PI * 2); c.clip();
  c.translate(x, y); c.scale(1.7, 1.7); c.translate(-x, -y);
  drawPanel(c, px, side, state);
  markers(c, px, state, performance.now());
  c.restore();
  ell(c, x, y, 54, 54, 'rgba(255,255,255,.06)', '#b4f0ff', 5);
  line(c, [[x + 39, y + 39], [x + 80, y + 84]], '#462d23', 11);
  line(c, [[x + 39, y + 39], [x + 80, y + 84]], '#ffbe5a', 5);
}

export function drawMap(c, state) {
  c.fillStyle = '#141038'; c.fillRect(0, 0, W, H);
  text(c, 640, 36, 'STALL MAP & STAMP ALBUM', 30, '#ffd65a');
  text(c, 640, 66, 'Find swaps to stamp each stall · 10 stalls × 3 rows = 30 stamps', 14, '#d2cdff', 'center', 600);
  STALLS.forEach((s, i) => {
    const col = i % 5, rowI = Math.floor(i / 5);
    const x = 40 + col * 244, y = 92 + rowI * 150;
    rr(c, x, y, 228, 134, 12, '#231c52', s.color, 3);
    for (let k = 0; k < 6; k++)
      poly(c, [[x + 8 + k * 36, y + 34], [x + 26 + k * 36, y + 12], [x + 44 + k * 36, y + 34]],
        k % 2 === 0 ? s.color : '#faf0dc');
    text(c, x + 114, y + 56, s.name, s.name.length > 10 ? 16 : 19, '#fff');
    text(c, x + 114, y + 80, `Stall ${i + 1} · ¥${s.price}`, 13, '#beb8eb', 'center', 600);
    for (let r = 0; r < 3; r++) {
      const on = state.stamps[r].has(i);
      ell(c, x + 74 + r * 40, y + 108, 15, 15, on ? '#ffb020' : '#37306e', on ? '#ffe6a0' : '#8278c8', 2);
      text(c, x + 74 + r * 40, y + 109, on ? '★' : String(r + 1), 13, on ? '#5a2d00' : '#aaa5dc');
    }
  });
  const total = state.stamps.reduce((n, s) => n + s.size, 0);
  rr(c, 440, 408, 400, 44, 10, '#5f2d6e', '#ffaadc', 2);
  text(c, 640, 431, `FESTIVAL STAMPS ${total}/30 · SCORE ${state.score.toLocaleString('en-US')}`, 17, '#ffebfa');
  text(c, 640, 466, 'Press M or click to return to the stalls', 12, '#beb8eb', 'center', 600);
}

export function drawWin(c, state) {
  drawPlay(c, { ...state, lens: { x: -1, y: -1 }, toast: null }, performance.now());
  c.fillStyle = 'rgba(10,6,34,.72)'; c.fillRect(0, 0, W, H);
  rr(c, 340, 78, 600, 324, 18, '#231c52', '#ffd65a', 3);
  const last = state.row >= 2;
  text(c, 640, 122, last ? 'FESTIVAL COMPLETE!' : 'ROW CLEARED!', 36, '#ffd65a');
  text(c, 640, 156, last ? 'All 27 swaps fixed across 10 stalls' : 'All 9 swaps fixed on this row', 16, '#d2cdff', 'center', 600);
  const stars = state.hearts >= 3 ? 3 : state.hearts === 2 ? 2 : 1;
  for (let i = 0; i < 3; i++)
    text(c, 560 + i * 80, 208, '★', 56, i < stars ? '#ffb020' : '#4a4066');
  const total = state.stamps.reduce((n, s) => n + s.size, 0);
  text(c, 640, 262, `SCORE ${state.score.toLocaleString('en-US')} · TIME LEFT ${Math.max(0, Math.ceil(state.time))}s`, 19, '#fff');
  text(c, 640, 294, `FESTIVAL STAMPS ${total}/30 · HEARTS ${'♥'.repeat(state.hearts)}${'♡'.repeat(3 - state.hearts)}`, 16, '#ffebfa');
  rr(c, 490, 322, 300, 48, 12, '#ffb020', '#fff0b4', 2);
  text(c, 640, 347, last ? 'PLAY AGAIN (R)' : 'NEXT ROW (N)', 19, '#411900');
}

export function drawLose(c, state) {
  drawPlay(c, { ...state, lens: { x: -1, y: -1 }, toast: null }, performance.now());
  c.fillStyle = 'rgba(34,6,20,.72)'; c.fillRect(0, 0, W, H);
  rr(c, 390, 118, 500, 244, 18, '#3a1430', '#ff7896', 3);
  text(c, 640, 168, 'THE LANTERNS DIM…', 32, '#ffbed2');
  text(c, 640, 206, `${state.found.size}/9 swaps fixed · score ${state.score.toLocaleString('en-US')}`, 16, '#fff', 'center', 600);
  rr(c, 490, 248, 300, 48, 12, '#ffb020', '#fff0b4', 2);
  text(c, 640, 273, 'TRY THIS ROW AGAIN (R)', 17, '#411900');
}
