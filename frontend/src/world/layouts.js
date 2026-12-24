/** Pure geometry: where each character stands. No three.js, so Node can test it. */

export const TRAY_TOP = 0.06;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const SPACING = 1.16;

/** Radius of a disc that holds `count` characters of radius r in one layer. */
export const discRadius = (count, r) => r * (SPACING * Math.sqrt(count) + 1);

/** The i-th seat of a sunflower-shaped crowd. */
export function discSeat(i, r) {
  const distance = r * SPACING * Math.sqrt(i + 0.5);
  return [Math.cos(i * GOLDEN) * distance, Math.sin(i * GOLDEN) * distance];
}

/** Characters per row and radius for columns of at most `tallest` in a space of width x height. */
export function columnShape(tallest, columns, width, height, most = 0.42) {
  const slot = width / Math.max(1, columns);
  let best = { r: 0, across: 1 };
  for (let across = 1; across <= 24; across++) {
    const rows = Math.ceil(tallest / across);
    const r = Math.min(most, (slot * 0.80) / (across * 2), height / (Math.max(1, rows) * 1.94));
    if (r > best.r) best = { r, across };
  }
  return { ...best, slot };
}

/** Seat i of a column standing at x. */
export function columnSeat(i, x, { r, across }) {
  const row = Math.floor(i / across), place = i % across;
  return [x + (place - (across - 1) / 2) * r * 2, r + row * r * 1.94, 0];
}
