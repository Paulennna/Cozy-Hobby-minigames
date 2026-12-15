// Zeros are blank. Permuting digits preserves all row, column and box constraints.
const seed =
  '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
export function peers(a: number, b: number) {
  return (
    Math.floor(a / 9) === Math.floor(b / 9) ||
    a % 9 === b % 9 ||
    (Math.floor(a / 27) === Math.floor(b / 27) &&
      Math.floor((a % 9) / 3) === Math.floor((b % 9) / 3))
  );
}
export function conflict(board: number[], i: number) {
  return (
    !!board[i] && board.some((v, j) => i !== j && v === board[i] && peers(i, j))
  );
}
export function solved(board: number[]) {
  return (
    board.length === 81 &&
    board.every((v, i) => v >= 1 && v <= 9 && !conflict(board, i))
  );
}
export function puzzle() {
  const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  for (let i = 8; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [digits[i], digits[j]] = [digits[j], digits[i]];
  }
  const transpose = Math.random() < 0.5;
  const reverse = Math.random() < 0.5;
  return Array.from(seed, (_, i) => {
    const j = transpose ? (i % 9) * 9 + Math.floor(i / 9) : i;
    return digits[Number(seed[reverse ? 80 - j : j]) - 1] ?? 0;
  });
}
