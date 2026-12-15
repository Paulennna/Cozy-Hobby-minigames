// Square board, 300 logical units. A fixed simulation step keeps hits independent of refresh rate.
export type Mode = 'brick' | 'console';
export const bricks = Array.from({ length: 24 }, (_, i) => ({
  x: 6 + (i % 6) * 48,
  y: 22 + Math.floor(i / 6) * 19,
  id: i,
}));
export const clamp = (x: number) => Math.max(33, Math.min(267, x));
export function fresh(mode: Mode) {
  return {
    x: 150,
    y: mode === 'brick' ? 252 : 8,
    vx: mode === 'brick' ? 93 : 0,
    vy: mode === 'brick' ? -159 : 109,
    left: mode === 'brick' ? bricks : [],
    score: 0,
    lives: 3,
  };
}
export type Round = ReturnType<typeof fresh>;
export function finished(s: Round, mode: Mode) {
  return s.lives === 0 || s.score === (mode === 'brick' ? 24 : 10);
}
export function step(s: Round, mode: Mode, pad: number, spawn: number) {
  if (finished(s, mode)) return s;
  const n = { ...s, x: s.x + s.vx / 120, y: s.y + s.vy / 120 };
  if (n.x < 6 || n.x > 294) {
    n.vx *= -1;
    n.x = Math.max(6, Math.min(n.x, 294));
  }
  if (n.y < 6) {
    n.vy = Math.abs(n.vy);
    n.y = 6;
  }
  if (mode === 'brick') {
    const hit = s.left.find(
      (b) => n.x > b.x - 6 && n.x < b.x + 49 && n.y > b.y - 6 && n.y < b.y + 20,
    );
    if (hit) {
      n.left = s.left.filter((b) => b !== hit);
      n.score++;
      if (s.x <= hit.x - 6 || s.x >= hit.x + 49) {
        n.vx *= -1;
        n.x = s.x;
      } else {
        n.vy *= -1;
        n.y = s.y;
      }
    }
  }
  const caught = s.y < 260 && n.y >= 260 && Math.abs(n.x - pad) <= 38;
  if (caught && mode === 'brick') {
    n.vy = -166;
    n.vx = Math.abs(n.x - pad) < 8 ? (n.vx < 0 ? -38 : 38) : (n.x - pad) * 4;
    n.y = 259;
  } else if (caught || n.y > 306) {
    if (caught) n.score++;
    else n.lives--;
    if (mode === 'console') {
      n.x = 20 + 260 * spawn;
      n.y = 8;
      n.vy = 109 + 10 * n.score;
    } else {
      n.x = pad;
      n.y = 240;
      n.vy = -159;
      n.vx = pad > 150 ? -93 : 93;
    }
  }
  return n;
}
