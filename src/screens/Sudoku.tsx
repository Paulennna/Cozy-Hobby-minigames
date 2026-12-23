import { useWinStar } from '../games/useWinStar';
import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Screen } from '../components/Screen';
import { CozyButton } from '../components/CozyButton';
import { colors, common } from '../config/theme';
import { startSudoku, move, peers, incorrect, solved } from '../games/sudoku';
export function Sudoku({ onWin, onBack }: { onWin: () => void; onBack: () => void }) {
  const [round, setRound] = useState(() => startSudoku());
  const { board, initial, selected, history } = round;
  const won = solved(board);
  useWinStar(won, onWin);
  function enter(action: number | 'hint' | 'undo') {
    setRound(current => move(current, action));
  }
  return (
    <Screen>
      <Text style={common.title}>Sudoku</Text>
      <Text style={common.subtitle}>
        Use 1–9 once in every row, column and 3×3 box. Tap a square, then a
        number.
      </Text>
      <View style={{ borderWidth: 2, borderColor: colors.ink }}>
        {Array.from({ length: 9 }, (_, r) => (
          <View key={r} style={{ flexDirection: 'row' }}>
            {board.slice(r * 9, r * 9 + 9).map((v, c) => {
              const i = r * 9 + c;
              const bad = incorrect(round, i);
              return (
                <Pressable
                  key={i}
                  disabled={!!initial[i] || won}
                  onPress={() => setRound(current => ({ ...current, selected: i }))}
                  accessibilityRole="button"
                  accessibilityLabel={`Row ${r + 1}, column ${c + 1}, ${v || 'empty'} ${initial[i] ? 'given' : ''} ${bad ? 'incorrect' : v && !initial[i] ? 'correct' : ''}`}
                  accessibilityState={{ selected: i === selected }}
                  style={{
                    flex: 1,
                    aspectRatio: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderColor: colors.muted,
                    borderLeftWidth: c ? (c % 3 ? 0.5 : 2) : 0,
                    borderTopWidth: r ? (r % 3 ? 0.5 : 2) : 0,
                    backgroundColor:
                      selected === i
                        ? colors.highlight
                        : bad
                          ? colors.peach
                          : peers(i, selected)
                            ? '#ede6d7'
                            : colors.paper,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 19,
                      fontWeight: initial[i] ? '800' : '500',
                      color: bad
                        ? '#ae2434'
                        : initial[i]
                          ? colors.ink
                          : colors.sageDark,
                    }}
                  >
                    {v || ''}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
      <Text accessibilityLiveRegion="polite" style={common.subtitle}>
        {won
          ? 'Puzzle solved! +1 ⭐'
          : board.some((_, i) => incorrect(round, i))
            ? 'Try again in the red squares.'
            : board.filter((n) => !n).length + ' squares left'}
      </Text>
      <View style={{ gap: 6 }}>
        {[
          [1, 2, 3, 4, 5],
          [6, 7, 8, 9, 0],
        ].map((row) => (
          <View key={row[0]} style={{ flexDirection: 'row', gap: 6 }}>
            {row.map((n) => (
              <Pressable
                key={n}
                disabled={won}
                accessibilityRole="button"
                accessibilityLabel={n ? String(n) : 'Erase'}
                onPress={() => enter(n)}
                style={{
                  backgroundColor: colors.sage,
                  flex: 1,
                  borderRadius: 14,
                  paddingVertical: 11,
                }}
              >
                <Text style={common.message}>{n || '⌫'}</Text>
              </Pressable>
            ))}
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {(['undo', 'hint'] as const).map(action => {
          const disabled = won || (action === 'undo' && !history.length);
          return (
            <Pressable
              key={action}
              accessibilityRole="button"
              accessibilityState={{ disabled }}
              disabled={disabled}
              onPress={() => enter(action)}
              style={({ pressed }) => ({
                flex: 1, justifyContent: 'center', borderRadius: 14,
                backgroundColor: colors.peach, opacity: disabled ? 0.45 : pressed ? 0.7 : 1,
              })}
            >
              <Text style={common.message}>{action === 'hint' ? 'Hint' : 'Undo'}</Text>
            </Pressable>
          );
        })}
        <CozyButton label="New puzzle" onPress={() => setRound(startSudoku())} />
      </View>
      <CozyButton secondary label="Back to Room" onPress={onBack} />
    </Screen>
  );
}
