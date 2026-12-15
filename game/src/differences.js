// Difference generation: 7 kinds, all real code paths applied to the right panel.
// removed / added / recolored / moved / resized / flipped / pattern-changed.
import { mulberry32, rngRange, rngPick, rngShuffle } from './random.js';
import { DIFFS_PER_SCENE } from './scenes.js';

export const DIFF_KINDS = ['removed', 'added', 'recolored', 'moved', 'resized', 'flipped', 'pattern'];
export const ALT_COLORS = ['#12b5a5', '#ff2e88', '#ffd400', '#7c4dff', '#00b0ff', '#ff6d00', '#69f0ae', '#ff5252'];
const ADDABLE = ['crab', 'shell', 'starfish', 'bird', 'buoy', 'umbrella'];

// Returns {diffs, rightElements}: diffs carry the click target (panel-local x/y, r).
export function buildDifferences(scene) {
  const rng = mulberry32(555000 + scene.index * 104729);
  const base = scene.elements;
  const right = base.map((e) => ({ ...e }));
  const order = rngShuffle(rng, base.map((_, i) => i)).slice(0, DIFFS_PER_SCENE - 1);
  const kinds = rngShuffle(rng, DIFF_KINDS.slice());
  const diffs = [];
  order.forEach((elIdx, k) => {
    const kind = kinds[k % DIFF_KINDS.length];
    const el = right[elIdx];
    const d = { kind, elIndex: elIdx, x: el.x, y: el.y, r: 30, found: false };
    if (kind === 'removed') { el.hidden = true; }
    if (kind === 'recolored') { el.color = rngPick(rng, ALT_COLORS.filter((c) => c !== el.color)); }
    if (kind === 'moved') { el.x += rngRange(rng, 34, 52) * (rng() > 0.5 ? 1 : -1); el.y += rngRange(rng, -8, 8); d.x = el.x; d.y = el.y; }
    if (kind === 'resized') { el.s = el.s * 1.55; d.r = 34; }
    if (kind === 'flipped') { el.flip = true; }
    if (kind === 'pattern') { el.pattern = (el.pattern + 1 + Math.floor(rng() * 2)) % 3; }
    diffs.push(d);
  });
  // one 'added' difference: an element that exists only on the right panel
  const ax = rngRange(rng, 60, 500), ay = rngRange(rng, 300, 390);
  right.push({ type: rngPick(rng, ADDABLE), x: ax, y: ay, s: 1, color: rngPick(rng, ALT_COLORS), flip: false, pattern: 1, addedOnly: true });
  diffs.push({ kind: 'added', elIndex: right.length - 1, x: ax, y: ay, r: 30, found: false });
  return { diffs, rightElements: right };
}
export function totalDifferences(sceneCount) { return sceneCount * DIFFS_PER_SCENE; }
