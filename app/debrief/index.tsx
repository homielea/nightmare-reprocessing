import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import {
  Body,
  Caption,
  IntensityScale,
  PrimaryButton,
  ScreenScaffold,
  SupportNote,
  Tag,
  TagRow,
} from '../../components/ui';
import { colors, radius, spacing, type } from '../../lib/theme';
import { useAppStore } from '../../store';
import { IntensityRating } from '../../types';

// Spec 04 — quick, gentle morning check-in. No wrong answers, no guilt.

function YesNo({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean | null;
  onChange: (v: boolean) => void;
}) {
  return (
    <View style={styles.qBlock}>
      <Text style={[type.title, styles.q]}>{label}</Text>
      <TagRow>
        <Tag label="Yes" selected={value === true} onPress={() => onChange(true)} />
        <Tag label="No" selected={value === false} onPress={() => onChange(false)} />
      </TagRow>
    </View>
  );
}

export default function Debrief() {
  const nightmares = useAppStore((s) => s.nightmares);
  const addDebrief = useAppStore((s) => s.addDebrief);
  const logOccurrence = useAppStore((s) => s.logOccurrence);

  const [didDreamOccur, setDidDreamOccur] = useState<boolean | null>(null);
  const [linkedId, setLinkedId] = useState<string | null>(null);
  const [didShift, setDidShift] = useState<boolean | null>(null);
  const [facedIt, setFacedIt] = useState<boolean | null>(null);
  const [noticedCue, setNoticedCue] = useState<boolean | null>(null);
  const [intensity, setIntensity] = useState<IntensityRating | null>(null);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  const canSave = didDreamOccur !== null;

  const save = () => {
    if (didDreamOccur === null) return;
    addDebrief({
      date: new Date().toISOString(),
      nightmareId: linkedId ?? undefined,
      didDreamOccur,
      didShift: didShift ?? false,
      facedIt: facedIt ?? false,
      noticedCue: noticedCue ?? false,
      intensity: intensity ?? undefined,
      note: note.trim() || undefined,
    });
    if (didDreamOccur && linkedId) {
      logOccurrence(linkedId, {
        date: new Date().toISOString(),
        intensity: intensity ?? 3,
        facedIt: facedIt ?? false,
        noticedCue: noticedCue ?? false,
      });
    }
    setSaved(true);
  };

  if (saved) {
    return (
      <ScreenScaffold>
        <Text style={[type.display, styles.h]}>Noted. Thanks for checking in.</Text>
        <Body soft>
          {facedIt
            ? 'You took your move. However the night went, that counts.'
            : 'However the night went, checking in is the work. Small changes count.'}
        </Body>
        <View style={styles.gap} />
        <PrimaryButton label="Done" onPress={() => router.replace('/')} />
      </ScreenScaffold>
    );
  }

  return (
    <ScreenScaffold>
      <Text style={[type.display, styles.h]}>How did last night go?</Text>
      <Body soft>No wrong answers.</Body>

      <YesNo label="Did a dream come?" value={didDreamOccur} onChange={setDidDreamOccur} />

      {didDreamOccur === true && nightmares.length > 0 && (
        <View style={styles.qBlock}>
          <Text style={[type.title, styles.q]}>Was it one you're tracking?</Text>
          <TagRow>
            {nightmares.map((n) => (
              <Tag
                key={n.id}
                label={n.title}
                selected={linkedId === n.id}
                onPress={() => setLinkedId(linkedId === n.id ? null : n.id)}
              />
            ))}
          </TagRow>
        </View>
      )}

      {didDreamOccur === true && (
        <>
          <YesNo
            label="Was it different from the old pattern?"
            value={didShift}
            onChange={setDidShift}
          />
          <YesNo label="Did you take your one brave move?" value={facedIt} onChange={setFacedIt} />
          <YesNo label="Did you notice one of your signals?" value={noticedCue} onChange={setNoticedCue} />
          <IntensityScale value={intensity} onChange={setIntensity} label="How intense was it? (optional)" />
        </>
      )}

      <Caption>Anything to remember? (optional)</Caption>
      <TextInput
        style={styles.input}
        placeholder="A line is plenty."
        placeholderTextColor={colors.soft}
        value={note}
        onChangeText={setNote}
      />

      <PrimaryButton label="Save" disabled={!canSave} onPress={save} />
      <SupportNote />
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  h: { color: colors.text, marginBottom: spacing.xs },
  q: { color: colors.text, marginBottom: spacing.sm },
  qBlock: { marginTop: spacing.lg },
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
    marginBottom: spacing.md,
  },
});
