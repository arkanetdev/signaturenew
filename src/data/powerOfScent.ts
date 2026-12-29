export type PowerOfScentFragrance = {
  slug: string;
  name: string;
  subname: string;
  tagline: string;
  perfumer: string;
  story: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  bottleColor: string;
  accentHex: string;
  size: string;
};

export const POWER_OF_SCENT: PowerOfScentFragrance[] = [
  {
    slug: 'rose',
    name: 'Power of Scent: Rose',
    subname: 'Signature Rose',
    tagline: 'Power Weaved With Passion',
    perfumer: 'Julia Volet',
    story: `A royal scent embellishing empress and goddess alike. Strong and fierce, while beautiful and delicate. Ancient Greeks decorated temples with rose in tribute to Aphrodite, goddess of love. Cleopatra VII lavishly adorned herself with the flower during her lover's visit to seduce him for eternity.

Signature Rose is an evocative dance between desire and control, tenderness and strength. Silky, delicate notes of vanilla float above the intense richness of Arabian Rose.`,
    notes: {
      top: ['Arabian Rose', 'Greek Aphrodite Accord'],
      heart: ['Tenderness & Strength Floral Accord', 'Silk Petals'],
      base: ['Silky Vanilla', 'Intense Rose Notes'],
    },
    bottleColor: 'black',
    accentHex: '#d1496b',
    size: '100 ML / 3.4 FL.OZ.',
  },
  {
    slug: 'oud',
    name: 'Power of Scent: Oud',
    subname: 'Signature Oud',
    tagline: 'Union of Opposites',
    perfumer: 'Julia Volet',
    story: `As a snake charmer hypnotizes his cobra into the basket, as the magical wisp of the genie disappears into the lamp, Oud, this uniquely prestigious scent, is charmed into a bottle fit for Arabian Sultans with lacquered glass and gold brogues.

Patchouli and saffron blend together to form an intense woody fragrance that captures the earthy, sensual, and brooding elements in a perfumer's collection.`,
    notes: {
      top: ['Precious Saffron', 'Warm Resins'],
      heart: ['Earth Patchouli', 'Sensual Brooding Elements'],
      base: ['Arabian Oud', 'Artistic Lacquered Woods'],
    },
    bottleColor: 'black',
    accentHex: '#c9a24a',
    size: '100 ML / 3.4 FL.OZ.',
  },
  {
    slug: 'musk',
    name: 'Power of Scent: Musk',
    subname: 'Signature Musk',
    tagline: 'Intense Simplicity',
    perfumer: 'Julia Volet',
    story: `Beautiful young Nymphs, wearing flowers in their hair and white silk dresses swaying with the wind, gathered next to the oasis in the desert. They were singing while the young men accompanied them on flutes as they prepared to celebrate the first day of spring.

A luxurious and refreshing scent of floral notes, a blend of Musk and spices filled the air as they dabbed themselves with the delicate perfume. In Signature Musk, find a fragrance that complements your sensuality and glamour.`,
    notes: {
      top: ['Refreshing Floral Notes', 'Desert Oasis Breeze'],
      heart: ['Warm Oriental Spices', 'White Silk Accords'],
      base: ['Impeccable Musk', 'Sensual Oriental Base'],
    },
    bottleColor: 'black',
    accentHex: '#e0d8c3',
    size: '100 ML / 3.4 FL.OZ.',
  },
  {
    slug: 'santal',
    name: 'Power of Scent: Santal',
    subname: 'Signature Santal',
    tagline: 'Power & Sensual',
    perfumer: 'Julia Volet',
    story: `A rare and imposing scent. In Santal, it's blended with smoky, leathery papyrus and cardamom, which delivers a spicy, resinous dimension.

Signature Santal is this blend of passion and tenderness, masculine and feminine, strength and surrender. Find a fragrance that is carried by silks and satin shawls through the thousand and one Arabian nights.`,
    notes: {
      top: ['Spicy Cardamom', 'Resinous Dimension'],
      heart: ['Smoky Papyrus', 'Leathery Accord'],
      base: ['Precious Santal', 'Silks & Satin Accords'],
    },
    bottleColor: 'black',
    accentHex: '#bfa15f',
    size: '100 ML / 3.4 FL.OZ.',
  }
];

export function getPowerOfScentBySlug(slug: string): PowerOfScentFragrance | undefined {
  return POWER_OF_SCENT.find((p) => p.slug === slug);
}
