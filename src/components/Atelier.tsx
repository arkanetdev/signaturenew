import type { Product } from '@/data/products';

// Exact & semantic note aliases mapping every catalog note to its closest botanical (notes.webp 4x4) or accord (accords.webp 4x3) photo.
const NOTE_TO_BOTANICAL: Record<string, number> = {
  bergamot: 0,
  'mediterranean citrus': 0,
  lemon: 1,
  orange: 2,
  mandarin: 2,
  grapefruit: 3,
  rose: 4,
  geranium: 4,
  jasmine: 5,
  magnolia: 5,
  lavender: 6,
  sage: 6,
  mate: 6,
  'orange blossom': 7,
  oud: 8,
  agarwood: 8,
  sandalwood: 9,
  vanilla: 10,
  amber: 11,
  ambergris: 11,
  'pink pepper': 12,
  cardamom: 13,
  nutmeg: 13,
  spices: 13,
  'warm spices': 13,
  patchouli: 14,
  frankincense: 15,
  incense: 15,
  benzoin: 15,
};

const NOTE_TO_ACCORD: Record<string, number> = {
  'fruity notes': 0,
  'sweet mediterranean fruits': 0,
  apple: 0,
  pear: 0,
  pineapple: 0,
  mango: 0,
  passionfruit: 0,
  saffron: 1,
  labdanum: 2,
  'rock rose': 2,
  'juniper berries': 3,
  leather: 4,
  'blond tobacco': 4,
  patchouli: 5,
  lily: 6,
  'lily of the valley': 6,
  iris: 6,
  violet: 6,
  heliotrope: 6,
  papyrus: 7,
  cypriol: 7,
  nagarmotha: 7,
  'white flowers': 8,
  'floral notes': 8,
  osmanthus: 8,
  peach: 9,
  raspberry: 10,
  cedarwood: 11,
  'guaiac wood': 11,
  'cade wood': 11,
  birch: 11,
};

function resolveNoteImage(note: string): { sheet: 'botanical' | 'accord' | null; index: number } {
  const name = note.toLowerCase().trim();

  // Direct exact or suffix match in botanicals
  for (const [key, idx] of Object.entries(NOTE_TO_BOTANICAL)) {
    if (name === key || name.endsWith(' ' + key) || name.includes(key)) {
      return { sheet: 'botanical', index: idx };
    }
  }
  // Direct exact or substring match in accords
  for (const [key, idx] of Object.entries(NOTE_TO_ACCORD)) {
    if (name === key || name.endsWith(' ' + key) || name.includes(key)) {
      return { sheet: 'accord', index: idx };
    }
  }
  return { sheet: null, index: -1 };
}

function noteFallbackLabel(note: string) {
  return note
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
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
                const { sheet, index: photo } = resolveNoteImage(note);
                const isMuskOrPowdery = /musk|powdery/i.test(note);
                return (
                  <li key={note}>
                    {sheet ? (
                      <span
                        aria-hidden="true"
                        style={{
                          ...(sheet === 'accord'
                            ? {
                                backgroundImage: 'url(/images/maison/accords.webp)',
                                backgroundSize: '400% 300%',
                              }
                            : {}),
                          backgroundPosition:
                            ((photo % 4) * 100) / 3 +
                            '% ' +
                            (Math.floor(photo / 4) * 100) / (sheet === 'botanical' ? 3 : 2) +
                            '%',
                        }}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        style={{
                          backgroundImage: 'none',
                          background: isMuskOrPowdery
                            ? 'radial-gradient(circle at 32% 28%, #ffffff 0%, #f1ece4 55%, #ddd4c6 100%)'
                            : 'radial-gradient(circle at 32% 28%, #faf7f2 0%, #ece5d9 100%)',
                          border: '1px solid rgba(58, 53, 48, 0.16)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '10px',
                          letterSpacing: '0.12em',
                          color: '#6b6052',
                          fontFamily: 'Jost, sans-serif',
                        }}
                      >
                        {noteFallbackLabel(note)}
                      </span>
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
