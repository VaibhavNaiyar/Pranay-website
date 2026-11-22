/**
 * Image slots.
 *
 * Every photograph on the page is declared here. A slot with no `src`
 * renders a designed placeholder at the same aspect ratio, so the layout
 * is correct either way and nothing shifts when a picture is swapped in.
 *
 * TO REPLACE A PHOTO
 *   1. drop the file into  public/images/
 *   2. point `src` at it
 * Nothing else changes.
 *
 * NOTE ON THE CURRENT IMAGES
 * These were lifted from the Squarespace template screenshots, so they are
 * Squarespace's licensed stock. Fine for the pitch mockup; they must be
 * replaced with Lotus's own factory photography before the site goes live.
 * `note` on each slot is the brief for that replacement shot.
 */

export type Tint = 'paper' | 'tan' | 'rust' | 'dark';

export type Slot = {
  /** '/images/…' — omit for a placeholder */
  src?: string;
  alt: string;
  /** the shot that belongs here, for the photographer */
  note: string;
  tint?: Tint;
  /** knit pattern used as placeholder texture */
  pattern?: string;
};

export const media = {
  hero: {
    src: '/images/hero.jpg',
    alt: 'The knitting floor at Lotus Clothing Co., Ludhiana',
    note: 'Wide shot of the knitting hall, machines in a row, natural light',
    tint: 'dark',
    pattern: 'p-hero',
  },

  manifesto: {
    src: '/images/manifesto.jpg',
    alt: 'Finished knitted cloth, close up',
    note: 'Macro of finished cloth, surface and drape',
    tint: 'dark',
    pattern: 'p-fleece',
  },

  dyehouse: {
    src: '/images/dyehouse.jpg',
    alt: 'Soft-flow dyeing at the Ludhiana facility',
    note: 'Dyehouse, operator with cloth coming off the machine',
    tint: 'paper',
    pattern: 'p-lycra',
  },

  closing: {
    src: '/images/closing.jpg',
    alt: 'Finished rolls in the fabric store',
    note: 'Inspection table, cloth, light, hands',
    tint: 'dark',
    pattern: 'p-interlock',
  },

  gallery: [
    { src: '/images/gal2.jpg', alt: 'Buyers reviewing cloth on the floor', note: 'Buyers reviewing cloth', tint: 'paper', pattern: 'p-sinker' },
    { src: '/images/gal3.jpg', alt: 'Cutting and sampling bench', note: 'Sampling bench', tint: 'paper', pattern: 'p-matty' },
    { src: '/images/gal4.jpg', alt: 'The team at a circular knitting machine', note: 'Team at the knitting machine', tint: 'paper', pattern: 'p-honeycomb' },
    { src: '/images/gal1.jpg', alt: 'Indigo dye block in the colour lab', note: 'Colour lab, dye and shade cards', tint: 'tan', pattern: 'p-dryfit' },
  ],
} satisfies Record<string, Slot | Slot[]>;

/* Constructions no longer carry a photograph: see components/ui/KnitSwatch.
   Free stock has no pictures of specific knit constructions, and a
   mismatched photo undermines the spec beside it. */
