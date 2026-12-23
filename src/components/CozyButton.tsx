import { Image, ImageSourcePropType, Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../config/theme';

type Props = { label: string; onPress: () => void; secondary?: boolean; image?: ImageSourcePropType | null; icon?: boolean };

// Pressable exposes pressed so we can give feedback without an animation library.
export function CozyButton({ label, onPress, secondary = false, image, icon }: Props) {
  if (image) {
    const { width, height } = Image.resolveAssetSource(image);
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={onPress}
        style={({ pressed }) => [
          icon ? styles.icon : { width: '100%', aspectRatio: width / height, minHeight: 48 },
          pressed && styles.pressed,
        ]}
      >
        <Image source={image} resizeMode="contain" style={icon ? styles.gear : { width: '100%', height: '100%' }} />
      </Pressable>
    );
  }
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({ pressed }) => [styles.button, secondary && styles.secondary,
        pressed && styles.pressed]}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  icon: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.ink, alignItems: "center", justifyContent: "center" },
  gear: { width: 28, height: 28 },
  button: { backgroundColor: colors.sage, padding: 16, minHeight: 48,
    borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  secondary: { backgroundColor: colors.peach },
  pressed: { opacity: 0.7, transform: [{ scale: 0.97 }] },
  label: { fontSize: 17, fontWeight: '600', color: colors.ink },
});
