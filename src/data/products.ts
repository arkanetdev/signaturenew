import { ACCENTS } from './accents';

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  subline: string;
  story: string;
  closingLine: string;
  image: string;
  hoverImage?: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  allNotes: string[];
  accent: string;
  size: string;
  personality: string;
  gemstoneHistory: string;
  status?: 'Active' | 'Inactive';
  sku?: string;
  category?: string;
};

export const PRODUCTS: Product[] = [
  // ── 1. Gemstone Collection (6 Sacred Gemstone Coffrets) ──
  {
    slug: 'jade',
    name: 'Jade 100 Ml + 15Ml + Funnel - Signature',
    tagline: 'Enduring Purity',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — Bergamot, lemon, orange & amber.',
    image: '/images/products/jade-duo-transparent.webp',
    hoverImage: '/images/products/jade-duo-main.webp',
    story: `Discover the timeless elegance of Jade with this luxurious set featuring the 100ml Eau de Parfum, a refillable 15ml travel spray, and a refill funnel.

Bright citrus notes blend effortlessly with warm amber, vanilla and musk, creating a fragrance that embodies purity, harmony and enduring sophistication wherever you go.`,
    closingLine: 'Discover the immortal spirit of the East: Signature Jade.',
    notes: {
      top: ['Bergamot', 'Lemon', 'Orange'],
      heart: ['Fruity Notes'],
      base: ['Amber', 'Bourbon Vanilla', 'White Musk'],
    },
    allNotes: ['bergamot', 'lemon', 'orange', 'fruity notes', 'amber', 'bourbon vanilla', 'white musk'],
    accent: ACCENTS['jade-duo'] || ACCENTS.jade,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Enduring Purity & Wisdom',
    gemstoneHistory: 'A Chinese proverb says, "Gold is valuable. Jade is priceless." Believed to bless those who seek it with wisdom and long life.'
  },
  {
    slug: 'diamond',
    name: 'Diamond 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'Unparalleled Purity',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — Lemon, incense, oud and patchouli.',
    image: '/images/products/diamond-duo-transparent.webp',
    hoverImage: '/images/products/diamond-duo-main.webp',
    story: `Inspired by the brilliance of the world's most treasured gemstone, Diamond combines luminous incense, rich oud and sensual amber with soft musk.

Complete with a refillable travel spray, this refined set captures timeless elegance and irresistible sophistication.`,
    closingLine: 'Give in to divine seduction: Signature Diamond.',
    notes: {
      top: ['Lemon', 'Incense'],
      heart: ['Oud', 'Patchouli'],
      base: ['Amber', 'Musk', 'Benzoin'],
    },
    allNotes: ['lemon', 'incense', 'oud', 'patchouli', 'amber', 'musk', 'benzoin'],
    accent: ACCENTS['diamond-duo'] || ACCENTS.diamond,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Unparalleled Purity & Divine Seduction',
    gemstoneHistory: 'Ancient Greeks believed diamonds were fallen stars; ancient Indians sought them for protection; Romans used them for eternal bonds.'
  },
  {
    slug: 'ambre',
    name: 'Ambre 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'A Most Precious Prize',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — Saffron, Labdanum and Amber.',
    image: '/images/products/ambre-duo-transparent.webp',
    hoverImage: '/images/products/ambre-duo-main.webp',
    story: `A tribute to one of history's most precious treasures, Ambre blends warm ambergris with balsamic accords and creamy vanilla to create a luxurious fragrance of depth and refinement.

The refillable travel spray ensures your signature scent is always within reach.`,
    closingLine: 'Open Signature Amber, and reveal the warmth within.',
    notes: {
      top: ['Saffron', 'Spices'],
      heart: ['Labdanum', 'Cypriol'],
      base: ['Amber', 'Sandalwood', 'Musk'],
    },
    allNotes: ['saffron', 'spices', 'labdanum', 'cypriol', 'amber', 'sandalwood', 'musk'],
    accent: ACCENTS['ambre-duo'] || ACCENTS.amber,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Aristocratic & Treasured',
    gemstoneHistory: 'Treasured by Egyptians for protection, Greeks as goddess tears, and Romans as precious currency.'
  },
  {
    slug: 'opal',
    name: 'Opal 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'Distinctly Individual',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — Rose, jasmine, sandalwood and heliotrope.',
    image: '/images/products/opal-duo-transparent.webp',
    hoverImage: '/images/products/opal-duo-main.webp',
    story: `Elegant and radiant, Opal reveals a luminous composition inspired by the enchanting beauty of its namesake gemstone.

This luxurious set pairs the full-size fragrance with a refillable travel spray, allowing you to enjoy its refined character wherever your journey takes you.`,
    closingLine: 'In Signature Opal, find originality.',
    notes: {
      top: ['Rose', 'Jasmine'],
      heart: ['Sandalwood', 'Powdery Notes'],
      base: ['Heliotrope', 'Musk', 'Vanilla'],
    },
    allNotes: ['rose', 'jasmine', 'sandalwood', 'powdery notes', 'heliotrope', 'musk', 'vanilla'],
    accent: ACCENTS['opal-duo'] || ACCENTS.opal,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Distinctly Individual & Creative',
    gemstoneHistory: 'The opal\'s shimmering patterns spark human imagination and unlock innate creative powers.'
  },
  {
    slug: 'sapphire',
    name: 'Sapphire 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'The Spirit of Royalty',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — Juniper berries, sage and leather.',
    image: '/images/products/sapphire-duo-transparent.webp',
    hoverImage: '/images/products/sapphire-duo-main.webp',
    story: `Inspired by the noble beauty of sapphire, this sophisticated fragrance blends freshness with elegant depth.

The luxurious gift set includes a refillable travel spray, making it the perfect companion for every occasion.`,
    closingLine: 'The result is the most regal of fragrances: Signature Sapphire.',
    notes: {
      top: ['Juniper Berries', 'Sage'],
      heart: ['Amber', 'Iris'],
      base: ['Leather', 'Mate', 'Birch'],
    },
    allNotes: ['juniper berries', 'sage', 'amber', 'iris', 'leather', 'mate', 'birch'],
    accent: ACCENTS['sapphire-duo'] || ACCENTS.sapphire,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Spirit of Royalty & Power',
    gemstoneHistory: 'Worn by royal dynasties from ancient Egypt to Victorian Europe to display power and regal distinction.'
  },
  {
    slug: 'onyx',
    name: 'Onyx 100Ml + 15 Ml + Funnel - Signature',
    tagline: 'Energize and Empower',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — A vitalizing blend of citrus, floral and wood.',
    image: '/images/products/onyx-duo-transparent.webp',
    hoverImage: '/images/products/onyx-duo-main.webp',
    story: `Inspired by the mysterious beauty of onyx, this captivating fragrance reveals confidence, elegance and depth.

Paired with a refillable travel spray, it is designed for those who appreciate timeless sophistication.`,
    closingLine: 'In Signature Onyx, find inspiration to become the master of your fate.',
    notes: {
      top: ['Pineapple', 'Apple', 'Bergamot'],
      heart: ['Rose', 'Jasmine', 'Birch'],
      base: ['Patchouli', 'Vanilla', 'Ambergris', 'Musk'],
    },
    allNotes: ['pineapple', 'apple', 'bergamot', 'rose', 'jasmine', 'birch', 'patchouli', 'vanilla', 'ambergris', 'musk'],
    accent: ACCENTS['onyx-duo'] || ACCENTS.onyx,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Energize & Empower',
    gemstoneHistory: 'Ancient stone of power used to overcome hardships and empower wearers to master their own fate.'
  },

  // ── 2. The Power of Scent (8 Imperial Scent Coffrets + 1 Celebration Edition) ──
  {
    slug: 'rose',
    name: 'Rose 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'A Royal Scent',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — Bulgarian Rose, Turkish Rose & Patchouli.',
    image: '/images/products/rose-duo-transparent.webp',
    hoverImage: '/images/products/rose-duo-main.webp',
    story: `Rose celebrates timeless femininity with an elegant floral composition enriched by soft, sensual undertones.

The refillable travel spray allows you to carry its graceful beauty wherever you travel.`,
    closingLine: 'Experience the royal luxury of Signature Rose.',
    notes: {
      top: ['Bulgarian Rose', 'Lemon'],
      heart: ['Turkish Rose', 'Geranium'],
      base: ['Patchouli', 'Amber', 'White Musk'],
    },
    allNotes: ['bulgarian rose', 'lemon', 'turkish rose', 'geranium', 'patchouli', 'amber', 'white musk'],
    accent: ACCENTS['rose-duo'] || ACCENTS.rose,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Royal Passion & Elegance',
    gemstoneHistory: 'Ancient Greeks dedicated roses to Aphrodite, and Cleopatra used rose petals to captivate the Roman emperor.'
  },
  {
    slug: 'oud',
    name: 'Oud 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'Union of Opposites',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — Saffron, Agarwood (Oud) and Rose.',
    image: '/images/products/oud-duo-transparent.webp',
    hoverImage: '/images/products/oud-duo-main.webp',
    story: `Rich, powerful and unmistakably luxurious, Oud showcases one of perfumery's most treasured ingredients.

This elegant set combines the full-size fragrance with a refillable travel spray for a refined fragrance experience at home and away.`,
    closingLine: 'Surrender to the majestic depth of Signature Oud.',
    notes: {
      top: ['Saffron', 'Nutmeg'],
      heart: ['Agarwood (Oud)', 'Rose'],
      base: ['Patchouli', 'Musk', 'Guaiac Wood'],
    },
    allNotes: ['saffron', 'nutmeg', 'agarwood', 'oud', 'rose', 'patchouli', 'musk', 'guaiac wood'],
    accent: ACCENTS['oud-duo'] || ACCENTS.oud,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Majestic & Sultanic Depth',
    gemstoneHistory: 'Known as liquid gold, Oud has been burned in royal palaces across the Middle East for millennia.'
  },
  {
    slug: 'musk',
    name: 'Musk 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'Intense Simplicity',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — A sensual delicacy of white musk and iris.',
    image: '/images/products/musk-duo-transparent.webp',
    hoverImage: '/images/products/musk-duo-main.webp',
    story: `Soft, comforting and irresistibly elegant, Musk wraps the skin in delicate sensuality and lasting warmth.

Complete with a refillable travel spray, it is the perfect companion for every day.`,
    closingLine: 'Enwrap yourself in the velvet allure of Signature Musk.',
    notes: {
      top: ['White Musk', 'Lily'],
      heart: ['Iris', 'Powdery Notes'],
      base: ['White Musk', 'Sandalwood'],
    },
    allNotes: ['white musk', 'lily', 'iris', 'powdery notes', 'sandalwood'],
    accent: ACCENTS['musk-duo'] || ACCENTS.musk,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Velvet Seduction & Allure',
    gemstoneHistory: 'White Musk has been prized by royal court perfumers as the ultimate fixative of sensuality.'
  },
  {
    slug: 'santal',
    name: 'Santal 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'Power & Sensual',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — Australian sandalwood blended with leathery papyrus and cardamom.',
    image: '/images/products/santal-duo-transparent.webp',
    hoverImage: '/images/products/santal-duo-main.webp',
    story: `Centered around the creamy richness of sandalwood, Santal offers warmth, serenity and timeless elegance.

Complete with a refillable travel spray, this sophisticated set is perfect for everyday luxury.`,
    closingLine: 'Discover the sacred creamy warmth of Signature Santal.',
    notes: {
      top: ['Cardamom', 'Violet', 'Iris'],
      heart: ['Papyrus', 'Spices'],
      base: ['Sandalwood', 'Cedarwood', 'Leather'],
    },
    allNotes: ['cardamom', 'violet', 'iris', 'papyrus', 'spices', 'sandalwood', 'cedarwood', 'leather'],
    accent: ACCENTS['santal-duo'] || ACCENTS.santal,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Strength, Passion & Surrender',
    gemstoneHistory: 'Sandalwood was carved into sacred temples and distilled into holy oils throughout ancient Asia.'
  },
  {
    slug: 'charm',
    name: 'Charm 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'Enchanting Allure',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — A captivating symphony of delicate florals and warm woods.',
    image: '/images/products/charm-duo-transparent.webp',
    hoverImage: '/images/products/charm-duo-main.webp',
    story: `Bold, mysterious and unforgettable, Charm captures confidence and individuality through a rich and captivating composition.

The refillable travel spray lets you enjoy its magnetic character wherever life takes you.`,
    closingLine: 'Captivate the room with Signature Charm.',
    notes: {
      top: ['Bergamot', 'Mandarin'],
      heart: ['Rose', 'Jasmine', 'Pear'],
      base: ['Musk', 'Cedarwood', 'Patchouli'],
    },
    allNotes: ['bergamot', 'mandarin', 'rose', 'jasmine', 'pear', 'musk', 'cedarwood', 'patchouli'],
    accent: ACCENTS['charm-duo'] || ACCENTS.charm,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Effortless Grace & Charisma',
    gemstoneHistory: 'Inspired by pink tourmaline, long believed to inspire unconditional love and charm.'
  },
  {
    slug: 'muse',
    name: 'Muse 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'Fruity Floral Elegance',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — An artistic harmony of soft blossom and warm cashmere.',
    image: '/images/products/muse-duo-transparent.webp',
    hoverImage: '/images/products/muse-duo-main.webp',
    story: `Inspired by creativity and beauty, Muse is a graceful fragrance that combines elegance with modern sophistication.

The refillable travel spray ensures your inspiration is never far away.`,
    closingLine: 'Awaken your inner artist with Signature Muse.',
    notes: {
      top: ['Fruity Notes'],
      heart: ['White Flowers', 'Heliotrope'],
      base: ['White Musk', 'Amber', 'Vanilla'],
    },
    allNotes: ['fruity notes', 'white flowers', 'heliotrope', 'white musk', 'amber', 'vanilla'],
    accent: ACCENTS['muse-duo'] || ACCENTS.muse,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Poetic, Artistic & Inspiring',
    gemstoneHistory: 'Inspired by clear quartz crystals, used by poets and artists across history to channel pure creative inspiration.'
  },
  {
    slug: 'paradiso',
    name: 'Paradisio 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'Tropical Eden',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — An intoxicating escape to sun-drenched coastal flora.',
    image: '/images/products/paradiso-duo-transparent.webp',
    hoverImage: '/images/products/paradiso-duo-main.webp',
    story: `Escape into an exotic world with Paradisio, a vibrant fragrance inspired by warmth, sunshine and endless elegance.

Complete with a refillable travel spray, this luxurious set is designed for those who embrace every adventure.`,
    closingLine: 'Escape to your private sanctuary: Signature Paradiso.',
    notes: {
      top: ['Mango', 'Bergamot'],
      heart: ['Floral Notes', 'Amber'],
      base: ['Musk', 'Sandalwood', 'Vanilla'],
    },
    allNotes: ['mango', 'bergamot', 'floral notes', 'amber', 'musk', 'sandalwood', 'vanilla'],
    accent: ACCENTS['paradiso-duo'] || ACCENTS.paradiso,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Exotic Bliss & Uninhibited Freedom',
    gemstoneHistory: 'Inspired by the vibrant fire of imperial topazes found in ancient tropical paradises.'
  },
  {
    slug: 'aura',
    name: 'Aura 100 Ml + 15 Ml + Funnel - Signature',
    tagline: 'Luminous Radiance',
    subline: '100 ML EDP + 15 ML Travel Spray + Funnel — A shimmering breeze of turquoise ocean mist and pristine blooms.',
    image: '/images/products/aura-duo-transparent.webp',
    hoverImage: '/images/products/aura-duo-main.webp',
    story: `Fresh, vibrant and effortlessly elegant, Aura surrounds you with a luminous fragrance that leaves a memorable impression.

The refillable travel spray keeps your signature scent close wherever you go.`,
    closingLine: 'Breathe in the magnetic luminescence of Signature Aura.',
    notes: {
      top: ['Passionfruit', 'Peach', 'Pear'],
      heart: ['Raspberry', 'Lily of the Valley'],
      base: ['Musk', 'Vanilla', 'Sandalwood'],
    },
    allNotes: ['passionfruit', 'peach', 'pear', 'raspberry', 'lily of the valley', 'musk', 'vanilla', 'sandalwood'],
    accent: ACCENTS['aura-duo'] || ACCENTS.aura,
    size: '100 ML + 15 ML + FUNNEL',
    personality: 'Luminous & Serene Radiance',
    gemstoneHistory: 'Inspired by the turquoise gemstone, revered across ancient civilizations as a holy talisman of peace.'
  },
  {
    slug: 'gold',
    name: 'Signature Gold',
    tagline: 'Celebration Edition • 10 Years Anniversary',
    subline: 'Harmonious dance of chaos and irresistible purity',
    image: '/images/products/gold-bottle.webp',
    hoverImage: '/images/products/gold-box.webp',
    story: `The most precious possession for one of the most powerful and admired civilizations, Gold was indispensable to the Pharaohs. Such as the sweet desert shine, which elevates and embellishes all it caresses, the fashion Gods of the ancient world dipped themselves and everything around them in yellow treasure.

The royal bouquet captures the intense richness and the enchanting luminosity of the divine metal's magical history. Signature GOLD wraps you with its warm passionate palette of luscious Osmanthus, magnolia, jasmine and vanilla, and empowers your senses in their true nature with earthly patchouli, cade, papyrus and blond tobacco.`,
    closingLine: 'Trust Gold to mold your deepest wish into an undying reality.',
    notes: {
      top: ['Luscious Osmanthus', 'Magnolia', 'Jasmine'],
      heart: ['Golden Vanilla', 'Blond Tobacco'],
      base: ['Earthly Patchouli', 'Cade Wood', 'Papyrus'],
    },
    allNotes: ['osmanthus', 'magnolia', 'jasmine', 'vanilla', 'patchouli', 'cade', 'papyrus', 'blond tobacco'],
    accent: ACCENTS.gold,
    size: '100 ML / 3.4 FL.OZ.',
    personality: 'Irresistible Purity & Royal Luminosity',
    gemstoneHistory: 'The most precious possession for one of the most powerful civilizations, Gold was indispensable to the Pharaohs who elevated themselves in yellow treasure.',
    status: 'Inactive'
  },

  // ── 3. Luxury Gift Sets (2 Complete Fragrance Ritual Coffrets) ──
  {
    slug: 'jade-set',
    name: 'Jade Set 100Ml EDP+30ml Hm+10ml EDP- Signature',
    tagline: 'The Complete Jade Ritual',
    subline: 'EDP 100 ML + HAIR MIST 30 ML + EDP 10 ML — Sacred Jade ritual set coffret.',
    image: '/images/products/gift-set-jade.webp',
    story: `Experience the complete Jade ritual with an Eau de Parfum, a delicately scented Hair Mist and a convenient travel spray.

Designed to surround you with freshness and warmth from morning until night, this elegant set celebrates balance, purity and effortless elegance.`,
    closingLine: 'Carry the enduring purity of Signature Jade with you, wherever you go.',
    notes: {
      top: ['Mediterranean Citrus (Bergamot, Lemon, Orange)'],
      heart: ['Sweet Mediterranean Fruits'],
      base: ['Amber', 'Bourbon Vanilla', 'White Musk'],
    },
    allNotes: ['mediterranean citrus', 'bergamot', 'lemon', 'orange', 'sweet mediterranean fruits', 'amber', 'bourbon vanilla', 'white musk'],
    accent: ACCENTS['jade-set'] || ACCENTS.jade,
    size: '100 ML EDP + 30 ML HAIR MIST + 10 ML EDP',
    personality: 'Complete, Enduring & Pure',
    gemstoneHistory: 'A complete Signature Jade ritual set.',
    status: 'Inactive'
  },
  {
    slug: 'amber-set',
    name: 'Amber Set 100Ml EDP+30ml Hm+10ml EDP- Signature',
    tagline: 'The Complete Amber Ritual',
    subline: 'EDP 100 ML + HAIR MIST 30 ML + EDP 10 ML — Luxury Amber coffret ritual.',
    image: '/images/products/gift-set-ambre.webp',
    story: `Indulge in the complete Ambre fragrance ritual with a luxurious Eau de Parfum, Hair Mist and travel spray.

Rich amber, balsamic warmth and smooth vanilla create a refined scent experience that lingers beautifully throughout the day.`,
    closingLine: 'Carry the warmth of Signature Amber with you, wherever you go.',
    notes: {
      top: ['Saffron', 'Bergamot', 'Warm Spices'],
      heart: ['Labdanum (Rock Rose)', 'Cypriol (Nagarmotha)', 'Geranium'],
      base: ['Natural Amber', 'Sandalwood', 'Patchouli', 'Musk'],
    },
    allNotes: ['saffron', 'bergamot', 'warm spices', 'labdanum', 'rock rose', 'cypriol', 'nagarmotha', 'geranium', 'amber', 'sandalwood', 'patchouli', 'musk'],
    accent: ACCENTS['amber-set'] || ACCENTS.amber,
    size: '100 ML EDP + 30 ML HAIR MIST + 10 ML EDP',
    personality: 'Complete, Aristocratic & Treasured',
    gemstoneHistory: 'A complete Signature Amber ritual set.',
    status: 'Inactive'
  },

  // ── 4. Femme & Homme (6 satin lined presentation coffrets) ──
  // Names and finishes read off the flacons and their coffrets. The pyramids
  // are not printed anywhere on this line, so notes stay empty until the
  // house sends them.
  {
    slug: 'femme-ivory',
    name: 'Signature Femme Ivory',
    tagline: 'The Femme Coffret',
    subline: 'Eau de parfum vaporisateur spray. Ivory flacon in a white satin lined coffret.',
    image: '/images/products/femme-ivory-bottle.webp',
    hoverImage: '/images/products/femme-ivory-coffret.webp',
    story: `An ivory flacon with the softened oval shoulders of the Femme line, finished with the gilded oval cap and the house cartouche in gold.

It arrives seated in a white coffret lined with ivory satin, the lid carrying the Signature cartouche and script in gold.`,
    closingLine: '',
    notes: { top: [], heart: [], base: [] },
    allNotes: [],
    accent: '#d2c8bd',
    size: 'EAU DE PARFUM',
    personality: '',
    gemstoneHistory: '',
    category: 'Femme & Homme',
    status: 'Active',
  },
  {
    slug: 'femme-blush',
    name: 'Signature Femme Blush',
    tagline: 'The Femme Coffret',
    subline: 'Eau de parfum vaporisateur spray. Blush flacon in a pink satin lined coffret.',
    image: '/images/products/femme-blush-bottle.webp',
    hoverImage: '/images/products/femme-blush-coffret.webp',
    story: `The Femme flacon in a pale blush finish, the gilded oval cap and the gold cartouche carried over from the ivory edition.

Its coffret is lined in pink satin, the lid stamped with the Signature cartouche and script in gold.`,
    closingLine: '',
    notes: { top: [], heart: [], base: [] },
    allNotes: [],
    accent: '#e3cfd4',
    size: 'EAU DE PARFUM',
    personality: '',
    gemstoneHistory: '',
    category: 'Femme & Homme',
    status: 'Active',
  },
  {
    slug: 'homme-silver',
    name: 'Signature Homme Silver',
    tagline: 'The Homme Coffret',
    subline: 'Eau de parfum vaporisateur spray. Silvered flacon in a grey satin lined coffret.',
    image: '/images/products/homme-silver-bottle.webp',
    hoverImage: '/images/products/homme-silver-coffret.webp',
    story: `A squared Homme flacon in a brushed silver finish that lightens towards the base, closed with the flattened gold cap.

It is presented in a coffret lined with grey satin, the cartouche and the Signature script printed in gold on the lid.`,
    closingLine: '',
    notes: { top: [], heart: [], base: [] },
    allNotes: [],
    accent: '#9ea08b',
    size: 'EAU DE PARFUM',
    personality: '',
    gemstoneHistory: '',
    category: 'Femme & Homme',
    status: 'Active',
  },
  {
    slug: 'homme-noir',
    name: 'Signature Homme Noir',
    tagline: 'The Homme Coffret',
    subline: 'Eau de parfum vaporisateur spray. Lacquered black flacon in a black satin lined coffret.',
    image: '/images/products/homme-noir-bottle.webp',
    hoverImage: '/images/products/homme-noir-coffret.webp',
    story: `The Homme flacon in deep lacquered black, the cartouche, the script and the HOMME line all struck in gold against it.

Its coffret follows the flacon, black outside and lined in black satin, the lid carrying the same gold cartouche.`,
    closingLine: '',
    notes: { top: [], heart: [], base: [] },
    allNotes: [],
    accent: '#1b1f22',
    size: 'EAU DE PARFUM',
    personality: '',
    gemstoneHistory: '',
    category: 'Femme & Homme',
    status: 'Active',
  },
  {
    slug: 'homme-limited-edition',
    name: 'Signature Homme Limited Edition',
    tagline: 'Limited Edition',
    subline: 'Eau de parfum vaporisateur spray. Amber flacon in a bronze satin lined coffret.',
    image: '/images/products/homme-limited-edition-bottle.webp',
    hoverImage: '/images/products/homme-limited-edition-coffret.webp',
    story: `The only flacon in the line to carry the words Limited Edition beneath the Signature script, graduated from deep amber at the shoulder to clear glass at the base.

It is presented in a bronze coffret lined in matching satin, the lid lettered in gold.`,
    closingLine: '',
    notes: { top: [], heart: [], base: [] },
    allNotes: [],
    accent: '#b4652f',
    size: 'EAU DE PARFUM',
    personality: '',
    gemstoneHistory: '',
    category: 'Femme & Homme',
    status: 'Active',
  },
  {
    slug: 'signature-rouge',
    name: 'Signature Rouge',
    tagline: 'The Rouge Coffret',
    subline: 'Eau de parfum vaporisateur spray. Graduated flacon in a red velvet coffret.',
    image: '/images/products/signature-rouge-bottle.webp',
    hoverImage: '/images/products/signature-rouge-coffret.webp',
    story: `A flacon graduated from black at the shoulder into a deep rose at the base, carrying the cartouche and the Signature script alone with no line name beneath them.

It is presented in a red velvet coffret lined in matching satin, the lid lettered in gold.`,
    closingLine: '',
    notes: { top: [], heart: [], base: [] },
    allNotes: [],
    accent: '#9e2871',
    size: 'EAU DE PARFUM',
    personality: '',
    gemstoneHistory: '',
    category: 'Femme & Homme',
    status: 'Active',
  },
];

export const SLUG_ALIASES: Record<string, string> = {
  // Aliases for Gemstones
  'jade-duo': 'jade',
  'diamond-duo': 'diamond',
  'amber': 'ambre',
  'amber-duo': 'ambre',
  'ambre-duo': 'ambre',
  'opal-duo': 'opal',
  'sapphire-duo': 'sapphire',
  'onyx-duo': 'onyx',

  // Aliases for Power of Scent
  'rose-duo': 'rose',
  'oud-duo': 'oud',
  'musk-duo': 'musk',
  'santal-duo': 'santal',
  'charm-duo': 'charm',
  'muse-duo': 'muse',
  'paradiso-duo': 'paradiso',
  'paradisio': 'paradiso',
  'paradisio-duo': 'paradiso',
  'aura-duo': 'aura',
  'signature-gold': 'gold',

  // Aliases for Sets
  'ambre-set': 'amber-set',
};

export function getProductBySlug(slug: string): Product | undefined {
  const direct = PRODUCTS.find((p) => p.slug === slug);
  if (direct) return direct;
  const aliased = SLUG_ALIASES[slug];
  if (aliased) {
    return PRODUCTS.find((p) => p.slug === aliased);
  }
  return undefined;
}

export const GEMSTONE_SLUGS = ['jade', 'diamond', 'ambre', 'opal', 'sapphire', 'onyx'] as const;
export const POWER_OF_SCENT_SLUGS = ['rose', 'oud', 'musk', 'santal', 'charm', 'muse', 'paradiso', 'aura'] as const;
export const FEMME_HOMME_SLUGS = [
  'femme-ivory',
  'femme-blush',
  'homme-silver',
  'homme-noir',
  'homme-limited-edition',
  'signature-rouge',
] as const;

export type ProductCategory = 'gemstones' | 'power-of-scent' | 'femme-homme' | 'gift-sets';
export type OlfactoryFamily = 'oriental-oud' | 'floral-rose' | 'fresh-citrus';

export const PRODUCT_OLFACTORY_MAP: Record<string, OlfactoryFamily[]> = {
  // Gemstones
  jade: ['fresh-citrus'],
  ambre: ['oriental-oud'],
  diamond: ['oriental-oud'],
  onyx: ['fresh-citrus'],
  sapphire: ['fresh-citrus'],
  opal: ['floral-rose'],

  // Power of Scent
  rose: ['floral-rose'],
  oud: ['oriental-oud'],
  musk: ['floral-rose'],
  santal: ['oriental-oud'],
  charm: ['floral-rose'],
  muse: ['floral-rose'],
  paradiso: ['fresh-citrus'],
  aura: ['fresh-citrus'],
  gold: ['floral-rose'],

  // Luxury Gift Sets
  'jade-set': ['fresh-citrus'],
  'amber-set': ['oriental-oud'],
};

export type ProductCardItem = {
  slug: string;
  name: string;
  tagline: string;
  sub: string;
  image: string;
  hoverImage?: string;
  notes: string;
  category: ProductCategory;
  olfactoryFamilies: OlfactoryFamily[];
};

export function getProductCategory(slug: string): ProductCategory {
  if (GEMSTONE_SLUGS.includes(slug as any)) return 'gemstones';
  if (POWER_OF_SCENT_SLUGS.includes(slug as any)) return 'power-of-scent';
  if (FEMME_HOMME_SLUGS.includes(slug as any)) return 'femme-homme';
  return 'gift-sets';
}

export function getProductCardItem(p: Product): ProductCardItem {
  const category = getProductCategory(p.slug);
  
  // Format clean display name
  let displayName = p.name.replace(/^Signature\s+/i, '').replace(/\s*-\s*Signature$/i, '').trim().toUpperCase();
  if (p.slug.endsWith('-set')) {
    const base = p.slug.replace('-set', '').toUpperCase();
    displayName = `${base} GIFT SET`;
  } else if (p.slug === 'gold') {
    displayName = 'SIGNATURE GOLD';
  } else if (category === 'femme-homme') {
    displayName = p.name.replace(/^Signature\s+/i, '').trim().toUpperCase();
  } else {
    // Eau de Parfum 100ML + 15ML sets
    const base = p.slug.toUpperCase();
    displayName = `${base} 100ML + 15ML`;
  }

  let sub = 'EAU DE PARFUM • 100 ML + 15 ML';
  if (p.slug === 'gold') {
    sub = 'CELEBRATION • 100 ML';
  } else if (category === 'gift-sets') {
    sub = 'EDP 100 ML + HAIR MIST 30 ML + EDP 10 ML';
  } else if (category === 'femme-homme') {
    sub = p.size;
  }

  const notesSummary = [
    ...(p.notes?.top || []),
    ...(p.notes?.heart || []),
    ...(p.notes?.base || []),
  ].join(', ');

  return {
    slug: p.slug,
    name: displayName,
    tagline: p.tagline,
    sub,
    image: p.image,
    hoverImage: p.hoverImage,
    notes: notesSummary,
    category,
    olfactoryFamilies: PRODUCT_OLFACTORY_MAP[p.slug] || [],
  };
}

export function getGemstoneProducts(): Product[] {
  return GEMSTONE_SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s)!).filter(Boolean);
}

export function getPowerOfScentProducts(): Product[] {
  return POWER_OF_SCENT_SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s)!).filter(Boolean);
}

export function getFemmeHommeProducts(): Product[] {
  return FEMME_HOMME_SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s)!).filter(Boolean);
}

export function getGiftSetProducts(): Product[] {
  return PRODUCTS.filter((p) => p.slug.endsWith('-set'));
}
