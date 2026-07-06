// CLINICIAN-REVIEW: this file is part of the IRT rewrite flow. Every screen
// and string here requires clinician sign-off before release. The method
// follows docs/specs/02-irt-rewrite-rehearsal.md — do not extend it here.

import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import {
  Body,
  Caption,
  GentleCard,
  PrimaryButton,
  QuietButton,
  ScreenScaffold,
  StopControl,
  SupportNote,
  Tag,
  TagRow,
} from '../../components/ui';
import { colors, radius, spacing, type } from '../../lib/theme';
import { useAppStore } from '../../store';

export default function Rewrite() {
  const { nightmareId } = useLocalSearchParams<{ nightmareId?: string }>();
  const nightmares = useAppStore((s) => s.nightmares);
  const addRewrite = useAppStore((s) => s.addRewrite);

  const [chosenId, setChosenId] = useState<string | null>(nightmareId ?? null);
  const [newEnding, setNewEnding] = useState('');
  const [intention, setIntention] = useState('');

  const nightmare = nightmares.find((n) => n.id === chosenId) ?? null;

  const stop = () => router.back(); // stopping is always available, never penalized

  if (!nightmare) {
    return (
      <ScreenScaffold>
        <Text style={[type.title, styles.q]}>Which dream is this for?</Text>
        <TagRow>
          {nightmares.map((n) => (
            <Tag key={n.id} label={n.title} onPress={() => setChosenId(n.id)} />
          ))}
        </TagRow>
        {nightmares.length === 0 && (
          <Body soft>Nothing logged yet. Capture the dream first, gently.</Body>
        )}
        <StopControl onStop={stop} />
      </ScreenScaffold>
    );
  }

  const save = () => {
    // CLINICIAN-REVIEW: rewrite + single pre-loaded intention per the spec.
    const rewrite = addRewrite({
      nightmareId: nightmare.id,
      newEnding: newEnding.trim(),
      intention: intention.trim(),
    });
    router.replace(`/irt/rehearse?rewriteId=${rewrite.id}`);
  };

  return (
    <ScreenScaffold>
      {/* CLINICIAN-REVIEW: all copy below */}
      <Body soft>
        Let's write a new ending — one where you're safe. This is yours to shape. The
        dream doesn't have to end the way it always does. You can stop any time.
      </Body>

      <GentleCard style={styles.card}>
        <Caption>Working on</Caption>
        <Text style={[type.title, styles.name]}>{nightmare.title}</Text>
      </GentleCard>

      <Text style={[type.title, styles.q]}>The new ending</Text>
      <Caption>
        Change it however you want — safer, calmer, stronger. You don't need to
        retell the old version at all.
      </Caption>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="This time, the hallway has a door, and it opens for me…"
        placeholderTextColor={colors.soft}
        value={newEnding}
        onChangeText={setNewEnding}
        multiline
      />

      <Text style={[type.title, styles.q]}>Your one brave move</Text>
      <Caption>
        One simple thing to carry into the dream. Just one, easy to remember.
      </Caption>
      <TextInput
        style={styles.input}
        placeholder="Turn and ask it what it wants."
        placeholderTextColor={colors.soft}
        value={intention}
        onChangeText={setIntention}
      />

      <View style={styles.gap} />
      <PrimaryButton
        label="Save and rehearse"
        disabled={newEnding.trim().length === 0 || intention.trim().length === 0}
        onPress={save}
      />
      <QuietButton label="Save for later" disabled={newEnding.trim().length === 0 || intention.trim().length === 0} onPress={() => {
        addRewrite({
          nightmareId: nightmare.id,
          newEnding: newEnding.trim(),
          intention: intention.trim(),
        });
        router.replace('/');
      }} />
      <StopControl onStop={stop} />
      <SupportNote />
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  q: { color: colors.text, marginTop: spacing.md, marginBottom: spacing.xs },
  name: { color: colors.text },
  card: { marginTop: spacing.md },
  gap: { height: spacing.md },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    color: colors.text,
    padding: spacing.md,
    fontSize: 16,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  multiline: { minHeight: 120, textAlignVertical: 'top' },
});
