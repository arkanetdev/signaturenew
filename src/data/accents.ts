export const ACCENTS = {
  opal: '#c98a3f',     // Amber-orange
  amber: '#9c2a4e',    // Magenta-rose
  jade: '#9aa79a',     // Pale grey-green
  diamond: '#e8e5da',  // Soft white ivory
  onyx: '#141210',     // Ink black
  sapphire: '#2745a3', // Royal blue
  aura: '#45a39d',     // Turquoise teal
  charm: '#c27ba0',    // Soft blush mauve
  muse: '#b3a394',     // Warm taupe
  paradiso: '#d97736', // Sunlit amber bronze
  gold: '#c5a059',     // 10th Anniversary Celebration Gold
  rose: '#b89243',     // Imperial gold rose
  oud: '#8c5a2b',      // Deep royal oud wood
  musk: '#a89278',     // Velvet musk nude
  santal: '#9e7c48',   // Sacred sandalwood gold
  'amber-set': '#9c2a4e',
  'jade-set': '#9aa79a',
  'onyx-duo': '#141210',
  'muse-duo': '#b3a394',
  'musk-duo': '#a89278',
  'santal-duo': '#9e7c48',
  'paradiso-duo': '#d97736',
  'aura-duo': '#45a39d',
  'oud-duo': '#8c5a2b',
  'charm-duo': '#c27ba0',
  'rose-duo': '#b89243',
  'ambre-duo': '#9c2a4e',
  'sapphire-duo': '#2745a3',
  'opal-duo': '#c98a3f',
  'diamond-duo': '#e8e5da',
  'jade-duo': '#9aa79a',
} as const;

export type AccentKey = keyof typeof ACCENTS;
