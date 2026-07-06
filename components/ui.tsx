import { router } from 'expo-router';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, type } from '../lib/theme';
import { ADJUNCT_NOTE } from '../lib/crisis';
import { IntensityRating } from '../types';

// Shared design-system primitives per docs/DESIGN.md. One primary action per
// screen; quiet secondaries; slow, soft, optional motion (we use none).

/** Persistent "Get help now" affordance. Never state-gated, never paywalled. */
export function CrisisHelpButton() {
  return (
    <Pressable
      onPress={() => router.push('/crisis')}
      style={({ pressed }) => [styles.crisis, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel="Get help now"
    >
      <Text style={styles.crisisText}>Get help now</Text>
    </Pressable>
  );
}

/** Standard safe-area layout with the crisis affordance always present. */
export function ScreenScaffold({
  children,
  hideCrisis,
}: {
  children: React.ReactNode;
  hideCrisis?: boolean; // only the /crisis screen itself hides the duplicate
}) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {!hideCrisis && (
        <View style={styles.crisisRow}>
          <CrisisHelpButton />
        </View>
      )}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Heading({ children }: { children: React.ReactNode }) {
  return <Text style={[type.display, styles.heading]}>{children}</Text>;
}

export function Body({ children, soft }: { children: React.ReactNode; soft?: boolean }) {
  return (
    <Text style={[type.body, { color: soft ? colors.soft : colors.text }]}>{children}</Text>
  );
}

export function Caption({ children }: { children: React.ReactNode }) {
  return <Text style={[type.caption, { color: colors.soft }]}>{children}</Text>;
}

export function GentleCard({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.primary,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text style={styles.primaryText}>{label}</Text>
    </Pressable>
  );
}

export function QuietButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.quiet,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text style={styles.quietText}>{label}</Text>
    </Pressable>
  );
}

/** Always-available pause/stop. Stopping is fine — the copy says so. */
export function StopControl({ onStop }: { onStop: () => void }) {
  return (
    <Pressable
      onPress={onStop}
      style={({ pressed }) => [styles.stop, pressed && styles.pressed]}
      accessibilityRole="button"
    >
      <Text style={styles.stopText}>I need to stop — that's okay</Text>
    </Pressable>
  );
}

/** Gentle 1–5 intensity rating. Plain circles, no frightening iconography. */
export function IntensityScale({
  value,
  onChange,
  label = 'How distressing was it?',
}: {
  value: IntensityRating | null;
  onChange: (v: IntensityRating) => void;
  label?: string;
}) {
  const ratings: IntensityRating[] = [1, 2, 3, 4, 5];
  return (
    <View style={styles.scaleWrap}>
      <Caption>{label}</Caption>
      <View style={styles.scaleRow}>
        {ratings.map((r) => (
          <Pressable
            key={r}
            onPress={() => onChange(r)}
            style={[styles.scaleDot, value === r && styles.scaleDotActive]}
          >
            <Text style={[styles.scaleText, value === r && styles.scaleTextActive]}>{r}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.scaleLabels}>
        <Caption>mild</Caption>
        <Caption>severe</Caption>
      </View>
    </View>
  );
}

/** Soft chip for themes and cues. */
export function Tag({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={[styles.tag, selected && styles.tagSelected]}
    >
      <Text style={[styles.tagText, selected && styles.tagTextSelected]}>{label}</Text>
    </Pressable>
  );
}

export function TagRow({ children }: { children: React.ReactNode }) {
  return <View style={styles.tagRow}>{children}</View>;
}

/** Recurring reminder: this complements, not replaces, professional care. */
export function SupportNote() {
  return (
    <View style={styles.support}>
      <Text style={[type.caption, styles.supportText]}>{ADJUNCT_NOTE}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  crisisRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  scroll: { flex: 1 },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
    maxWidth: 560,
    width: '100%',
    alignSelf: 'center',
  },
  heading: { color: colors.text, marginBottom: spacing.md },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  crisis: {
    borderWidth: 1,
    borderColor: colors.crisis,
    borderRadius: radius.pill,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  crisisText: { color: colors.crisis, fontSize: 14, fontWeight: '600' },
  primary: {
    backgroundColor: colors.dawn,
    borderRadius: radius.md,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  primaryText: { color: '#161410', fontSize: 17, fontWeight: '600' },
  quiet: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  quietText: { color: colors.text, fontSize: 16 },
  stop: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  stopText: { color: colors.stop, fontSize: 15 },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.8 },
  scaleWrap: { marginBottom: spacing.md },
  scaleRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  scaleDot: {
    flex: 1,
    aspectRatio: 1.4,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scaleDotActive: { borderColor: colors.dawn, backgroundColor: '#2A2418' },
  scaleText: { color: colors.soft, fontSize: 16 },
  scaleTextActive: { color: colors.dawn, fontWeight: '600' },
  scaleLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  tag: {
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  tagSelected: { borderColor: colors.dawn, backgroundColor: '#2A2418' },
  tagText: { color: colors.text, fontSize: 14 },
  tagTextSelected: { color: colors.dawn, fontWeight: '600' },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  support: {
    borderLeftWidth: 2,
    borderLeftColor: colors.border,
    paddingLeft: spacing.md,
    marginVertical: spacing.md,
  },
  supportText: { color: colors.soft },
});
