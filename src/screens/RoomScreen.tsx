import { useState } from 'react';
import {
  View,
  ScrollView,
  Platform,
  Image,
  Text,
  Pressable,
  Modal,
  Switch,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, common } from '../config/theme';
import { menuArt, room } from '../config/artwork';
import { Item, spots, roomAspect } from '../config/roomLayout';
import { CozyButton } from '../components/CozyButton';
type Props = {
  stars: number;
  night: boolean;
  hidden: boolean;
  open: (item: Item) => void;
  loaded: boolean;
  music: boolean;
  toggle: (v: boolean) => void;
  volume: number;
  setVolume: (n: number) => void;
};
const percent = (value: number): `${number}%` => `${value}%`;
export function RoomScreen({
  night,
  stars,
  hidden,
  open,
  loaded,
  music,
  toggle,
  volume,
  setVolume,
}: Props) {
  const [selected, select] = useState<Item | null>(null);
  const [menu, home] = useState(true);
  const [settings, show] = useState(false);
  const [lit, light] = useState(false);
  const [resetKey, resetZoom] = useState(0);
  const [bounds, measure] = useState({ width: 0, height: 0 });
  if (hidden) return null;
  const width = Math.min(bounds.width, bounds.height * roomAspect);
  const fontFamily = loaded ? 'IrishGrover_400Regular' : undefined;
  const scene = (menu && room.preview) || (night && room.night) || room.day;
  return (
    <View
      style={{ flex: 1, backgroundColor: '#fff' }}
      onLayout={(e) => measure(e.nativeEvent.layout)}
    >
      {/* Keep the drawing, glow and touch targets in one native zoom surface. */}
      <ScrollView
        key={`${menu}-${bounds.width}-${bounds.height}-${resetKey}`}
        style={StyleSheet.absoluteFill}
        centerContent
        contentContainerStyle={Platform.OS === 'ios' ? undefined : styles.centered}
        contentInsetAdjustmentBehavior="never"
        scrollEnabled={!menu}
        minimumZoomScale={1}
        maximumZoomScale={menu ? 1 : 3}
        bouncesZoom={false}
        bounces={false}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
      >
        <View style={{ width, height: width / roomAspect }}>
          <Image source={scene} resizeMode="contain" style={{ width: '100%', height: '100%' }} />
          {lit &&
            !menu &&
            [124, 86].map((size) => (
              <View
                pointerEvents="none"
                key={size}
                style={{
                  position: 'absolute',
                  left: percent(spots.lamp[0]),
                  top: percent(spots.lamp[1]),
                  margin: -size / 2,
                  width: size,
                  height: size,
                  borderRadius: size,
                  backgroundColor: '#ffe58855',
                }}
              />
            ))}
          {!menu &&
            (Object.keys(spots) as Item[]).map((id) => {
              const [x, y, emoji, label] = spots[id];
              const src =
                (id === 'lamp' && lit && room.lampOn) || room.objects[id];
              const active = id === selected;
              return (
                <Pressable
                  key={id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  accessibilityLabel={
                    id === 'lamp' ? label + (lit ? ' on' : ' off') : label
                  }
                  onPress={() => {
                    select(id);
                    if (id === 'lamp') light(!lit);
                  }}
                  style={({ pressed }) => ({
                    position: 'absolute',
                    left: `${x}%`,
                    top: `${y}%`,
                    width: 52,
                    height: 52,
                    margin: -26,
                    borderRadius: 18,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: active ? 3 : 1,
                    borderColor: active ? '#fff4b0' : '#fffcdf99',
                    backgroundColor:
                      active || pressed
                        ? '#ffcf72cc'
                        : src || id === 'lamp'
                          ? 'transparent'
                          : '#fff6dfdf',
                  })}
                >
                  {src ? (
                    <Image
                      source={src}
                      resizeMode="contain"
                      style={{ width: '100%', height: '100%' }}
                    />
                  ) : id !== 'lamp' ? (
                    <Text style={{ fontSize: 29 }}>{emoji}</Text>
                  ) : (
                    <Text
                      style={{
                        position: 'absolute',
                        right: -3,
                        top: -5,
                        color: '#784a29',
                        backgroundColor: colors.highlight,
                        borderRadius: 9,
                      }}
                    >
                      {' '}
                      ✦{' '}
                    </Text>
                  )}
                </Pressable>
              );
            })}
        </View>
      </ScrollView>
      <SafeAreaView
        pointerEvents="box-none"
        style={{
          flex: 1,
          justifyContent: 'space-between',
          paddingHorizontal: 18,
          paddingVertical: 10,
        }}
      >
        <View pointerEvents="box-none" style={styles.row}>
          {menu ? (
            <View />
          ) : (
            <CozyButton
              label="‹ Home"
              onPress={() => {
                home(true);
                select(null);
              }}
            />
          )}
          <Text style={[common.message, { color: colors.ink }]}>⭐ {stars}</Text>
          {!menu && Platform.OS === 'ios' && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Reset room zoom"
              onPress={() => resetZoom(key => key + 1)}
              style={({ pressed }) => ({
                paddingHorizontal: 12, minHeight: 44, justifyContent: 'center',
                backgroundColor: pressed ? colors.sage : colors.cream, borderRadius: 18,
              })}
            >
              <Text style={common.message}>Fit</Text>
            </Pressable>
          )}
          <CozyButton icon image={menuArt.settings} label="Settings" onPress={() => show(true)} />
        </View>
        {menu && (
          <View style={[styles.paper, { alignSelf: 'center', position: 'absolute', top: '11%', padding: 8 }]}>
            <Text
              style={[
                common.title,
                { fontFamily, fontWeight: 'normal', fontSize: 36 },
              ]}
            >
              Cozy Games
            </Text>
            <Text style={[common.subtitle, { fontFamily }]}>
              by twilightdreams games
            </Text>
          </View>
        )}
        {menu ? (
          <View style={{ width: 194, alignSelf: 'center', marginBottom: 0 }}>
            <CozyButton image={menuArt.start} label="Start" onPress={() => home(false)} />
          </View>
        ) : (
          <View style={[styles.paper, styles.row]}>
            <View style={{ flex: 1 }}>
              <Text
                accessibilityLiveRegion="polite"
                style={{ fontSize: 18, color: colors.ink, fontWeight: '700' }}
              >
                {selected ? spots[selected][3] : Platform.OS === 'ios' ? 'Tap an object or pinch to zoom' : 'Tap an object to explore'}
              </Text>
              <Text style={{ color: colors.muted }}>
                {selected === 'lamp'
                  ? lit
                    ? 'On · Tap lamp to switch off'
                    : 'Off · Tap lamp to switch on'
                  : selected === 'coloring'
                    ? 'Coloring pages coming soon'
                    : night
                      ? 'Nighttime'
                      : 'Daytime'}
              </Text>
            </View>
            {selected && selected !== 'lamp' && selected !== 'coloring' && (
              <View style={{ width: '52%', maxWidth: 220 }}>
                <CozyButton image={menuArt.choose} label="Choose a game" onPress={() => open(selected)} />
              </View>
            )}
          </View>
        )}
      </SafeAreaView>
      <Modal
        visible={settings}
        transparent
        animationType="fade"
        onRequestClose={() => show(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: '#30213588',
            padding: 28,
            justifyContent: 'center',
          }}
        >
          <View style={[styles.paper, { gap: 22, padding: 24 }]}>
            <Text style={common.title}>Settings</Text>
            <View style={styles.row}>
              <Text style={common.message}>Music</Text>
              <Switch
                accessibilityLabel="Music"
                value={music}
                onValueChange={toggle}
              />
            </View>
            <View style={styles.row}>
              <CozyButton
                label="−"
                onPress={() => setVolume(Math.max(0, volume - 1))}
              />
              <Text style={common.message}>Volume {volume * 10}%</Text>
              <CozyButton
                label="+"
                onPress={() => setVolume(Math.min(10, volume + 1))}
              />
            </View>
            <CozyButton image={menuArt.back} label="Back to game" onPress={() => show(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  centered: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paper: {
    backgroundColor: '#fff8e9f7',
    borderRadius: 24,
    padding: 14,
    borderWidth: 2,
    borderColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
});
