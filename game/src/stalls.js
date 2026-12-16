// The ten named festival stalls and the nine counted swaps in each stall row.
// Every difference is data: a hit ellipse in panel coordinates plus the
// mutation the renderer applies to the SWAPPED? panel.
export const STALLS = [
  { name: 'TAKOYAKI',    price: 600, color: '#dc3746', kind: 'takoyaki', row: 'front' },
  { name: 'TAIYAKI',     price: 400, color: '#f58c28', kind: 'taiyaki',  row: 'front' },
  { name: 'KAKIGORI',    price: 500, color: '#28a0dc', kind: 'kakigori', row: 'front' },
  { name: 'YAKISOBA',    price: 700, color: '#5a46c8', kind: 'yakisoba', row: 'front' },
  { name: 'OKONOMIYAKI', price: 800, color: '#23aa6e', kind: 'okonomi',  row: 'front' },
  { name: 'CHOCO BANANA', price: 500, color: '#9650c8', kind: 'choco',   row: 'back' },
  { name: 'RINGO AME',   price: 400, color: '#e12d4b', kind: 'ringo',    row: 'back' },
  { name: 'IKAYAKI',     price: 650, color: '#f06e37', kind: 'ikayaki',  row: 'back' },
  { name: 'SHOOTING',    price: 300, color: '#2d82d2', kind: 'shooting', row: 'back' },
  { name: 'GOLDFISH',    price: 300, color: '#14afbe', kind: 'goldfish', row: 'back' },
];

// Panel geometry shared by renderer and hit-testing (panel is 624x376).
export const FRONT_X = i => 6 + i * 124;    // front stall i (0..4), sign top y=230
export const BACK_X = i => 8 + (i - 5) * 124; // back stall i (5..9), sign top y=126

const sign = i => i < 5
  ? { x: FRONT_X(i) + 59, y: 244, rx: 56, ry: 17 }
  : { x: BACK_X(i) + 59, y: 134, rx: 52, ry: 13 };
const priceTag = i => i < 5
  ? { x: FRONT_X(i) + 93, y: 351, rx: 24, ry: 14 }
  : { x: BACK_X(i) + 93, y: 214, rx: 20, ry: 11 };
const goods = i => ({ x: BACK_X(i) + 59, y: 190, rx: 52, ry: 26 });
const counter = i => ({ x: FRONT_X(i) + 66, y: 388, rx: 44, ry: 24 });
const noren = i => ({ x: FRONT_X(i) + 59, y: 310, rx: 54, ry: 24 });

// Three stall rows, nine swaps each. `swap:[a,b]` marks the hero sign swap:
// once found, the renderer draws the swap arrows between the two signs.
export const ROWS = [
  {
    title: 'Stall Row 1/3 · First Lanterns', sky: ['#18124e', '#3a2a7a'], time: 180,
    diffs: [
      { id: 'sign-swap', swap: [0, 1], ...sign(0), label: 'TAKOYAKI and TAIYAKI signs swapped' },
      { id: 'price-kakigori', stall: 2, to: 800, ...priceTag(2), label: 'Kakigori price ¥500 became ¥800' },
      { id: 'lantern-out', x: 354, y: 93, rx: 24, ry: 24, label: 'One festival lantern went dark' },
      { id: 'ringo-green', stall: 6, ...goods(6), label: 'A ringo ame turned green' },
      { id: 'noren-red', stall: 3, to: '#e13746', ...noren(3), label: 'Yakisoba noren turned red' },
      { id: 'egg-gone', stall: 4, ...counter(4), label: 'The okonomiyaki egg vanished' },
      { id: 'ikayaki-missing', stall: 7, ...goods(7), label: 'One ikayaki skewer is missing' },
      { id: 'choco-pink', stall: 5, ...goods(5), label: 'A choco banana turned pink' },
      { id: 'goldfish-empty', stall: 9, ...goods(9), label: 'A goldfish bag is empty' },
    ],
  },
  {
    title: 'Stall Row 2/3 · Fireworks Crowd', sky: ['#120e42', '#4a2470'], time: 170,
    diffs: [
      { id: 'sign-swap', swap: [2, 3], ...sign(2), label: 'KAKIGORI and YAKISOBA signs swapped' },
      { id: 'price-takoyaki', stall: 0, to: 900, ...priceTag(0), label: 'Takoyaki price ¥600 became ¥900' },
      { id: 'taiyaki-two', stall: 1, ...counter(1), label: 'One taiyaki is missing from the tray' },
      { id: 'shooting-flip', stall: 8, ...goods(8), label: 'Shooting prizes flipped their points' },
      { id: 'noren-blue', stall: 0, to: '#2d82d2', ...noren(0), label: 'Takoyaki noren turned blue' },
      { id: 'lantern-purple', x: 202, y: 93, rx: 24, ry: 24, label: 'One lantern changed colour' },
      { id: 'ringo-missing', stall: 6, ...goods(6), label: 'One ringo ame is missing' },
      { id: 'okonomi-plain', stall: 4, ...counter(4), label: 'Okonomiyaki lost its mayo stripes' },
      { id: 'goldfish-blue', stall: 9, ...goods(9), label: 'A goldfish turned blue' },
    ],
  },
  {
    title: 'Stall Row 3/3 · Last Train Home', sky: ['#0d0a38', '#33205e'], time: 160,
    diffs: [
      { id: 'sign-swap', swap: [8, 9], ...sign(8), label: 'SHOOTING and GOLDFISH signs swapped' },
      { id: 'price-ikayaki', stall: 7, to: 350, ...priceTag(7), label: 'Ikayaki price ¥650 became ¥350' },
      { id: 'kakigori-green', stall: 2, ...counter(2), label: 'Pink kakigori turned melon green' },
      { id: 'yakisoba-plain', stall: 3, ...counter(3), label: 'Yakisoba lost its greens' },
      { id: 'vendor-hat', stall: 1, x: FRONT_X(1) + 30, y: 352, rx: 22, ry: 26, label: 'The taiyaki vendor changed headband' },
      { id: 'noren-yellow', stall: 4, to: '#f5b428', ...noren(4), label: 'Okonomiyaki noren turned yellow' },
      { id: 'lantern-out-2', x: 506, y: 93, rx: 24, ry: 24, label: 'One festival lantern went dark' },
      { id: 'choco-missing', stall: 5, ...goods(5), label: 'One choco banana is missing' },
      { id: 'takoyaki-sauce', stall: 0, ...counter(0), label: 'Takoyaki lost its sauce drizzle' },
    ],
  },
];

export const DIFFS_PER_ROW = 9;
export const STALL_COUNT = 10;
