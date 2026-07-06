import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Body,
  Caption,
  GentleCard,
  PrimaryButton,
  QuietButton,
  ScreenScaffold,
  SupportNote,
} from '../components/ui';
import { colors, spacing, type } from '../lib/theme';
import { useAppStore } from '../store';

export default function Home() {
  const hydrated = useAppStore((s) => s.hydrated);
  const nightmares = useAppStore((s) => s.nightmares);
  const rewrites = useAppStore((s) => s.rewrites);
  const remindersOptIn = useAppStore((s) => s.remindersOptIn);

  const hasCues = nightmares.some((n) => n.cues.length > 0);
  const isDaytime = new Date().getHours() >= 9 && new Date().getHours() < 20;

  if (!hydrated) return <ScreenScaffold>{null}</ScreenScaffold>;

  const hasNightmare = nightmares.length > 0;
  const hasRewrite = rewrites.length > 0;

  return (
    <ScreenScaffold>
      <Text style={[type.display, styles.heading]}>
        {hasNightmare ? 'Tonight, you have a plan.' : 'Recurring nightmares are workable.'}
      </Text>
      {!hasNightmare && (
        <>
          <Body soft>
            The same dream doesn't have to keep ending the same way. Here, you'll write
            a new ending while awake, rehearse it, and carry one brave move into the
            night. Many people see fewer, less intense nightmares over time.
          </Body>
          <View style={styles.gap} />
          <PrimaryButton label="Log a nightmare" onPress={() => router.push('/capture')} />
        </>
      )}

      {remindersOptIn && hasCues && isDaytime && (
        <GentleCard>
          <Caption>You asked for a daytime nudge — skip it freely.</Caption>
          <Body soft>One quick signal check, whenever suits you.</Body>
          <View style={styles.gapSm} />
          <QuietButton label="Practice a signal" onPress={() => router.push('/lucidity')} />
        </GentleCard>
      )}

      {hasNightmare && (
        <>
          {nightmares.map((n) => {
            const rewrite = rewrites.filter((r) => r.nightmareId === n.id).at(-1) ?? null;
            return (
              <GentleCard key={n.id}>
                <Text style={[type.title, styles.title]}>{n.title}</Text>
                <Caption>
                  {n.occurrences.length === 0
                    ? 'Logged once.'
                    : `Came back ${n.occurrences.length} ${n.occurrences.length === 1 ? 'time' : 'times'}.`}
                  {n.themes.length > 0 ? ` Themes: ${n.themes.join(', ')}.` : ''}
                </Caption>
                {rewrite ? (
                  <>
                    <Body soft>Your one brave move: "{rewrite.intention}"</Body>
                    <View style={styles.gapSm} />
                    <PrimaryButton
                      label="Rehearse the new ending"
                      onPress={() => router.push(`/irt/rehearse?nightmareId=${n.id}`)}
                    />
                  </>
                ) : (
                  <>
                    <View style={styles.gapSm} />
                    <PrimaryButton
                      label="Write a new ending"
                      onPress={() => router.push(`/irt/rewrite?nightmareId=${n.id}`)}
                    />
                  </>
                )}
              </GentleCard>
            );
          })}
          <QuietButton label="Morning check-in" onPress={() => router.push('/debrief')} />
          {hasRewrite && (
            <QuietButton label="Daytime training" onPress={() => router.push('/lucidity')} />
          )}
          <QuietButton label="Log a nightmare" onPress={() => router.push('/capture')} />
          <QuietButton label="Your nights" onPress={() => router.push('/progress')} />
        </>
      )}
      <SupportNote />
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  heading: { color: colors.text, marginBottom: spacing.md },
  title: { color: colors.text, marginBottom: spacing.xs },
  gap: { height: spacing.lg },
  gapSm: { height: spacing.sm },
});
