// Editorial wear suggestions, distinct from product specifications or measured performance.
export const wardrobe: Record<string, [string, string, string]> = {
  jade: ['Bright', 'Spring', 'Everyday'],
  diamond: ['Bold', 'Winter', 'Evening'],
  ambre: ['Warm', 'Autumn', 'Evening'],
  opal: ['Soft', 'Spring', 'Celebrations'],
  sapphire: ['Bold', 'Autumn', 'Celebrations'],
  onyx: ['Bright', 'Summer', 'Weekends'],
  rose: ['Warm', 'Spring', 'Celebrations'],
  oud: ['Bold', 'Winter', 'Evening'],
  musk: ['Soft', 'Winter', 'Everyday'],
  santal: ['Warm', 'Autumn', 'Everyday'],
  charm: ['Bright', 'Spring', 'Weekends'],
  muse: ['Soft', 'Autumn', 'Weekends'],
  paradiso: ['Warm', 'Summer', 'Celebrations'],
  aura: ['Bright', 'Summer', 'Everyday'],
};
export const stones = ['jade', 'diamond', 'ambre', 'opal', 'sapphire', 'onyx'];
export const whatsapp = (message: string) =>
  'https://wa.me/971567117700?text=' + encodeURIComponent(message);
