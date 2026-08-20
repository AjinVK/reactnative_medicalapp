import { SymbolView, SymbolViewProps, SymbolWeight } from 'expo-symbols';
import { StyleProp, ViewStyle } from 'react-native';

/**
 * Maps our custom app icon names (used across all platforms) to valid
 * Apple SF Symbol names required by expo-symbols on iOS.
 * SF Symbols use dot-separated naming (e.g. "arrow.left"), NOT hyphens.
 */
const SF_SYMBOL_MAP: Record<string, SymbolViewProps['name']> = {
  // Navigation
  'arrow-left.fill': 'arrow.left',
  'arrow-right.fill': 'arrow.right',
  'arrow-forward.outline': 'arrow.forward.circle',
  // Clock / History
  'clock': 'clock',
  'clock.arrow.circlepath': 'clock.arrow.circlepath',
  // Notifications
  'bell.fill': 'bell.fill',
  // UI / Actions
  'dots.fill': 'ellipsis',
  'checkmark': 'checkmark',
  'plus-circle.outline': 'plus.circle',
  'message.outline': 'message',
  // Person / User
  'person.fill': 'person.fill',
  'user-doctor.fill': 'stethoscope',
  // Home
  'home.fill': 'house.fill',
  'house.fill': 'house.fill',
  // Communication
  'phone': 'phone',
  'phone.fill': 'phone.fill',
  'phone-call.outline': 'phone.and.waveform',
  // Health
  'blood-drop.fill': 'drop.fill',
  'human-height.fill': 'figure.stand',
  'weight-scale.fill': 'scalemass',
  // Misc
  'eye.outline': 'eye',
  'search.outline': 'magnifyingglass',
  'location.fill': 'location.fill',
  'partly-sunny.outline': 'cloud.sun',
  'paperplane.fill': 'paperplane.fill',
};

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
  weight = 'regular',
}: {
  name: string;
  size?: number;
  color: string;
  style?: StyleProp<ViewStyle>;
  weight?: SymbolWeight;
}) {
  // Translate custom name → valid SF Symbol name, fallback to original
  const sfName: SymbolViewProps['name'] =
    SF_SYMBOL_MAP[name] ?? (name as SymbolViewProps['name']);

  return (
    <SymbolView
      weight={weight}
      tintColor={color}
      resizeMode="scaleAspectFit"
      name={sfName}
      style={[
        {
          width: size,
          height: size,
        },
        style,
      ]}
    />
  );
}
