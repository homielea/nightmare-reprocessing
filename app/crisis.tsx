import * as Linking from 'expo-linking';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { CRISIS_RESOURCES } from '../lib/crisis';
import { colors, spacing, type } from '../lib/theme';
import {
  Body,
  GentleCard,
  PrimaryButton,
  ScreenScaffold,
  SupportNote,
} from '../components/ui';

// Always reachable, works regardless of store hydration, never paywalled.

export default function CrisisScreen() {
  return (
    <ScreenScaffold hideCrisis>
      <Text style={[type.display, styles.heading]}>You're not on your own.</Text>
      <Body soft>
        If tonight feels heavy, or the dreams connect to something hard, these people
        are there right now. Reaching out is a strong move.
      </Body>
      {CRISIS_RESOURCES.map((r) => (
        <GentleCard key={r.name} style={styles.card}>
          <Text style={[type.title, styles.name]}>{r.name}</Text>
          <Body soft>{r.description}</Body>
          <PrimaryButton
            label={r.action}
            onPress={() => {
              void Linking.openURL(r.url).catch(() => undefined);
            }}
          />
        </GentleCard>
      ))}
      <SupportNote />
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  heading: { color: colors.text, marginBottom: spacing.sm },
  card: { marginTop: spacing.md },
  name: { color: colors.text, marginBottom: spacing.xs },
});
