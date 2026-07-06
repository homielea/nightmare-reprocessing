import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  MorningDebrief,
  Nightmare,
  NightmareOccurrence,
  Rehearsal,
  Rewrite,
} from '../types';

// Single source of truth, persisted locally to AsyncStorage. Nightmare
// content never leaves the device except through the Claude proxy when the
// user explicitly invokes AI assistance. Nothing here reports to analytics.

function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function nowISO(): string {
  return new Date().toISOString();
}

export interface AppState {
  nightmares: Nightmare[];
  rewrites: Rewrite[];
  debriefs: MorningDebrief[];
  remindersOptIn: boolean; // gentle daytime nudges — opt-in, off by default
  hydrated: boolean;

  addNightmare: (input: Omit<Nightmare, 'id' | 'createdAt' | 'occurrences'>) => Nightmare;
  logOccurrence: (
    nightmareId: string,
    o: Omit<NightmareOccurrence, 'id' | 'nightmareId'>
  ) => void;
  addRewrite: (input: Omit<Rewrite, 'id' | 'createdAt' | 'rehearsals'>) => Rewrite;
  logRehearsal: (rewriteId: string, r: Omit<Rehearsal, 'id' | 'rewriteId'>) => void;
  addDebrief: (input: Omit<MorningDebrief, 'id'>) => void;
  setRemindersOptIn: (on: boolean) => void;
  setHydrated: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      nightmares: [],
      rewrites: [],
      debriefs: [],
      remindersOptIn: false,
      hydrated: false,

      addNightmare: (input) => {
        const id = newId();
        const nightmare: Nightmare = {
          ...input,
          id,
          createdAt: nowISO(),
          cues: input.cues.map((c) => ({ ...c, nightmareId: id })),
          occurrences: [],
        };
        set((s) => ({ nightmares: [...s.nightmares, nightmare] }));
        return nightmare;
      },

      logOccurrence: (nightmareId, o) =>
        set((s) => ({
          nightmares: s.nightmares.map((n) =>
            n.id === nightmareId
              ? {
                  ...n,
                  occurrences: [
                    ...n.occurrences,
                    { ...o, id: newId(), nightmareId },
                  ],
                }
              : n
          ),
        })),

      addRewrite: (input) => {
        const rewrite: Rewrite = {
          ...input,
          id: newId(),
          createdAt: nowISO(),
          rehearsals: [],
        };
        set((s) => ({ rewrites: [...s.rewrites, rewrite] }));
        return rewrite;
      },

      logRehearsal: (rewriteId, r) =>
        set((s) => ({
          rewrites: s.rewrites.map((rw) =>
            rw.id === rewriteId
              ? { ...rw, rehearsals: [...rw.rehearsals, { ...r, id: newId(), rewriteId }] }
              : rw
          ),
        })),

      addDebrief: (input) =>
        set((s) => ({ debriefs: [...s.debriefs, { ...input, id: newId() }] })),

      setRemindersOptIn: (on) => set({ remindersOptIn: on }),

      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: 'nightmare-reprocessing-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ nightmares, rewrites, debriefs, remindersOptIn }) => ({
        nightmares,
        rewrites,
        debriefs,
        remindersOptIn,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);
