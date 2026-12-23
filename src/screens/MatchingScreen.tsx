import { useWinStar } from '../games/useWinStar';
import { useEffect, useReducer } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Screen } from '../components/Screen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CozyButton } from '../components/CozyButton';
import { Artwork } from '../components/Artwork';
import { artwork } from '../config/artwork';
import { gameSettings } from '../config/gameSettings';
import { colors, common } from '../config/theme';
import {
  createDeck,
  matchingReducer,
  newMatchingState,
} from '../games/matchingLogic';

type Props = { onWin: () => void; onBack: () => void };

export function MatchingScreen({ onWin, onBack }: Props) {
  // State holds the deck, temporarily revealed cards, permanent matches, and round ID.
  // The initializer shuffles once when this screen mounts, rather than on every render.
  const [state, dispatch] = useReducer(matchingReducer, undefined, () =>
    newMatchingState(),
  );
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  // Reserve space for controls. Small screens can scroll rather than shrinking targets further.
  const boardWidth = Math.max(
    230,
    (height - insets.top - insets.bottom - 230) * 0.63,
  );
  const isComplete = state.matchedIds.length === state.cards.length;
  useWinStar(isComplete, onWin);
  const isWaiting = state.revealedIds.length === 2;

  // Start a timer only for two unmatched cards; matched cards never enter this state.
  useEffect(() => {
    if (!isWaiting) return;
    const timer = setTimeout(() => {
      dispatch({ type: 'hide', round: state.round });
    }, gameSettings.unmatchedCardDelayMs);
    // React runs cleanup on replay, dependency changes, and leaving the screen.
    return () => clearTimeout(timer);
  }, [isWaiting, state.round]);

  // A fresh shuffle and incremented round also invalidate any old timer callback.
  function replay() {
    dispatch({ type: 'reset', cards: createDeck() });
  }

  return (
    <Screen>
      <Text style={common.title}>Matching cards</Text>
      <Text style={common.message} accessibilityLiveRegion="polite">
        {state.matchedIds.length / 2} / {state.cards.length / 2} pairs found
      </Text>
      <View style={[styles.board, { maxWidth: boardWidth }]}>
        {state.cards.map((card, index) => {
          const isMatched = state.matchedIds.includes(card.id);
          const isVisible = isMatched || state.revealedIds.includes(card.id);
          const isDisabled = isWaiting || isVisible;
          return (
            <Pressable
              key={card.id}
              onPress={() => dispatch({ type: 'reveal', id: card.id })}
              disabled={isDisabled}
              accessibilityRole="button"
              accessibilityState={{ disabled: isDisabled }}
              accessibilityLabel={`Card ${index + 1}, ${isVisible ? artwork.cards[card.pair].label : 'face down'}${isMatched ? ', matched' : ''}`}
              style={({ pressed }) => [
                styles.card,
                isVisible && styles.faceUp,
                isMatched && styles.matched,
                pressed && styles.pressed,
              ]}
            >
              <Artwork
                item={isVisible ? artwork.cards[card.pair] : artwork.back}
                compact
              />
              {isMatched && <Text style={styles.check}>✓</Text>}
            </Pressable>
          );
        })}
      </View>
      <Text style={common.message} accessibilityLiveRegion="polite">
        {isComplete
          ? 'Every pair found! +1 ⭐'
          : isWaiting
            ? 'Take a little peek…'
            : 'Choose two cards.'}
      </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8 }}>
        <CozyButton
          label={isComplete ? 'Play again' : 'Restart'}
          onPress={replay}
        />
        <CozyButton label="Back to Room" onPress={onBack} secondary />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  board: {
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 7,
  },
  card: {
    width: '23.5%',
    aspectRatio: 3 / 4,
    backgroundColor: colors.peach,
    borderRadius: 5,
  },
  faceUp: { backgroundColor: colors.paper },
  matched: { backgroundColor: colors.sage },
  check: {
    position: 'absolute',
    right: -2,
    top: -2,
    width: 20,
    lineHeight: 20,
    textAlign: 'center',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: colors.sageDark,
    color: 'white',
    fontWeight: '700',
  },
  pressed: { transform: [{ scale: 0.96 }] },
});
