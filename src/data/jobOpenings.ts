export interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export const JOB_OPENINGS: JobPosition[] = [
  {
    id: 'sales-executive',
    title: 'Sales Executive',
    department: 'Sales & Marketing',
    location: 'Dubai, UAE',
    type: 'Full-time',
    description: 'We are seeking an ambitious, results-driven Sales Executive to expand our presence across premium retail partners and high-end department stores throughout the Middle East and GCC region.',
    responsibilities: [
      'Manage and nurture relationships with luxury department stores and retail partners',
      'Identify new luxury retail distribution opportunities and boutique partnerships',
      'Conduct high-level product presentations for fragrance buyers and distributors',
      'Collaborate with the marketing team to execute in-store activations and product launches',
      'Analyze monthly sales figures, planograms, and achieve quarterly regional revenue targets',
    ],
    requirements: [
      '3+ years of B2B or wholesale luxury retail experience in perfumes, cosmetics, or high luxury',
      'Proven track record of relationship management across UAE / GCC luxury retail accounts',
      'Exceptional communication, negotiation, and presentation skills',
      'Fluent in English; Arabic or French fluency is highly advantageous',
      'Passionate about haute parfumerie, gemstone aesthetics, and brand storytelling',
    ],
    benefits: [
      'Competitive tax-free basic salary plus attractive quarterly commission structure',
      'Full private medical and wellness insurance coverage',
      'Annual luxury flight allowance',
      'Generous staff product allocations and VIP discounts',
    ],
  },
  {
    id: 'ecommerce-specialist',
    title: 'E-Commerce Specialist',
    department: 'Digital',
    location: 'Dubai, UAE',
    type: 'Full-time',
    description: 'Join our digital team to oversee the growth and optimization of the global Signature by Sillage d\'Orient online boutique, enhancing the bespoke digital experience for perfume connoisseurs worldwide.',
    responsibilities: [
      'Manage day-to-day operations of the global direct-to-consumer (DTC) boutique',
      'Optimize conversion rate, checkout flow, product detail merchandising, and site speed',
      'Oversee digital inventory, launch scheduling, and promotional campaigns',
      'Collaborate with performance marketing and CRM teams for customer retention and lifetime value',
      'Monitor global analytics (Google Analytics 4, Shopify Plus / Next.js) and report key performance metrics',
    ],
    requirements: [
      '3+ years experience in managing high-growth e-commerce stores (luxury or beauty preferred)',
      'Deep understanding of UX/UI best practices for high-end boutique e-commerce',
      'Hands-on experience with modern e-commerce platforms, analytics, and CRM tools',
      'Analytical mindset with strong problem-solving and project coordination skills',
      'Strong eye for visual aesthetics, typographic precision, and brand identity',
    ],
    benefits: [
      'Competitive salary package based on experience',
      'Flexible hybrid work options',
      'Comprehensive health coverage',
      'Professional training budget and career growth opportunities',
    ],
  },
  {
    id: 'retail-store-associate',
    title: 'Retail Store Associate',
    department: 'Boutique Operations',
    location: 'Dubai, UAE',
    type: 'Full-time',
    description: 'Act as the ultimate brand ambassador in our flagship boutique, delivering an unforgettable, personalized olfactory journey to discerning fragrance collectors and VIP clientele.',
    responsibilities: [
      'Welcome clients with exceptional hospitality and provide bespoke fragrance consultations',
      'Guide clients through our gemstone fragrance collections and master perfumer heritage',
      'Maintain pristine boutique visual merchandising standards in accordance with brand guidelines',
      'Achieve individual and boutique sales targets while building loyal client relationships',
      'Handle POS transactions, gift wrapping ceremonies, and concierge inquiries',
    ],
    requirements: [
      '2+ years experience in luxury retail, niche fragrance, high jewelry, or premium hospitality',
      'Passionate about perfume notes, olfactory families, and luxury storytelling',
      'Polished presentation, impeccable manners, and high emotional intelligence',
      'Fluency in English; Arabic, Russian, or French is a strong advantage',
      'Flexible to work retail hours and weekends',
    ],
    benefits: [
      'Attractive basic salary plus individual sales commission and boutique bonuses',
      'Private medical insurance and visa sponsorship',
      'Annual flight allowance',
      'Boutique uniforms and fragrance allocations',
    ],
  },
  {
    id: 'perfume-brand-ambassador',
    title: 'Perfume Brand Ambassador',
    department: 'Boutique Operations',
    location: 'Paris, France',
    type: 'Full-time',
    description: 'Represent Signature by Sillage d\'Orient in our Parisian retail partnerships and exclusive pop-up experiences, inspiring clients with our story of French craftsmanship and gemstone inspiration.',
    responsibilities: [
      'Conduct interactive olfactive discovery sessions for international fragrance enthusiasts',
      'Represent the house at prestigious beauty trade shows, trunk shows, and VIP private events',
      'Educate department store beauty advisors on brand heritage, note profiles, and flacon art',
      'Gather direct customer feedback and market intelligence to inform product development',
      'Ensure impeccable brand positioning across all client touchpoints',
    ],
    requirements: [
      '2+ years of experience in niche perfumery or high-end cosmetics in Paris or Europe',
      'In-depth knowledge of French haute parfumerie and artisanal blending techniques',
      'Fluency in French and English; third language is a plus',
      'Charming personality with strong interpersonal and storytelling abilities',
      'Willingness to travel periodically for key regional events',
    ],
    benefits: [
      'Competitive European salary package with performance incentives',
      'Comprehensive French health insurance and transit benefits',
      'Generous quarterly perfume gifts and employee discounts',
      'Opportunity to represent a growing international luxury house',
    ],
  },
];

export function getJobById(id: string): JobPosition | undefined {
  return JOB_OPENINGS.find((j) => j.id === id);
}
