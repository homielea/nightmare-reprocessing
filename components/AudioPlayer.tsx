// CLINICIAN-REVIEW: used only in the IRT rehearsal flow. Minimal player for
// the optional calm audio bed (a generated ambient tone; recorded guided
// narration is a fast-follow pending clinician approval).

import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, type } from '../lib/theme';

const CALM_BED = require('../assets/calm-loop.wav');

export function AudioPlayer({ onStarted }: { onStarted?: () => void }) {
  const player = useAudioPlayer(CALM_BED);
  const status = useAudioPlayerStatus(player);

  const toggle = () => {
    if (status.playing) {
      player.pause();
    } else {
      player.loop = true;
      player.play();
      onStarted?.();
    }
  };

  return (
    <View style={styles.row}>
      <Pressable onPress={toggle} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>
          {status.playing ? 'Pause the audio' : 'Start calm audio (optional)'}
        </Text>
      </Pressable>
      {status.playing && (
        <Pressable
          onPress={() => {
            player.pause();
            player.seekTo(0);
          }}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>Stop</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.sm, marginVertical: spacing.sm },
  button: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingVertical: 9,
    paddingHorizontal: 16,
  },
  buttonText: { ...type.caption, color: colors.dawn },
  pressed: { opacity: 0.8 },
});
