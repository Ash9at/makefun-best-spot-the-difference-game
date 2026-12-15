// Procedural coastal scenes: layered generators (sky / sea / land / structures /
// creatures / props) compose each scene from a seed. 12 scenes x ~26 elements.
import { mulberry32, rngRange, rngInt, rngPick, rngShuffle } from './random.js';

export const PANEL_W = 560;
export const PANEL_H = 420;
export const DIFFS_PER_SCENE = 8;
export const SCENE_COUNT = 12;

export const THEMES = [
  { name: 'Dawn Harbor', sky: ['#f7c98b', '#fdeeda'], sea: '#3e7ea6', sand: '#ecd9a8', accent: '#d95f43' },
  { name: 'Noon Reef', sky: ['#7ec8f2', '#dff4ff'], sea: '#1f8ac0', sand: '#f4e3ae', accent: '#e33f5e' },
  { name: 'Sunset Cove', sky: ['#f28c5a', '#ffe3b3'], sea: '#4a6fa5', sand: '#e8c795', accent: '#8e3b63' },
  { name: 'Night Lighthouse', sky: ['#1d2a52', '#46598c'], sea: '#16283f', sand: '#8d8266', accent: '#ffd94d' },
  { name: 'Storm Bay', sky: ['#6d7b8c', '#b9c4cc'], sea: '#33566b', sand: '#c9bb94', accent: '#c22f2f' },
  { name: 'Coral Lagoon', sky: ['#8fe3d4', '#eafff8'], sea: '#19a7a0', sand: '#f7ecc0', accent: '#ff7b54' },
  { name: 'Foggy Pier', sky: ['#b9c9c4', '#eef3ec'], sea: '#5d8579', sand: '#d8cba4', accent: '#37503f' },
  { name: 'Golden Dunes', sky: ['#ffd97a', '#fff3cf'], sea: '#2f9e8f', sand: '#f2d98c', accent: '#b3541e' },
  { name: 'Violet Dusk', sky: ['#7a5fa8', '#e8b7e0'], sea: '#3c4a7d', sand: '#cdb894', accent: '#ffe066' },
  { name: 'Emerald Coast', sky: ['#9fe8a8', '#f2ffe9'], sea: '#1e9e6a', sand: '#efe0ac', accent: '#d1495b' },
  { name: 'Scarlet Regatta', sky: ['#ffb3a0', '#fff0e0'], sea: '#2b6cb0', sand: '#eedcae', accent: '#c81e3a' },
  { name: 'Moonlit Tidepools', sky: ['#27356b', '#6a7fc0'], sea: '#1d3350', sand: '#9a8f70', accent: '#a8e6ff' },
];

const CREATURES = ['crab', 'bird', 'fish', 'turtle'];
const PROPS = ['shell', 'starfish', 'buoy', 'umbrella', 'rock', 'bucket'];
const STRUCTURES = ['lighthouse', 'house', 'palm', 'boat', 'pierpost'];

// Build one scene: a flat element list in panel-local coordinates.
// Element: {type, x, y, s(scale), color, flip, pattern}
export function generateScene(sceneIndex) {
  const rng = mulberry32(1000 + sceneIndex * 7919);
  const theme = THEMES[sceneIndex % THEMES.length];
  const els = [];
  const add = (type, x, y, s, color, extra = {}) =>
    els.push({ type, x, y, s, color, flip: false, pattern: 0, ...extra });

  // sky layer
  add('sun', rngRange(rng, 60, 500), rngRange(rng, 36, 84), rngRange(rng, 0.8, 1.2), theme.accent);
  for (let i = 0; i < 4; i++) add('cloud', rngRange(rng, 40, 520), rngRange(rng, 26, 110), rngRange(rng, 0.7, 1.4), '#ffffff');
  for (let i = 0; i < 3; i++) add('bird', rngRange(rng, 50, 510), rngRange(rng, 40, 130), rngRange(rng, 0.7, 1.1), '#2b3a4a');
  // sea layer
  for (let i = 0; i < 3; i++) add('fish', rngRange(rng, 40, 520), rngRange(rng, 205, 258), rngRange(rng, 0.7, 1.1), rngPick(rng, ['#ff9f43', '#f65e7c', '#4ecdc4']));
  add('boat', rngRange(rng, 90, 430), rngRange(rng, 196, 224), rngRange(rng, 0.9, 1.2), rngPick(rng, ['#c0392b', '#2471a3', '#7d3c98']), { pattern: rngInt(rng, 0, 2) });
  add('buoy', rngRange(rng, 50, 510), rngRange(rng, 214, 244), 1, rngPick(rng, ['#e33f5e', '#ff9f43']), { pattern: rngInt(rng, 0, 2) });
  // land / structures
  const structs = rngShuffle(rng, STRUCTURES).slice(0, 4);
  const sx = [80, 215, 350, 480];
  structs.forEach((t, i) => add(t, sx[i] + rngRange(rng, -14, 14), t === 'boat' ? 210 : rngRange(rng, 268, 300), rngRange(rng, 0.9, 1.25), rngPick(rng, [theme.accent, '#8a5a2b', '#38618c', '#b3541e']), { pattern: rngInt(rng, 0, 2) }));
  // creatures + props on the sand
  for (let i = 0; i < 4; i++) add(rngPick(rng, CREATURES), rngRange(rng, 36, 524), rngRange(rng, 300, 392), rngRange(rng, 0.75, 1.15), rngPick(rng, ['#e05252', '#3f7fbf', '#39a06b', '#8e6cc8']));
  for (let i = 0; i < 5; i++) add(rngPick(rng, PROPS), rngRange(rng, 30, 530), rngRange(rng, 296, 398), rngRange(rng, 0.75, 1.2), rngPick(rng, ['#ffb84d', '#f2f2f2', '#e33f5e', '#7fb069', '#5aa9e6']), { pattern: rngInt(rng, 0, 2) });
  return { index: sceneIndex, theme, elements: els };
}
