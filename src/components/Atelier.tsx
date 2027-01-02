import type { Product } from '@/data/products';

// Row order in the four-by-four botanical contact sheet.
const botanicals = [
  'bergamot',
  'lemon',
  'orange',
  'grapefruit',
  'rose',
  'jasmine',
  'lavender',
  'orange blossom',
  'oud',
  'sandalwood',
  'vanilla',
  'amber',
  'pink pepper',
  'cardamom',
  'patchouli',
  'frankincense',
];
const accords = [
  'fruity notes',
  'saffron',
  'labdanum',
  'juniper berries',
  'leather',
  'patchouli',
  'lily',
  'papyrus',
  'white flowers',
  'peach',
  'raspberry',
  'cedarwood',
];
function notePhoto(note: string) {
  const name = note.toLowerCase().trim();
  if (name.includes('orange blossom')) return 7;
  return botanicals.findIndex((key) => name === key || name.endsWith(' ' + key));
}

export function Notes({ p }: { p: Product }) {
  return (
    <section className="scent-layers" aria-label="Fragrance pyramid">
      {(['top', 'heart', 'base'] as const).map((stage, index) => {
        const notes = p.notes?.[stage];
        if (!notes?.length) return null;
        return (
          <div key={stage} className="scent-row">
            <div className="scent-tier">
              <svg width="30" height="26" viewBox="0 0 30 26" fill="currentColor" aria-hidden="true">
                {['M15 0L20 8H10Z', 'M9 10H21L25 17H5Z', 'M4 19H26L30 26H0Z'].map((d, i) => (
                  <path key={d} d={d} opacity={index === i ? 1 : 0.17} />
                ))}
              </svg>
              {stage} notes
            </div>
            <ul>
              {notes.map((note) => {
                const botanical = notePhoto(note);
                const photo = botanical >= 0 ? botanical : accords.indexOf(note.toLowerCase());
                return (
                  <li key={note}>
                    {photo >= 0 && (
                      <span
                        aria-hidden="true"
                        style={{
                          ...(botanical < 0
                            ? {
                                backgroundImage: 'url(/images/maison/accords.webp)',
                                backgroundSize: '400% 300%',
                              }
                            : {}),
                          backgroundPosition:
                            ((photo % 4) * 100) / 3 +
                            '% ' +
                            (Math.floor(photo / 4) * 100) / (botanical >= 0 ? 3 : 2) +
                            '%',
                        }}
                      />
                    )}
                    {note}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
