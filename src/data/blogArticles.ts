export interface ArticleData {
  slug: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  heroImage: string;
  quote: string;
  contentHtml?: string;
  conclusion?: string;
  tags?: string[];
  sections: {
    number: string;
    heading: string;
    body: string;
  }[];
  whatYouWillLearn?: {
    title: string;
    description: string;
  }[];
  prevArticle?: { slug: string; title: string; image: string };
  nextArticle?: { slug: string; title: string; image: string };
}

export const ALL_ARTICLES_DATA: Record<string, ArticleData> = {
  'art-of-choosing-signature-scent': {
    slug: 'art-of-choosing-signature-scent',
    category: 'Fragrance Guide',
    date: 'August 14, 2024',
    author: "Sillage D'Orient",
    readTime: '5 min read',
    title: 'The Art of Choosing Your Signature Scent',
    excerpt:
      'Budgeting & selecting your personal scent is the cornerstone of luxury elegance in 2024. Whether you’re looking to curate your collection or achieve specific olfactory goals, this ultimate guide provides you with the tools and strategies needed.',
    image: '/roseimage.webp',
    heroImage: '/roseimage.webp',
    quote: 'A great fragrance is the finishing touch to an unforgettable presence.',
    tags: ["Signature by Sillage d'Orient", "The Signature Collection", "French Art of Perfume", "Precious Gemstone Fragrances", "Signature Jade", "Signature Amber"],
    sections: [
      {
        number: '01',
        heading: 'Understand Your Olfactory Preferences',
        body: 'Budgeting your fragrance profile starts with understanding the main scent families — floral, oriental, woody, fresh, and citrus. Each has a distinct character that evokes a different mood, setting, and emotion.',
      },
      {
        number: '02',
        heading: 'Test and Take Your Time',
        body: 'Always test a fragrance on your skin and give it time to evolve throughout the day. What you smell in the initial top notes is not always what you’ll experience as the warm heart and dry-down base notes mature.',
      },
      {
        number: '03',
        heading: 'Match Scent with Lifestyle & Occasion',
        body: 'Your signature scent should complement your lifestyle and the moments you live in. Light and fresh notes work beautifully for daytime and workspace settings, while warm, resinous, and intense scents shine during evening galas.',
      },
    ],
    whatYouWillLearn: [
      {
        title: 'Why Scent Selection Matters More Than Ever:',
        description: 'Understand the importance of choosing notes that align with your personal energy and modern lifestyle.',
      },
      {
        title: 'Steps to Building a Realistic Fragrance Wardrobe:',
        description: 'Learn the step-by-step process for creating a balanced scent collection for work, leisure, and formal evenings.',
      },
      {
        title: 'Tracking Longevity and Sillage Performance:',
        description: 'Discover the best practices for monitoring how scents evolve on skin chemistry and staying alluring all day.',
      },
      {
        title: 'Adapting Scents to Climate and Seasonal Changes:',
        description: 'Get tips on adjusting your fragrance selection to account for humidity, winter chill, and warm summer breezes.',
      },
      {
        title: 'Curating Essential Perfume Layering Notes:',
        description: 'Explore how combining hair mists and body elixirs can simplify your ritual and elevate your scent presence.',
      },
    ],
    prevArticle: {
      slug: 'beauty-of-natural-ingredients-in-perfumery',
      title: 'The Beauty of Natural Ingredients in Perfumery',
      image: '/Signature/diamond-bottle-main.webp',
    },
    nextArticle: {
      slug: 'how-to-make-your-fragrance-last-all-day',
      title: 'How to Make Your Fragrance Last All Day',
      image: '/Signature/aura-travel-refill-studio.webp',
    },
  },
  'beauty-of-natural-ingredients-in-perfumery': {
    slug: 'beauty-of-natural-ingredients-in-perfumery',
    category: 'Ingredients',
    date: 'August 12, 2024',
    author: "Sillage D'Orient",
    readTime: '4 min read',
    title: 'The Beauty of Natural Ingredients in Perfumery',
    excerpt:
      'Explore the finest natural ingredients used in high luxury fragrances. Nature provides the raw palette, while master perfumers paint the soul through meticulous extraction methods.',
    image: '/Signature/diamond-bottle-main.webp',
    heroImage: '/Signature/diamond-bottle-main.webp',
    quote: 'Nature provides the palette; the perfumer paints the soul.',
    tags: ["Signature by Sillage d'Orient", "The Power of Scent", "French Haute Parfumerie", "Precious Gemstone Fragrances", "Signature Diamond", "Signature Opal"],
    contentHtml: `<h2>Pristine Natural Botanical Extracts</h2>
<p>At Sillage d’Orient, every flacon is a homage to the earth’s most precious botanicals, rare resins, and sacred essences gathered across continents.</p>

<h3>What You'll Learn:</h3>
<ul>
  <li><strong>Why Botanical Origins Matter:</strong> Understand the distinct richness and depth that pure natural extracts bring compared to synthetic substitutes.</li>
  <li><strong>Mastering the Extraction Ritual:</strong> Learn how steam distillation, cold expression, and enfleurage preserve delicate floral oils.</li>
  <li><strong>Sourcing Ethics & Sustainability:</strong> Discover how responsible harvesting protects ancient ecosystems while securing rare perfumery harvests.</li>
</ul>

<h2>Artisanal Extraction Techniques</h2>
<p>From wild Assam Oud harvested deep in Asian forests to cold-pressed Calabrian Bergamot and hand-picked Bulgarian Rose petals, natural raw ingredients impart living depth.</p>

<h2>French Parfumerie Mastery</h2>
<p>Our master perfumers in Grasse and Paris balance these precious raw materials with centuries of French artisanal expertise.</p>`,
    sections: [
      {
        number: '01',
        heading: 'Pristine Natural Botanical Extracts',
        body: 'At Sillage d’Orient, every flacon is a homage to the earth’s most precious botanicals, rare resins, and sacred essences gathered across continents.',
      },
      {
        number: '02',
        heading: 'Artisanal Extraction Techniques',
        body: 'From wild Assam Oud harvested deep in Asian forests to cold-pressed Calabrian Bergamot and hand-picked Bulgarian Rose petals, natural raw ingredients impart living depth.',
      },
      {
        number: '03',
        heading: 'French Parfumerie Mastery',
        body: 'Our master perfumers in Grasse and Paris balance these precious raw materials with centuries of French artisanal expertise.',
      },
    ],
    whatYouWillLearn: [
      {
        title: 'Why Botanical Origins Matter:',
        description: 'Understand the distinct richness and depth that pure natural extracts bring compared to synthetic substitutes.',
      },
      {
        title: 'Mastering the Extraction Ritual:',
        description: 'Learn how steam distillation, cold expression, and enfleurage preserve delicate floral oils.',
      },
      {
        title: 'Sourcing Ethics & Sustainability:',
        description: 'Discover how responsible harvesting protects ancient ecosystems while securing rare perfumery harvests.',
      },
    ],
    prevArticle: {
      slug: 'art-of-choosing-signature-scent',
      title: 'The Art of Choosing Your Signature Scent',
      image: '/roseimage.webp',
    },
    nextArticle: {
      slug: 'how-to-make-your-fragrance-last-all-day',
      title: 'How to Make Your Fragrance Last All Day',
      image: '/Signature/aura-travel-refill-studio.webp',
    },
  },
  'how-to-make-your-fragrance-last-all-day': {
    slug: 'how-to-make-your-fragrance-last-all-day',
    category: 'Fragrance Tips',
    date: 'July 30, 2024',
    author: "Sillage D'Orient",
    readTime: '3 min read',
    title: 'How to Make Your Fragrance Last All Day',
    excerpt:
      'Simple yet effective techniques to ensure your perfume lingers effortlessly from morning meetings to late evening dinners.',
    image: '/Signature/aura-travel-refill-studio.webp',
    heroImage: '/Signature/aura-travel-refill-studio.webp',
    quote: 'Apply perfume to pulse points where warmth unlocks every precious note.',
    tags: ["Signature by Sillage d'Orient", "Signature Hair Mists", "Refillable Travel Spray", "The Power of Scent", "French Art of Perfume"],
    sections: [
      {
        number: '01',
        heading: 'Focus on Warmth Pulse Points',
        body: 'Always apply your fragrance to key pulse points — behind ears, base of neck, inside elbows, and wrists — where body heat naturally projects scent.',
      },
      {
        number: '02',
        heading: 'Hydrate & Veil Scent Layers',
        body: 'Layering your fragrance with matching hair mists or body elixirs creates an invisible moisture barrier that locks in aromatic oils all day.',
      },
      {
        number: '03',
        heading: 'Protect Flacons from Thermal Heat',
        body: 'Keep your flacons stored away from direct sunlight and humidity to preserve delicate fragrance top notes intact for years.',
      },
    ],
    whatYouWillLearn: [
      {
        title: 'Optimizing Application Points:',
        description: 'Discover the exact high-heat points on the body that maximize projection without over-application.',
      },
      {
        title: 'Hydration & Scent Fixation:',
        description: 'Learn how well-hydrated skin binds perfume molecules for up to twice the standard wear time.',
      },
      {
        title: 'Proper Storage Standards:',
        description: 'Avoid common degradation factors like heat, light, and humidity to keep your flacons pristine.',
      },
    ],
    prevArticle: {
      slug: 'beauty-of-natural-ingredients-in-perfumery',
      title: 'The Beauty of Natural Ingredients in Perfumery',
      image: '/Signature/diamond-bottle-main.webp',
    },
    nextArticle: {
      slug: 'behind-the-craft-our-perfume-making-process',
      title: 'Behind the Craft: Our Perfume Making Process',
      image: '/Signature/santal-black-bottle-main.webp',
    },
  },
  'behind-the-craft-our-perfume-making-process': {
    slug: 'behind-the-craft-our-perfume-making-process',
    category: 'Behind The Scene',
    date: 'July 20, 2024',
    author: "Sillage D'Orient",
    readTime: '6 min read',
    title: 'Behind the Craft: Our Perfume Making Process',
    excerpt:
      'A rare glimpse into the meticulous process of crafting exceptional Signature flacons with passion, precision, and hand-finished artistry.',
    image: '/Signature/santal-black-bottle-main.webp',
    heroImage: '/Signature/santal-black-bottle-main.webp',
    quote: 'Craftsmanship is patience transformed into liquid gold.',
    tags: ["Signature by Sillage d'Orient", "The Signature Collection", "French Haute Parfumerie", "Precious Gemstone Fragrances", "Signature Gold", "Signature Santal"],
    sections: [
      {
        number: '01',
        heading: 'Sacred Gemstone Design Concept',
        body: 'Creating a Signature flacon begins long before the first drop of perfume is bottled. It starts with the timeless symbolism of ancient gemstones.',
      },
      {
        number: '02',
        heading: 'Artisanal French Glassmaking',
        body: 'Each lacquered glass bottle is hand-inspected in France, ensuring flawless symmetry, crystal clarity, and gold-embellished caps.',
      },
      {
        number: '03',
        heading: 'Patient Maceration Ritual',
        body: 'Our maceration process allows rare oils to mature together over weeks, reaching harmonious balance and depth before bottling.',
      },
    ],
    whatYouWillLearn: [
      {
        title: 'The Design Journey:',
        description: 'See how gemstone heritage inspires the geometric contours of every Signature flacon.',
      },
      {
        title: 'Maceration & Aging Techniques:',
        description: 'Understand why patient cold maceration is essential for liquid gold stability.',
      },
      {
        title: 'Quality Inspection Standards:',
        description: 'Explore the rigorous criteria every bottle must pass before reaching perfume connoisseurs worldwide.',
      },
    ],
    prevArticle: {
      slug: 'how-to-make-your-fragrance-last-all-day',
      title: 'How to Make Your Fragrance Last All Day',
      image: '/Signature/aura-travel-refill-studio.webp',
    },
    nextArticle: {
      slug: 'mastering-the-art-of-scent-layering',
      title: 'Mastering the Art of Scent Layering',
      image: '/Signature/sapphire-bottle-main.webp',
    },
  },
  'mastering-the-art-of-scent-layering': {
    slug: 'mastering-the-art-of-scent-layering',
    category: 'Layering Guide',
    date: 'July 10, 2024',
    author: "Sillage D'Orient",
    readTime: '5 min read',
    title: 'Mastering the Art of Scent Layering',
    excerpt:
      'Discover how to seamlessly combine complementary notes, hair mists, and body elixirs to create a unique bespoke fragrance identity.',
    image: '/Signature/sapphire-bottle-main.webp',
    heroImage: '/Signature/sapphire-bottle-main.webp',
    quote: 'Layering fragrance is like painting with invisible light; every layer reveals a new facet of your personality.',
    tags: ["Signature by Sillage d'Orient", "The Power of Scent", "Signature Rose", "Signature Oud", "Signature Musk", "Signature Hair Mists"],
    sections: [
      {
        number: '01',
        heading: 'Start with a Rich Hydrating Base',
        body: 'Begin your layering ritual after bathing with a subtle, unperfumed or lightly scented body lotion. Hydrated skin acts as a sponge, retaining aromatic oils far longer.',
      },
      {
        number: '02',
        heading: 'Combine Complementary Olfactory Notes',
        body: 'Pair contrasting yet harmonious accords — such as a warm vanilla amber base with a bright Calabrian bergamot top note — to unlock custom sillage.',
      },
      {
        number: '03',
        heading: 'Incorporate Hair Mists & Body Elixirs',
        body: 'Complete your ritual by applying dedicated hair mists and body elixirs to diffuse your signature trail naturally as you move throughout the day.',
      },
    ],
    whatYouWillLearn: [
      {
        title: 'Building Layering Accords:',
        description: 'Understand which top, heart, and base notes pair together naturally without clashing.',
      },
      {
        title: 'Formulating Bespoke Scents:',
        description: 'Learn the principles of creating your personal signature blend for any luxury occasion.',
      },
      {
        title: 'Extending Wear Through Moisture:',
        description: 'Discover how body oils and hair mists lock in fragrance molecules for 12+ hours.',
      },
    ],
    prevArticle: {
      slug: 'behind-the-craft-our-perfume-making-process',
      title: 'Behind the Craft: Our Perfume Making Process',
      image: '/Signature/santal-black-bottle-main.webp',
    },
    nextArticle: {
      slug: 'art-of-choosing-signature-scent',
      title: 'The Art of Choosing Your Signature Scent',
      image: '/roseimage.webp',
    },
  },
};

export function getArticleBySlug(slug: string): ArticleData | undefined {
  return ALL_ARTICLES_DATA[slug];
}

/**
 * Returns formatted HTML content for an article, falling back to sections + whatYouWillLearn
 */
export function getArticleContentHtml(article: Partial<ArticleData>): string {
  if (article.contentHtml && article.contentHtml.trim()) {
    return article.contentHtml;
  }

  const parts: string[] = [];

  // Lead Section / Section 1
  if (article.sections && article.sections.length > 0) {
    const s0 = article.sections[0];
    if (s0.heading) parts.push(`<h2>${s0.heading}</h2>`);
    if (s0.body) parts.push(`<p>${s0.body}</p>`);
  }

  // Key Takeaways ("What You'll Learn")
  if (article.whatYouWillLearn && article.whatYouWillLearn.length > 0) {
    parts.push(`<h3>What You'll Learn:</h3>`);
    parts.push(`<ul>`);
    article.whatYouWillLearn.forEach((item) => {
      parts.push(`  <li><strong>${item.title}</strong> ${item.description}</li>`);
    });
    parts.push(`</ul>`);
  }

  // Remaining Sections
  if (article.sections && article.sections.length > 1) {
    article.sections.slice(1).forEach((sec) => {
      if (sec.heading) parts.push(`<h2>${sec.heading}</h2>`);
      if (sec.body) parts.push(`<p>${sec.body}</p>`);
    });
  }

  return parts.join('\n\n');
}


