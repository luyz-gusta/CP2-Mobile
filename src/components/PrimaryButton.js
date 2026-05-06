import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { colors, radius, spacing } from '../theme';

const VARIANTS = {
  primary: {
    background: colors.primary,
    text: colors.primaryText,
    border: 'transparent',
  },
  danger: {
    background: colors.danger,
    text: colors.dangerText,
    border: 'transparent',
  },
  ghost: {
    background: 'transparent',
    text: colors.text,
    border: colors.border,
  },
};

export function PrimaryButton({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  style,
}) {
  const palette = VARIANTS[variant] ?? VARIANTS.primary;
  const blocked = disabled || loading;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={blocked}
      activeOpacity={0.8}
      style={[
        styles.base,
        {
          backgroundColor: palette.background,
          borderColor: palette.border,
          opacity: blocked ? 0.6 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.text} />
      ) : (
        <Text style={[styles.label, { color: palette.text }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
  },
});
