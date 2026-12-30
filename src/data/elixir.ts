// Exact product handles from Elixir Beauty's Signature catalogue.
const listings: Record<string, string> = {
  jade: 'https://www.elixirbeauty.com/products/signature-jade-100-ml-15ml-funnel-signature',
  diamond: 'https://www.elixirbeauty.com/products/signature-diamond-100-ml-15-ml-funnel-signature',
  ambre: 'https://www.elixirbeauty.com/products/signature-ambre-100-ml-15-ml-funnel-signature',
  opal: 'https://www.elixirbeauty.com/products/signature-opal-100-ml-15-ml-funnel-signature',
  sapphire: 'https://www.elixirbeauty.com/products/signature-sapphire-100-ml-15-ml-funnel-signature',
  charm: 'https://www.elixirbeauty.com/products/signature-charm-100-ml-15-ml-funnel-signature',
  paradiso: 'https://www.elixirbeauty.com/products/signature-paradiso-100-ml-15-ml-funnel-signature',
  aura: 'https://www.elixirbeauty.com/products/signature-aura-100-ml-15-ml-funnel-signature',
  rose: 'https://www.elixirbeauty.com/products/signature-rose-100-ml-15-ml-funnel-signature',
  oud: 'https://www.elixirbeauty.com/products/signature-oud-100-ml-15-ml-funnel-signature',
  onyx: 'https://www.elixirbeauty.com/products/signature-onyx-100ml-15-ml-funnel-signature',
  santal: 'https://www.elixirbeauty.com/products/signature-santal-100-ml-15-ml-funnel-signature',
  muse: 'https://www.elixirbeauty.com/products/signature-muse-100-ml-15-ml-funnel-signature',
  musk: 'https://www.elixirbeauty.com/products/signature-musk-100-ml-15-ml-funnel-signature',
  celi: 'https://www.elixirbeauty.com/products/signature-celi-100-ml-15-ml-signature',
};
export const boutiqueUrl = 'https://www.elixirbeauty.com/pages/contact';
export const elixirUrl = (slug: string) => listings[slug];
export const enquiry = (name: string) =>
  'mailto:concierge@sillagedorient.com?subject=' +
  encodeURIComponent('Signature · ' + name + ' availability');
