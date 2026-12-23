import assert from 'node:assert/strict';
import { test } from 'node:test';
import { conflict, incorrect, move, solved, startSudoku } from '../src/games/sudoku';

test('the screenshot mistake is incorrect even without a duplicate', () => {
  const clues = Array.from('850149000302000100007000000080090050240701083060020040000000200001000809000362015', Number);
  const round = startSudoku(clues);
  const wrong = move({ ...round, selected: 18 }, 1);
  assert.equal(conflict(wrong.board, 18), false);
  assert.ok(incorrect(wrong, 18));
  const fixed = move(wrong, 'hint');
  assert.equal(fixed.board[18], 4);
  assert.equal(incorrect(fixed, 18), false);
  assert.equal(move({ ...fixed, selected: 19 }, 'hint').board[19], 1);
  assert.deepEqual(move(fixed, 'undo'), wrong);
  assert.deepEqual(move(move(fixed, 0), 'undo'), fixed);
  assert.equal(clues[18], 0);
});

test('hints fill one square at a time and completed games stay locked', () => {
  let round = startSudoku();
  assert.equal(move(round, 'undo'), round);
  for (let i = 1; i <= 51; i++) {
    round = move(round, 'hint');
    assert.equal(round.board.filter(n => !n).length, 51 - i);
  }
  assert.ok(solved(round.board));
  assert.equal(move(round, 'undo'), round);
  assert.equal(startSudoku().history.length, 0);
});
