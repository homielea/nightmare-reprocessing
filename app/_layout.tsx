import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { colors } from '../lib/theme';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '600' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.bg },
          animation: 'fade', // gentle fades only
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="crisis" options={{ title: 'Get help now' }} />
        <Stack.Screen name="capture/index" options={{ title: 'Log a nightmare' }} />
        <Stack.Screen name="irt/rewrite" options={{ title: 'A new ending' }} />
        <Stack.Screen name="irt/rehearse" options={{ title: 'Rehearse' }} />
        <Stack.Screen name="lucidity/index" options={{ title: 'Daytime training' }} />
        <Stack.Screen name="debrief/index" options={{ title: 'Morning check-in' }} />
        <Stack.Screen name="progress/index" options={{ title: 'Your nights' }} />
      </Stack>
    </>
  );
}
