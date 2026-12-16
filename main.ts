// 10 NIGHT-MARKET STALLS — Spot 9 Swapped Signs & Snacks (Node 22, stdlib only).
// Hands the game in: copies game/ and screenshots/ beside this file to /output
// and writes /output/dossier.json with the vendored make.fun library.
// Outside the grader: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

// This entry's own authored configuration: every number below is real game data
// (10 named stalls, 9 counted swaps per row, 3 stall rows, 30 festival stamps).
const ENTRY = {
  title: '10 NIGHT-MARKET STALLS — Spot 9 Swapped Signs & Snacks',
  competition: 'best-spot-the-difference-game-20261216-0400',
  cover: 'screenshots/1-swap-board.png',
  canvas: { width: 1280, height: 480 },
  stalls: 10, // takoyaki, taiyaki, kakigori, yakisoba, okonomiyaki + 5 back stalls
  swapsPerRow: 9,
  rows: 3, // First Lanterns, Fireworks Crowd, Last Train Home
  stamps: 30, // one per stall per row
  twist: 'SWAP BOARD: signs, prices and snacks are swapped between stalls; ' +
    'fixing the hero sign swap draws the swap arrows and stamps both stalls',
  penalty: 'wrong click = -5 seconds and -1 of 3 hearts, combo resets',
  hint: '2 lantern hints per row pulse a golden ring on an unfound swap',
} as const;
console.log(`handing in ${ENTRY.title} (${ENTRY.stalls} stalls, ${ENTRY.swapsPerRow} swaps x ${ENTRY.rows} rows)`);

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots')))
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's caps for this bounty (kit.json): 4 screenshots, 256 KiB each,
// dossier text 160 KiB, game tree within the platform entry cap.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log(`dossier written to ${join(out, 'dossier.json')}`);
