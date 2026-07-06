import React, { useMemo } from 'react';
import { StyleSheet, Text } from 'react-native';
import { TrendChart } from '../../components/TrendChart';
import { Body, ScreenScaffold, SupportNote } from '../../components/ui';
import { colors, spacing, type } from '../../lib/theme';
import { useAppStore } from '../../store';
import { outcomeSnapshots } from '../../store/selectors';

// Spec 05 — honest trends only. No promises, no guaranteed-results language,
// no celebration styling on trauma content.

function weekLabel(iso: string): string {
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export default function Progress() {
  const nightmares = useAppStore((s) => s.nightmares);
  const debriefs = useAppStore((s) => s.debriefs);
  const snapshots = useMemo(
    () => outcomeSnapshots({ nightmares, debriefs }),
    [nightmares, debriefs]
  );

  if (snapshots.length === 0) {
    return (
      <ScreenScaffold>
        <Text style={[type.display, styles.h]}>Your nights</Text>
        <Body soft>
          Once you've logged a dream or a morning check-in, the weekly picture builds
          here: how often the dream comes, how heavy it is, and how often you take
          your move. Small changes count.
        </Body>
        <SupportNote />
      </ScreenScaffold>
    );
  }

  const recent = snapshots.slice(-8);

  return (
    <ScreenScaffold>
      <Text style={[type.display, styles.h]}>
        Here's how your nights have been trending.
      </Text>
      <Body soft>
        Week by week, as it was. Ups and downs are normal — a hard week doesn't undo
        the work. Small changes count.
      </Body>
      <Text style={styles.spacer} />
      <TrendChart
        title="How often (nightmares per week)"
        points={recent.map((s) => ({ label: weekLabel(s.weekStart), value: s.nightmareCount }))}
        format={(v) => `${Math.round(v)}`}
      />
      <TrendChart
        title="How heavy (average intensity, 1–5)"
        points={recent.map((s) => ({ label: weekLabel(s.weekStart), value: s.averageIntensity }))}
        maxValue={5}
      />
      <TrendChart
        title="Taking your move (share of nights)"
        points={recent.map((s) => ({ label: weekLabel(s.weekStart), value: s.faceRate }))}
        maxValue={1}
        format={(v) => `${Math.round(v * 100)}%`}
      />
      <SupportNote />
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  h: { color: colors.text, marginBottom: spacing.sm },
  spacer: { height: spacing.sm },
});
