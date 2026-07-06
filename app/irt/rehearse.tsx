// CLINICIAN-REVIEW: this file is the IRT rehearsal flow. Every screen and
// string here requires clinician sign-off before release. Paced, voluntary,
// stoppable; stopping early is recorded neutrally and framed as fine.

import { router, useLocalSearchParams } from 'expo-router';
import React, { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AudioPlayer } from '../../components/AudioPlayer';
import {
  Body,
  Caption,
  GentleCard,
  PrimaryButton,
  QuietButton,
  ScreenScaffold,
  StopControl,
  SupportNote,
} from '../../components/ui';
import { colors, spacing, type } from '../../lib/theme';
import { useAppStore } from '../../store';

type Step = 'settle' | 'picture' | 'intention' | 'done';
const STEPS: Step[] = ['settle', 'picture', 'intention', 'done'];

export default function Rehearse() {
  const { rewriteId, nightmareId } = useLocalSearchParams<{
    rewriteId?: string;
    nightmareId?: string;
  }>();
  const rewrites = useAppStore((s) => s.rewrites);
  const nightmares = useAppStore((s) => s.nightmares);
  const logRehearsal = useAppStore((s) => s.logRehearsal);

  const rewrite =
    rewrites.find((r) => r.id === rewriteId) ??
    rewrites.filter((r) => r.nightmareId === nightmareId).at(-1) ??
    null;
  const nightmare = nightmares.find((n) => n.id === rewrite?.nightmareId) ?? null;

  const [step, setStep] = useState<Step>('settle');
  const usedAudio = useRef(false);

  if (!rewrite || !nightmare) {
    return (
      <ScreenScaffold>
        <Body soft>There's no new ending to rehearse yet. Write one first — gently.</Body>
        <QuietButton label="Back" onPress={() => router.back()} />
      </ScreenScaffold>
    );
  }

  const finish = (stoppedEarly: boolean) => {
    // CLINICIAN-REVIEW: stopping early is recorded neutrally — pacing out is fine.
    logRehearsal(rewrite.id, {
      date: new Date().toISOString(),
      completed: !stoppedEarly,
      usedGuidedAudio: usedAudio.current,
      stoppedEarly,
    });
    router.replace('/');
  };

  const next = () => {
    const i = STEPS.indexOf(step);
    if (i < STEPS.length - 1) setStep(STEPS[i + 1]);
  };

  return (
    <ScreenScaffold>
      {/* CLINICIAN-REVIEW: all copy below */}
      {step === 'settle' && (
        <>
          <Text style={[type.display, styles.h]}>We'll take this slowly.</Text>
          <Body soft>
            Find a comfortable spot. A few easy breaths. We'll picture the new ending
            together, slowly. Pause whenever you need to.
          </Body>
          <AudioPlayer onStarted={() => { usedAudio.current = true; }} />
          <View style={styles.gap} />
          <PrimaryButton label="I'm ready" onPress={next} />
        </>
      )}

      {step === 'picture' && (
        <>
          <Text style={[type.display, styles.h]}>Picture the new ending.</Text>
          <Body soft>
            Read it a few times, unhurried. Let it unfold in your mind's eye, with
            you safe inside it.
          </Body>
          <GentleCard style={styles.card}>
            <Caption>Your new ending for "{nightmare.title}"</Caption>
            <View style={styles.gapSm} />
            <Body>{rewrite.newEnding}</Body>
          </GentleCard>
          <PrimaryButton label="Continue" onPress={next} />
        </>
      )}

      {step === 'intention' && (
        <>
          <Text style={[type.display, styles.h]}>Your one brave move.</Text>
          <Body soft>
            If the dream comes tonight, you carry one thing with you. Say it to
            yourself once more:
          </Body>
          <GentleCard style={styles.card}>
            <Text style={[type.title, styles.intention]}>"{rewrite.intention}"</Text>
          </GentleCard>
          <PrimaryButton label="I have it" onPress={next} />
        </>
      )}

      {step === 'done' && (
        <>
          <Text style={[type.display, styles.h]}>That's the whole practice.</Text>
          <Body soft>
            Rehearsing a few times over the coming days helps the new ending settle
            in. Tonight, there's nothing more to do — sleep when you're ready.
          </Body>
          <View style={styles.gap} />
          <PrimaryButton label="Done" onPress={() => finish(false)} />
        </>
      )}

      {step !== 'done' && <StopControl onStop={() => finish(true)} />}
      <SupportNote />
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  h: { color: colors.text, marginBottom: spacing.sm },
  card: { marginTop: spacing.md },
  gap: { height: spacing.md },
  gapSm: { height: spacing.xs },
  intention: { color: colors.dawn },
});
