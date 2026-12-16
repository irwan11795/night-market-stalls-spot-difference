// Game state and rules: click a swap in either panel to fix it, wrong clicks
// cost 5 seconds and a heart, lantern hints pulse one unfound swap.
import { ROWS } from './stalls.js';
import { drawPlay, drawMap, drawWin, drawLose, W, H } from './render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

export function newState() {
  return {
    screen: 'play', row: 0, found: new Set(), score: 0, combo: 0,
    hearts: 3, hints: 2, time: ROWS[0].time,
    stamps: [new Set(), new Set(), new Set()],
    lens: { x: -1, y: -1 }, toast: null, hintPulse: null, shakeUntil: 0,
  };
}
let state = newState();
let lastTick = performance.now();

function startRow(row, keepScore = true) {
  const score = keepScore ? state.score : 0;
  const stamps = keepScore ? state.stamps : [new Set(), new Set(), new Set()];
  state = { ...newState(), row, score, stamps, time: ROWS[row].time, lens: state.lens };
}

function toast(msg) { state.toast = { msg, until: performance.now() + 2200 }; }

// A found swap stamps its stall (both stalls for the hero sign swap).
function stampFor(diff) {
  const ids = diff.swap ?? (diff.stall !== undefined ? [diff.stall] : []);
  for (const i of ids) state.stamps[state.row].add(i);
}

export function clickAt(x, y) {
  if (state.screen === 'map') { state.screen = 'play'; return 'back'; }
  if (state.screen === 'win') { advance(); return 'advance'; }
  if (state.screen === 'lose') { startRow(state.row); return 'retry'; }
  if (y < 52 || y > 428) return 'hud';
  const px = x < 640 ? 8 : 648;
  const lx = x - px;
  for (const d of ROWS[state.row].diffs) {
    if (state.found.has(d.id)) continue;
    const q = ((lx - d.x) / (d.rx + 6)) ** 2 + ((y - d.y) / (d.ry + 6)) ** 2;
    if (q <= 1) {
      state.found.add(d.id);
      state.combo += 1;
      const gained = 100 + state.combo * 40;
      state.score += gained;
      stampFor(d);
      toast(`✓ ${d.label}  +${gained}`);
      if (state.found.size === 9) {
        state.score += Math.ceil(Math.max(0, state.time)) * 5 + state.hearts * 150;
        state.screen = 'win';
      }
      return 'found:' + d.id;
    }
  }
  state.combo = 0;
  state.hearts -= 1;
  state.time -= 5;
  state.shakeUntil = performance.now() + 320;
  toast('✗ Wrong click — 5s and a heart lost');
  if (state.hearts <= 0 || state.time <= 0) state.screen = 'lose';
  return 'wrong';
}

export function useHint() {
  if (state.screen !== 'play' || state.hints <= 0) return 'no-hint';
  const open = ROWS[state.row].diffs.filter(d => !state.found.has(d.id));
  if (!open.length) return 'no-hint';
  state.hints -= 1;
  state.hintPulse = { diff: open[0], until: performance.now() + 2600 };
  toast('🏮 Lantern hint: watch the golden ring');
  return 'hint:' + open[0].id;
}

function advance() {
  if (state.row >= 2) startRow(0, false);
  else startRow(state.row + 1);
}

function frame(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (state.screen === 'play' && !state.frozen) {
    state.time -= dt;
    if (state.time <= 0) { state.time = 0; state.screen = 'lose'; }
  }
  if (state.screen === 'map') drawMap(ctx, state);
  else if (state.screen === 'win') drawWin(ctx, state);
  else if (state.screen === 'lose') drawLose(ctx, state);
  else drawPlay(ctx, state, now);
  requestAnimationFrame(frame);
}

// Deterministic screenshot states (#shot1..#shot4): frozen clock, exact HUD.
function shotState(n) {
  state = newState();
  state.frozen = true;
  if (n === 1) {
    state.found = new Set(['sign-swap', 'price-kakigori', 'shooting-dark']);
    state.score = 1240; state.combo = 4; state.time = 167;
    state.stamps[0] = new Set([0, 1, 2, 8]);
    state.lens = { x: 648 + 347, y: 351 };
  } else if (n === 2) {
    startRow(1); state.frozen = true;
    state.found = new Set(['sign-swap', 'price-takoyaki']);
    state.score = 2860; state.combo = 6; state.time = 121; state.hearts = 2;
    state.stamps[0] = new Set([0, 1, 2, 3, 4, 5, 6]);
    state.stamps[1] = new Set([0, 2, 3]);
    state.lens = { x: 648 + 470, y: 190 };
  } else if (n === 3) {
    state.screen = 'map'; state.score = 4120;
    state.stamps[0] = new Set([0, 1, 2, 3, 4, 5, 6, 7]);
    state.stamps[1] = new Set([0, 2, 3, 8]);
  } else if (n === 4) {
    state.row = 2;
    state.found = new Set(ROWS[2].diffs.map(d => d.id));
    state.score = 8940; state.combo = 9; state.time = 74; state.hearts = 3;
    state.stamps = [new Set([0,1,2,3,4,5,6,7,8,9]), new Set([0,1,2,3,4,5,6,7,8,9]),
                    new Set([0,1,2,3,4,5,6,7,8,9])];
    state.screen = 'win';
  }
}

const shot = location.hash.match(/^#shot([1-4])$/);
if (!shot) document.getElementById('help').hidden = false;
if (shot) shotState(Number(shot[1]));

function toGame(ev) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * W / r.width, y: (ev.clientY - r.top) * H / r.height };
}
canvas.addEventListener('pointermove', ev => { state.lens = toGame(ev); });
canvas.addEventListener('pointerdown', ev => { const p = toGame(ev); state.lens = p; clickAt(p.x, p.y); });
addEventListener('keydown', ev => {
  const step = ev.shiftKey ? 42 : 16;
  if (state.lens.x < 0) state.lens = { x: 640, y: 240 };
  if (ev.key === 'ArrowLeft') state.lens.x = Math.max(8, state.lens.x - step);
  else if (ev.key === 'ArrowRight') state.lens.x = Math.min(1272, state.lens.x + step);
  else if (ev.key === 'ArrowUp') state.lens.y = Math.max(52, state.lens.y - step);
  else if (ev.key === 'ArrowDown') state.lens.y = Math.min(428, state.lens.y + step);
  else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); clickAt(state.lens.x, state.lens.y); }
  else if (ev.key === 'h' || ev.key === 'H') useHint();
  else if (ev.key === 'm' || ev.key === 'M') state.screen = state.screen === 'map' ? 'play' : 'map';
  else if (ev.key === 'n' || ev.key === 'N') { if (state.screen === 'win') advance(); }
  else if (ev.key === 'r' || ev.key === 'R') startRow(state.screen === 'win' && state.row >= 2 ? 0 : state.row, state.screen !== 'win');
});

// Exposed for local gameplay verification only.
window.__spot = { get state() { return state; }, clickAt, useHint, startRow };

requestAnimationFrame(frame);
