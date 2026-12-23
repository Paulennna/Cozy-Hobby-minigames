import { useWinStar } from '../games/useWinStar';
import { useEffect, useRef, useState } from 'react';
import { View, Image, StyleSheet, Text, AppState, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CozyButton } from '../components/CozyButton';
import { common, colors } from '../config/theme';
import { Mode, fresh, step, finished, clamp } from '../games/arcade';
const art = {
  day: require('../../assets/art/brick/day.jpg'),
  night: require('../../assets/art/brick/night.jpg'),
  brick: require('../../assets/art/brick/brick.png'),
  ball: require('../../assets/art/brick/ball.png'),
  bar: require('../../assets/art/brick/bar.png'),
};

type Props = { mode: Mode; night: boolean; onWin: () => void; onBack: () => void };
export function Arcade({ mode, night, onWin, onBack }: Props) {
  const { width, height } = useWindowDimensions();
  const size = Math.min(width - 36, height * 0.49, 440);
  const scale = size / 300;
  const [state, setState] = useState(() => fresh(mode));
  const [playing, play] = useState(false);
  const [pad, move] = useState(150);
  const position = useRef(150);
  const brick = mode === 'brick';
  const over = finished(state, mode);
  useWinStar(over && state.lives > 0, onWin);
  function drag(x: number) {
    position.current = clamp(x / scale);
    move(position.current);
  }
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s !== 'active') play(false);
    });
    return () => sub.remove();
  }, []);
  useEffect(() => {
    if (!playing || over) return;
    let previous = performance.now(),
      pending = 0,
      id: number;
    function frame() {
      const now = performance.now();
      pending += Math.min(60, now - previous) * 0.12;
      previous = now;
      const ticks = Math.floor(pending);
      pending -= ticks;
      const center = position.current,
        spawn = Math.random();
      setState((old) => {
        let next = old;
        for (let i = 0; i < ticks; i++) next = step(next, mode, center, spawn);
        return next;
      });
      id = requestAnimationFrame(frame);
    }
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [playing, over, mode]);
  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.cream,
        gap: 10,
      }}
    >
      <Text style={common.title}>{brick ? 'Brick Break' : 'Star Catch'}</Text>
      <Text style={common.subtitle}>
        {over
          ? state.lives
            ? 'You did it! +1 ⭐'
            : 'Round over'
          : brick
            ? 'Drag to bounce the ball.'
            : 'Drag to catch ten falling stars.'}{' '}
        {state.score}/{brick ? 24 : 10} · ♥ {state.lives}
      </Text>
      <View
        style={{
          width: size,
          height: size,
          backgroundColor: '#312940',
          borderRadius: 14,
          overflow: 'hidden',
        }}
        onStartShouldSetResponder={() => true}
        onResponderGrant={(e) => drag(e.nativeEvent.locationX)}
        onResponderMove={(e) => drag(e.nativeEvent.locationX)}
      >
        <View pointerEvents="none" style={{ flex: 1 }}>
          {brick && (
            <Image
              source={night ? art.night : art.day}
              resizeMode="cover"
              style={[StyleSheet.absoluteFill, { width: size, height: size }]}
            />
          )}
          {state.left.map((b) => (
            <Image
              source={art.brick}
              resizeMode="stretch"
              key={b.id}
              style={{
                position: 'absolute',
                left: b.x * scale,
                top: b.y * scale,
                width: 43 * scale,
                height: 14 * scale,
              }}
            />
          ))}
          {brick ? (
            <Image
              source={art.ball}
              style={{
                position: 'absolute',
                left: (state.x - 6) * scale,
                top: (state.y - 6) * scale,
                width: 12 * scale,
                height: 12 * scale,
                borderRadius: 6 * scale,
                borderWidth: 1,
                borderColor: '#442047',
                backgroundColor: 'white',
              }}
            />
          ) : (
            <Text
              style={{
                position: 'absolute',
                left: (state.x - 11) * scale,
                top: (state.y - 13) * scale,
                color: colors.highlight,
                fontSize: 24 * scale,
              }}
            >
              ★
            </Text>
          )}
          <View
            style={{
              position: 'absolute',
              top: 266 * scale,
              left: (pad - 33) * scale,
              width: 66 * scale,
              height: 9 * scale,
              backgroundColor: brick ? undefined : colors.sage,
              borderRadius: 12,
            }}
          >
            {brick && (
              <Image
                source={art.bar}
                resizeMode="stretch"
                style={{ width: '100%', height: '100%' }}
              />
            )}
          </View>
        </View>
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <CozyButton
          label={over ? 'Replay' : playing ? 'Pause' : 'Play'}
          onPress={() => {
            if (over) {
              setState(fresh(mode));
              drag(size / 2);
            }
            play(over || !playing);
          }}
        />
        <CozyButton secondary label="Back to Room" onPress={onBack} />
      </View>
    </SafeAreaView>
  );
}
