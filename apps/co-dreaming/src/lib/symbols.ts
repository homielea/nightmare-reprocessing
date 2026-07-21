/**
 * The symbol lexicon: each dream symbol with the words that summon it.
 * Detection is deliberately simple (word-boundary matching) — overlaps should
 * feel uncanny, not algorithmic, and false positives are easy to untag.
 */
export const LEXICON: Record<string, string[]> = {
  water: ['water', 'ocean', 'sea', 'rain', 'river', 'swim', 'swimming', 'flood', 'wave', 'waves', 'lake', 'pool', 'drowning', 'tide', 'underwater'],
  flying: ['fly', 'flying', 'flew', 'float', 'floating', 'soar', 'soaring', 'hovering'],
  falling: ['fall', 'falling', 'fell', 'plummet', 'plummeting'],
  teeth: ['teeth', 'tooth'],
  'being chased': ['chase', 'chased', 'chasing', 'pursued', 'following me', 'ran from', 'running from'],
  'the old house': ['house', 'home', 'apartment', 'childhood bedroom', 'hallway', 'attic', 'basement', 'stairs', 'staircase', 'door', 'doors', 'room i forgot'],
  animals: ['dog', 'cat', 'snake', 'bird', 'birds', 'spider', 'wolf', 'horse', 'bear', 'fish', 'whale', 'fox', 'deer'],
  'the dead': ['died', 'dead', 'death', 'funeral', 'grave', 'ghost'],
  school: ['school', 'exam', 'test', 'classroom', 'teacher', 'late for class', 'forgot my locker'],
  travel: ['car', 'train', 'plane', 'airport', 'road', 'driving', 'bus', 'boat', 'ship', 'station', 'journey', 'luggage'],
  family: ['mother', 'mom', 'father', 'dad', 'sister', 'brother', 'grandmother', 'grandma', 'grandfather', 'grandpa', 'baby', 'child', 'my ex'],
  fire: ['fire', 'flames', 'burning', 'smoke', 'ash'],
  dark: ['dark', 'darkness', 'shadow', 'shadows', 'pitch black'],
  light: ['glowing', 'golden light', 'sunlight', 'moon', 'moonlight', 'stars', 'lantern'],
  mirrors: ['mirror', 'mirrors', 'reflection'],
  phones: ['phone', 'calling', 'text message', 'couldn’t dial', "couldn't dial", 'voicemail'],
  lost: ['lost', 'maze', 'labyrinth', 'searching', "couldn't find", 'couldn’t find', 'wrong turn'],
  storm: ['storm', 'thunder', 'lightning', 'wind', 'tornado', 'hurricane'],
}

export const SYMBOLS = Object.keys(LEXICON)

const MATCHERS: [string, RegExp][] = SYMBOLS.map((s) => [
  s,
  new RegExp(`\\b(?:${LEXICON[s].map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'i'),
])

export function extractSymbols(text: string): string[] {
  return MATCHERS.filter(([, re]) => re.test(text)).map(([s]) => s)
}

/** One conversation starter per symbol — the intimacy payload of an overlap. */
export const PROMPTS: Record<string, string> = {
  water: 'Was your water calm or wild? Ask what theirs was doing.',
  flying: 'Who got higher? And was it effortless, or work?',
  falling: 'Did either of you land? Compare notes on the moment before.',
  teeth: 'Teeth dreams in stereo. Ask what they were afraid to say out loud last week.',
  'being chased': 'Ask each other: did you ever turn around to look at it?',
  'the old house': 'Whose house was it? Describe one room to each other.',
  animals: 'Swap animals. Would you trade dreams?',
  'the dead': 'Someone visited you both. Talk about who you each miss.',
  school: 'What test are you each still trying to pass?',
  travel: 'Where were you both trying to get to? Ask if they made it.',
  family: 'Family showed up in both your nights. Call somebody, maybe.',
  fire: 'What was burning in yours, and did you try to put it out?',
  dark: 'You were both in the dark. Ask what they were reaching for.',
  light: 'Something glowed in both dreams. Describe the color to each other.',
  mirrors: 'What did the mirror show you? Ask them before you tell them yours.',
  phones: 'Neither of your dream phones ever works. Who were you trying to reach?',
  lost: 'Lost in the same week. Ask them where they think you were both headed.',
  storm: 'Same weather in both heads. Ask what was making the noise.',
}

export const GENERIC_PROMPT = 'Ask them to tell you their version before you share yours.'
