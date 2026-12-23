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

// Every permutation of our seed can be solved by forced moves alone.
// Derive the answer once from the locked clues, never from player guesses.
export function startSudoku(initial = puzzle()) {
  const answer = initial.slice();
  while (!solved(answer)) {
    let progress = false;
    for (let i = 0; i < answer.length; i++) {
      if (answer[i]) continue;
      const options = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(n =>
        !answer.some((value, j) => value === n && peers(i, j)),
      );
      if (options.length === 1) {
        answer[i] = options[0];
        progress = true;
      }
    }
    if (!progress) throw new Error('Sudoku seed requires guessing or is invalid');
  }
  const history: { index: number; previous: number }[] = [];
  return { initial, answer, board: initial, selected: initial.indexOf(0), history };
}

type Round = ReturnType<typeof startSudoku>;

export function incorrect(round: Round, i: number) {
  return round.board[i] !== 0 && round.board[i] !== round.answer[i];
}

export function move(round: Round, action: number | 'hint' | 'undo'): Round {
  const { board, answer, history, selected, initial } = round;
  if (solved(board)) return round;
  if (action === 'undo') {
    const last = history[history.length - 1];
    if (!last) return round;
    const restored = board.slice();
    restored[last.index] = last.previous;
    return { ...round, selected: last.index, board: restored, history: history.slice(0, -1) };
  }
  let index = selected;
  if (action === 'hint' && board[index] === answer[index]) {
    index = board.findIndex((_, i) => incorrect(round, i));
    if (index < 0) index = board.indexOf(0);
  }
  const value = action === 'hint' ? answer[index] : action;
  if (index < 0 || initial[index] || board[index] === value) return round;
  const next = board.slice();
  next[index] = value;
  return {
    ...round, board: next, selected: index,
    history: [...history, { index, previous: board[index] }],
  };
}
