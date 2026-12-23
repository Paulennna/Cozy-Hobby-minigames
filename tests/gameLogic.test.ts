import { cardPairs } from '../src/config/cardPairs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { advanceCrochet, highlightedStitch } from '../src/games/crochetLogic';
import {
  createDeck,
  matchingReducer,
  newMatchingState,
} from '../src/games/matchingLogic';
import { gameSettings } from '../src/config/gameSettings';
import { spots, roomAspect, isNight } from '../src/config/roomLayout';

// A fixed random source makes the shuffle repeatable for assertions.
const deck = createDeck(() => 0.5);

function reveal(state: ReturnType<typeof newMatchingState>, id: number) {
  return matchingReducer(state, { type: 'reveal', id });
}

test('crochet ignores the wrong stitch and duplicate rapid taps', () => {
  const initial = { completedStitches: 0 };
  assert.equal(
    advanceCrochet(
      initial,
      { type: 'stitch', index: 1, expectedStep: 0 },
      10,
      5,
    ),
    initial,
  );
  const action = { type: 'stitch' as const, index: 0, expectedStep: 0 };
  const next = advanceCrochet(initial, action, 10, 5);
  assert.equal(next.completedStitches, 1);
  assert.equal(advanceCrochet(next, action, 10, 5), next);
});

test('crochet completes exactly ten stitches and replays from zero', () => {
  let state = { completedStitches: 0 };
  for (let step = 0; step < gameSettings.stitchGoal; step += 1) {
    state = advanceCrochet(
      state,
      {
        type: 'stitch',
        index: highlightedStitch(step, gameSettings.stitchPositions),
        expectedStep: step,
      },
      gameSettings.stitchGoal,
      gameSettings.stitchPositions,
    );
    assert.equal(state.completedStitches, step + 1);
  }
  assert.equal(
    advanceCrochet(
      state,
      { type: 'stitch', index: 0, expectedStep: 10 },
      10,
      5,
    ),
    state,
  );
  assert.deepEqual(advanceCrochet(state, { type: 'reset' }, 10, 5), {
    completedStitches: 0,
  });
});

test('shuffle preserves 20 unique cards and ten pairs', () => {
  for (let seed = 0; seed < 20; seed += 1) {
    const shuffled = createDeck(() => seed / 20);
    assert.equal(new Set(shuffled.map((card) => card.id)).size, 20);
    for (const pair of cardPairs) {
      assert.equal(shuffled.filter((card) => card.pair === pair).length, 2);
    }
  }
  assert.notDeepEqual(
    createDeck(() => 0),
    createDeck(() => 0.99),
  );
});

test('matching ignores a second tap on the same card and invalid IDs', () => {
  const state = reveal(newMatchingState(deck), 0);
  assert.equal(reveal(state, 0), state);
  assert.equal(reveal(state, 99), state);
  assert.deepEqual(state.revealedIds, [0]);
});

test('a mismatch locks out rapid third taps until hidden', () => {
  const state = reveal(reveal(newMatchingState(deck), 0), 2);
  assert.deepEqual(state.revealedIds, [0, 2]);
  assert.equal(reveal(state, 4), state);
  const hidden = matchingReducer(state, { type: 'hide', round: state.round });
  assert.deepEqual(hidden.revealedIds, []);
  assert.deepEqual(reveal(hidden, 4).revealedIds, [4]);
});

test('matches stay visible through later mismatches', () => {
  const matched = reveal(reveal(newMatchingState(deck), 0), 1);
  assert.deepEqual(matched.matchedIds, [0, 1]);
  assert.deepEqual(matched.revealedIds, []);
  assert.equal(reveal(matched, 0), matched);
  const mismatch = reveal(reveal(matched, 2), 4);
  const hidden = matchingReducer(mismatch, { type: 'hide', round: 0 });
  assert.deepEqual(hidden.matchedIds, [0, 1]);
});

test('all ten pairs complete the game', () => {
  let state = newMatchingState(deck);
  for (let id = 0; id < deck.length; id++) state = reveal(state, id);
  assert.equal(state.matchedIds.length, 20);
  assert.deepEqual(state.revealedIds, []);
});

test('replay clears progress and rejects a timer from the previous round', () => {
  const waiting = reveal(reveal(newMatchingState(deck), 0), 2);
  const restarted = matchingReducer(waiting, {
    type: 'reset',
    cards: createDeck(() => 0),
  });
  assert.equal(restarted.round, 1);
  assert.deepEqual(restarted.matchedIds, []);
  assert.deepEqual(restarted.revealedIds, []);
  const freshTap = reveal(restarted, 4);
  assert.equal(
    matchingReducer(freshTap, { type: 'hide', round: waiting.round }),
    freshTap,
  );
});

import { puzzle, conflict, solved } from '../src/games/sudoku';
import { step, fresh, finished, clamp } from '../src/games/arcade';
test('day boundaries follow local hours', () => {
  assert.deepEqual([5, 6, 17, 18, 23].map(isNight), [
    true,
    false,
    false,
    true,
    true,
  ]);
});
test('room objects stay inside and remain distinct on small phones', () => {
  const values = Object.values(spots);
  for (const [x, y] of values) {
    assert.ok(
      Math.min(x, 100 - x) * 2.6 >= 26 && Math.min(y, 100 - y) * 2.6 / roomAspect >= 26,
    );
    for (const [a, b] of values)
      if (x !== a || y !== b)
        assert.ok(Math.abs(x - a) * 2.6 >= 52 || Math.abs(y - b) * 2.6 / roomAspect >= 52);
  }
});
test('Sudoku rejects duplicate rows, columns and boxes', () => {
  for (const i of [8, 72, 10]) {
    const board = Array(81).fill(0);
    board[0] = board[i] = 7;
    assert.ok(conflict(board, 0));
    assert.ok(!solved(board));
  }
});
test('Sudoku has one solution and can be finished by singles', () => {
  const board = puzzle();
  assert.equal(board.filter((n) => !n).length, 51);
  while (!solved(board)) {
    let progress = false;
    for (let i = 0; i < 81; i++) {
      if (board[i]) continue;
      const options = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => {
        board[i] = n;
        return !conflict(board, i);
      });
      board[i] = options.length === 1 ? options[0] : 0;
      if (board[i]) progress = true;
    }
    assert.ok(progress);
  }
});
test('brick hits, paddle bounce and terminal states', () => {
  const s = fresh('brick');
  const hit = step({ ...s, x: 24, y: 42.5 }, 'brick', 150, 0);
  assert.equal(hit.left.length, 23);
  assert.equal(hit.score, 1);
  assert.ok(hit.vy > 0);
  assert.ok(step({ ...s, y: 259, vy: 159 }, 'brick', 150, 0).vy < 0);
  assert.ok(finished({ ...s, score: 24 }, 'brick'));
  assert.equal(clamp(-10), 33);
  assert.equal(clamp(330), 267);
});
test('console wins at ten and ends after three misses', () => {
  const s = fresh('console');
  const win = step({ ...s, y: 259.9, score: 9 }, 'console', 150, 0.1);
  assert.ok(finished(win, 'console'));
  let loss = s;
  for (let i = 0; i < 3; i++)
    loss = step({ ...loss, y: 306 }, 'console', 50, 0.5);
  assert.equal(loss.lives, 0);
  assert.equal(step(loss, 'console', 150, 0), loss);
});
