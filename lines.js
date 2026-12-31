const N = [0, 1, 2, 3, 4];
const LINES = [
  ...N.map(row => N.map(col => row * 5 + col)),
  ...N.map(col => N.map(row => row * 5 + col)),
  N.map(i => i * 6),
  N.map(i => i * 4 + 4),
];

// Rows, columns and diagonals through `field` that are fully checked
export const completedLines = (state, field) =>
  LINES.filter(line => line.includes(field) && line.every(i => state[i]));
