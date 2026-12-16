# night-market-stalls-spot-difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/irwan11795/night-market-stalls-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/irwan11795/night-market-stalls-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**10 NIGHT-MARKET STALLS — Spot 9 Swapped Signs & Snacks**

Two near-identical festival panels, ORIGINAL vs SWAPPED?, across **10 named
stalls** — takoyaki, taiyaki, kakigori, yakisoba, okonomiyaki in front; choco
banana, ringo ame, ikayaki, shooting gallery and goldfish scooping behind.
Someone has been swapping things between stalls: **9 counted swaps per row**
(signs traded between stalls, prices rewritten, noren recoloured, snacks
missing or changed, a lantern gone dark). The **SWAP BOARD** tracks every fix;
finding the hero sign swap draws the swap arrows between the two signs and
stamps both stalls in your festival album.

- **3 stall rows** (First Lanterns, Fireworks Crowd, Last Train Home), 9 swaps
  each, **30 festival stamps** to collect (10 stalls × 3 rows).
- Click a swap in either panel: green ring, counter drops, combo and score rise.
- Wrong click: **−5 seconds and −1 of 3 hearts**, combo resets, screen shakes.
- **2 lantern hints** per row pulse a golden ring on an unfound swap.
- A magnifier lens follows your cursor (or arrow keys); Enter clicks.
- Stall map & stamp album on **M**; row-clear and festival-complete screens
  award 1–3 stars from hearts left, plus time and heart bonuses.

## Play

Serve `game/` with any static server and open `index.html` (offline, no network):

```sh
python3 -m http.server --directory game 8080
# then open http://localhost:8080
```

Mouse or arrow keys + Enter to spot · **H** lantern hint · **M** stall map ·
**N** next row · **R** restart row.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-game.ts`, unchanged.
