import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import {
  Body,
  Caption,
  GentleCard,
  PrimaryButton,
  QuietButton,
  ScreenScaffold,
  SupportNote,
} from '../../components/ui';
import { colors, spacing, type } from '../../lib/theme';
import { useAppStore } from '../../store';

// Spec 03 — daytime training tied to THIS nightmare's cues, not generic
// reality checks. Notice the cue → take your brave move.

export default function Lucidity() {
  const nightmares = useAppStore((s) => s.nightmares);
  const rewrites = useAppStore((s) => s.rewrites);

  const cues = nightmares.flatMap((n) => n.cues.map((c) => ({ cue: c, nightmare: n })));
  const latestRewrite = rewrites.at(-1) ?? null;

  const remindersOn = useAppStore((s) => s.remindersOptIn);
  const setRemindersOn = useAppStore((s) => s.setRemindersOptIn);
  const [practiceIndex, setPracticeIndex] = useState<number | null>(null);

  if (cues.length === 0) {
    return (
      <ScreenScaffold>
        <Text style={[type.display, styles.h]}>Daytime training</Text>
        <Body soft>
          This works from the signals that repeat in your dream — a place, an object,
          a sound. Add one or two when you log the dream, and they'll show up here as
          daytime practice.
        </Body>
        <QuietButton label="Back" onPress={() => router.back()} />
      </ScreenScaffold>
    );
  }

  if (practiceIndex !== null) {
    const { cue, nightmare } = cues[practiceIndex % cues.length];
    const rewrite = rewrites.filter((r) => r.nightmareId === nightmare.id).at(-1) ?? latestRewrite;
    const isLast = practiceIndex >= cues.length - 1;
    return (
      <ScreenScaffold>
        <Caption>
          Practice {Math.min(practiceIndex + 1, cues.length)} of {cues.length}
        </Caption>
        <Text style={[type.display, styles.h]}>{cue.label}</Text>
        <GentleCard>
          <Body>{cue.realityCheck}</Body>
        </GentleCard>
        <Body soft>
          Run the check for real, right now — look around, ask the question, notice
          the answer. Doing it awake is what makes it available in the dream.
        </Body>
        {rewrite && (
          <GentleCard style={styles.intentionCard}>
            <Caption>And if the answer is ever yes:</Caption>
            <Text style={[type.title, styles.intention]}>"{rewrite.intention}"</Text>
          </GentleCard>
        )}
        <PrimaryButton
          label={isLast ? 'Done for now' : 'Next signal'}
          onPress={() => (isLast ? setPracticeIndex(null) : setPracticeIndex(practiceIndex + 1))}
        />
        <QuietButton label="Stop here — that's fine" onPress={() => setPracticeIndex(null)} />
      </ScreenScaffold>
    );
  }

  return (
    <ScreenScaffold>
      <Text style={[type.display, styles.h]}>Notice the signal. Take your move.</Text>
      <Body soft>
        Your dream repeats certain signals. Practicing a quick check when you meet
        them in daylight builds the habit that carries into sleep.
      </Body>
      <View style={styles.gap} />
      {cues.map(({ cue, nightmare }) => (
        <GentleCard key={cue.id}>
          <Caption>{nightmare.title}</Caption>
          <Text style={[type.title, styles.cueLabel]}>{cue.label}</Text>
          <Body soft>{cue.realityCheck}</Body>
        </GentleCard>
      ))}
      <PrimaryButton label="Practice now" onPress={() => setPracticeIndex(0)} />
      <GentleCard style={styles.reminderCard}>
        <View style={styles.reminderRow}>
          <View style={styles.reminderText}>
            <Text style={[type.title, styles.cueLabel]}>Gentle daytime nudges</Text>
            <Caption>
              Optional. When this is on, the app offers one signal check when you open
              it during the day. Off is a fine choice too.
            </Caption>
          </View>
          <Switch
            value={remindersOn}
            onValueChange={setRemindersOn}
            trackColor={{ true: colors.dawnDim, false: colors.border }}
            thumbColor={remindersOn ? colors.dawn : colors.soft}
          />
        </View>
      </GentleCard>
      <SupportNote />
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  h: { color: colors.text, marginBottom: spacing.sm },
  gap: { height: spacing.sm },
  cueLabel: { color: colors.text, marginBottom: spacing.xs },
  intention: { color: colors.dawn, marginTop: spacing.xs },
  intentionCard: { marginTop: spacing.md },
  reminderCard: { marginTop: spacing.sm },
  reminderRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  reminderText: { flex: 1 },
});
