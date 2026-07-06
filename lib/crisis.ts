// Crisis-resource data. Surfaced app-wide via CrisisHelpButton and /crisis.
// HARD RULE: always reachable, never behind a paywall, never state-gated.

export interface CrisisResource {
  name: string;
  description: string;
  action: string; // label for the tappable action
  url: string; // tel:, sms:, or https: link
}

export const CRISIS_RESOURCES: CrisisResource[] = [
  {
    name: '988 Suicide & Crisis Lifeline (US)',
    description: 'Free, confidential support, 24/7. Call or text 988.',
    action: 'Call 988',
    url: 'tel:988',
  },
  {
    name: 'Crisis Text Line',
    description: 'Text with a trained counselor, 24/7. Text HOME to 741741 (US).',
    action: 'Text 741741',
    url: 'sms:741741',
  },
  {
    name: 'Find a helpline (international)',
    description: 'Helplines by country, if you are outside the US.',
    action: 'Open findahelpline.com',
    url: 'https://findahelpline.com',
  },
  {
    name: 'Emergency services',
    description: 'If you are in immediate danger, contact local emergency services.',
    action: 'Call 911 (US)',
    url: 'tel:911',
  },
];

export const ADJUNCT_NOTE =
  'This app supports the work you do on your nightmares. It is not a substitute for professional help. If your dreams connect to hard experiences, a clinician can walk with you further than any app.';
