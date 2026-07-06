import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import {
  Body,
  Caption,
  GentleCard,
  IntensityScale,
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
import { IntensityRating, LucidityCue } from '../../types';

// Spec 01 — minimal-detail, paced capture. Nothing here forces detail; the
// user sets the pace and can stop at any moment without losing anything.

const THEME_OPTIONS = [
  'chased',
  'falling',
  'trapped',
  'losing someone',
  'something in the house',
  'being late',
  'can’t speak or move',
];

export default function Capture() {
  const nightmares = useAppStore((s) => s.nightmares);
  const addNightmare = useAppStore((s) => s.addNightmare);
  const logOccurrence = useAppStore((s) => s.logOccurrence);

  const [recurringId, setRecurringId] = useState<string | 'new' | null>(
    nightmares.length === 0 ? 'new' : null
  );

  // new-nightmare form state
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [themes, setThemes] = useState<string[]>([]);
  const [cueDraft, setCueDraft] = useState('');
  const [cues, setCues] = useState<{ label: string; realityCheck: string }[]>([]);
  const [intensity, setIntensity] = useState<IntensityRating | null>(null);

  // recurrence form state
  const [recurIntensity, setRecurIntensity] = useState<IntensityRating | null>(null);

  // set after a new nightmare is saved: the gentle, never-forced rewrite offer
  const [savedId, setSavedId] = useState<string | null>(null);

  const stop = () => {
    // Stopping is fine. Save whatever exists, quietly.
    if (recurringId === 'new' && title.trim().length > 0) {
      saveNew();
      return;
    }
    router.back();
  };

  const saveNew = () => {
    const nightmare = addNightmare({
      title: title.trim(),
      summary: summary.trim() || undefined,
      themes,
      cues: cues.map((c, i) => ({
        id: `cue-${Date.now()}-${i}`,
        nightmareId: '', // stamped with the real id inside addNightmare
        label: c.label,
        realityCheck: c.realityCheck,
      })) as LucidityCue[],
      intensity: intensity ?? 3,
    });
    setSavedId(nightmare.id);
  };

  const saveRecurrence = () => {
    if (!recurringId || recurringId === 'new') return;
    logOccurrence(recurringId, {
      date: new Date().toISOString(),
      intensity: recurIntensity ?? 3,
      facedIt: false, // updated later by the morning debrief
      noticedCue: false,
    });
    router.back();
  };

  const toggleTheme = (t: string) =>
    setThemes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const addCue = () => {
    const label = cueDraft.trim();
    if (!label) return;
    setCues((prev) => [
      ...prev,
      { label, realityCheck: `When you notice ${label}, ask: am I dreaming?` },
    ]);
    setCueDraft('');
  };

  if (savedId) {
    // Offered, never forced: writing the new ending is the user's call.
    return (
      <ScreenScaffold>
        <GentleCard>
          <Text style={[type.title, styles.q]}>Saved. That took something.</Text>
          <Body soft>
            When you're ready — now or another day — you can write a new ending for
            this dream. There's no rush.
          </Body>
          <View style={styles.gap} />
          <PrimaryButton
            label="Write a new ending"
            onPress={() => router.replace(`/irt/rewrite?nightmareId=${savedId}`)}
          />
          <QuietButton label="Not now" onPress={() => router.replace('/')} />
        </GentleCard>
        <SupportNote />
      </ScreenScaffold>
    );
  }

  return (
    <ScreenScaffold>
      <Body soft>
        Only as much as feels okay. You set the pace here, and you can stop at any
        time — everything you've entered stays saved.
      </Body>
      <View style={styles.gap} />

      {recurringId === null && (
        <>
          <Text style={[type.title, styles.q]}>Is this a dream you're already tracking?</Text>
          <TagRow>
            {nightmares.map((n) => (
              <Tag key={n.id} label={`${n.title} came back`} onPress={() => setRecurringId(n.id)} />
            ))}
            <Tag label="Something new" onPress={() => setRecurringId('new')} />
          </TagRow>
        </>
      )}

      {recurringId !== null && recurringId !== 'new' && (
        <GentleCard>
          <Text style={[type.title, styles.q]}>It came back. That's useful to know.</Text>
          <Body soft>
            Logging it takes ten seconds. You don't need to describe anything.
          </Body>
          <View style={styles.gap} />
          <IntensityScale value={recurIntensity} onChange={setRecurIntensity} />
          <PrimaryButton label="Log it" onPress={saveRecurrence} />
        </GentleCard>
      )}

      {recurringId === 'new' && (
        <>
          <Text style={[type.title, styles.q]}>A short name for this dream</Text>
          <Caption>Whatever you'd call it. It doesn't need to explain anything.</Caption>
          <TextInput
            style={styles.input}
            placeholder="The hallway one"
            placeholderTextColor={colors.soft}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={[type.title, styles.q]}>What happens — only as much as feels okay</Text>
          <Caption>Optional. A line or two is plenty.</Caption>
          <TextInput
            style={[styles.input, styles.multiline]}
            placeholder="You can leave this empty."
            placeholderTextColor={colors.soft}
            value={summary}
            onChangeText={setSummary}
            multiline
          />

          <Text style={[type.title, styles.q]}>Themes that show up</Text>
          <TagRow>
            {THEME_OPTIONS.map((t) => (
              <Tag key={t} label={t} selected={themes.includes(t)} onPress={() => toggleTheme(t)} />
            ))}
          </TagRow>

          <Text style={[type.title, styles.q]}>Signals that repeat</Text>
          <Caption>
            A place, an object, a sound that shows up each time — these become your
            daytime cues.
          </Caption>
          <View style={styles.cueRow}>
            <TextInput
              style={[styles.input, styles.cueInput]}
              placeholder="the hallway"
              placeholderTextColor={colors.soft}
              value={cueDraft}
              onChangeText={setCueDraft}
              onSubmitEditing={addCue}
            />
            <QuietButton label="Add" onPress={addCue} />
          </View>
          {cues.length > 0 && (
            <TagRow>
              {cues.map((c) => (
                <Tag key={c.label} label={c.label} selected />
              ))}
            </TagRow>
          )}

          <IntensityScale value={intensity} onChange={setIntensity} />
          <PrimaryButton label="Save" disabled={title.trim().length === 0} onPress={saveNew} />
        </>
      )}

      <StopControl onStop={stop} />
      <SupportNote />
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  q: { color: colors.text, marginTop: spacing.md, marginBottom: spacing.xs },
  gap: { height: spacing.sm },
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
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  cueRow: { gap: spacing.xs },
  cueInput: { marginBottom: spacing.xs },
});
