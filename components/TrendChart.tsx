import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, type } from '../lib/theme';

// Honest, understated bar trend. No triumphant styling, no projections —
// just the weeks as they were.

export interface TrendPoint {
  label: string; // short week label
  value: number;
}

export function TrendChart({
  title,
  points,
  maxValue,
  format,
}: {
  title: string;
  points: TrendPoint[];
  maxValue?: number;
  format?: (v: number) => string;
}) {
  const max = maxValue ?? Math.max(1, ...points.map((p) => p.value));
  const fmt = format ?? ((v: number) => `${Math.round(v * 10) / 10}`);
  return (
    <View style={styles.wrap}>
      <Text style={[type.title, styles.title]}>{title}</Text>
      <View style={styles.bars}>
        {points.map((p, i) => (
          <View key={`${p.label}-${i}`} style={styles.barCol}>
            <Text style={styles.value}>{fmt(p.value)}</Text>
            <View style={styles.track}>
              <View
                style={[
                  styles.fill,
                  { height: `${Math.max(4, Math.round((p.value / max) * 100))}%` },
                ]}
              />
            </View>
            <Text style={styles.label}>{p.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  title: { color: colors.text, marginBottom: spacing.md },
  bars: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm, height: 130 },
  barCol: { flex: 1, alignItems: 'center', height: '100%', justifyContent: 'flex-end' },
  value: { ...type.caption, color: colors.soft, marginBottom: 2 },
  track: {
    flex: 1,
    width: '100%',
    maxWidth: 34,
    borderRadius: radius.md,
    backgroundColor: colors.bg,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  fill: { width: '100%', backgroundColor: colors.dawnDim, borderRadius: radius.md },
  label: { ...type.caption, color: colors.soft, marginTop: spacing.xs },
});
