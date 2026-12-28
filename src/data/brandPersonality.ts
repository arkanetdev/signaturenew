export type QuadrantWord = {
  id: string;
  word: string;
  frenchTerm: string;
  angle: number; // in degrees around the 360 wheel
  fragranceSlug: string;
  description: string;
  trait: string;
};

export const BRAND_QUADRANTS: QuadrantWord[] = [
  {
    id: 'purity',
    word: 'Purity',
    frenchTerm: 'La Pureté',
    angle: 0,
    fragranceSlug: 'jade',
    trait: 'Flawless harmony of spirit and form',
    description: 'Embodied in Signature Jade, an immaculate balance of citrus light and warm resin.'
  },
  {
    id: 'inspiring',
    word: 'Inspiring',
    frenchTerm: "L'Inspiration",
    angle: 45,
    fragranceSlug: 'opal',
    trait: 'Igniting creative spark and solar warmth',
    description: 'Reflected in Signature Opal, trapped celestial light sparkling with spicy fire.'
  },
  {
    id: 'seductive',
    word: 'Seductive',
    frenchTerm: 'La Séduction',
    angle: 90,
    fragranceSlug: 'amber',
    trait: 'Enveloping magnetism and golden warmth',
    description: 'Expressed in Signature Amber, liquid sunlight trapped in ancient resinous warmth.'
  },
  {
    id: 'passion',
    word: 'Passion',
    frenchTerm: 'La Passion',
    angle: 135,
    fragranceSlug: 'amber',
    trait: 'Unbridled emotional intensity and fire',
    description: 'Captured through dark spices, plum accord, and deep Cambodian agarwood.'
  },
  {
    id: 'power',
    word: 'Power',
    frenchTerm: 'La Puissance',
    angle: 180,
    fragranceSlug: 'onyx',
    trait: 'Unwavering command and nocturnal authority',
    description: 'Symbolized by Signature Onyx, a commanding presence of black truffle and leather.'
  },
  {
    id: 'regal',
    word: 'Regal',
    frenchTerm: 'Le Régal',
    angle: 225,
    fragranceSlug: 'sapphire',
    trait: 'Sovereign majesty and celestial wisdom',
    description: 'Manifested in Signature Sapphire, royal blue iris and deep oud worthy of monarchs.'
  },
  {
    id: 'enduring',
    word: 'Enduring',
    frenchTerm: "L'Endurance",
    angle: 270,
    fragranceSlug: 'jade',
    trait: 'Immortality of sillage and heritage',
    description: 'Carried across centuries like imperial jade, outlasting transient trends.'
  },
  {
    id: 'perfect',
    word: 'Perfect',
    frenchTerm: 'La Perfection',
    angle: 315,
    fragranceSlug: 'diamond',
    trait: 'Unbreakable clarity and luminous elegance',
    description: 'Realized in Signature Diamond, brilliant white florals and crystalline musk.'
  }
];
