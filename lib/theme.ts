// Dark-first visual system per docs/DESIGN.md: quiet, nocturnal, grounding.
// Low-luminance neutrals, one calm dawn accent, no harsh pure-white glare.

export const colors = {
  bg: '#12141A', // deep ink
  card: '#1B1E27',
  border: '#2A2E3B',
  text: '#E3E1DB', // soft off-white — no pure-white-on-black glare
  soft: '#9A9BA5',
  dawn: '#C9A87E', // the calm dawn accent
  dawnDim: '#8A7457',
  crisis: '#B8C4D8', // calm, unmissable — not alarm-red
  stop: '#A9836F',
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const radius = { md: 14, lg: 20, pill: 999 } as const;

import { TextStyle } from 'react-native';

export const type: Record<'display' | 'title' | 'body' | 'caption', TextStyle> = {
  display: { fontSize: 27, fontWeight: '600', lineHeight: 36 },
  title: { fontSize: 18, fontWeight: '600', lineHeight: 26 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 26 }, // generous line height
  caption: { fontSize: 13, fontWeight: '400', lineHeight: 19 },
};
