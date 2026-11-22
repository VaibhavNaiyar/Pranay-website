/**
 * Every piece of client-facing copy and data lives here.
 *
 * To change what the site says, edit this file only. No component holds copy.
 *
 * Editorial rules:
 *   · Title Case for short headings and labels that name a thing.
 *     Sentence case for full sentences and questions.
 *   · No em dashes.
 *   · Section order, anchor ids and nav labels live in lib/sections.ts.
 *   · ONE HOME PER FACT. Each block below is marked with the claim it owns.
 *     If the same point is needed elsewhere, say something different instead
 *     or move it. Restating is what makes a page feel padded.
 *   · The business is NOT dated to a founding year. It runs on three
 *     generations of family experience, so "30+ years" is the only age claim.
 */

export const site = {
  name: 'Lotus Clothing Co.',
  tagline: 'Dyed Knitted Fabrics',
  mark: 'L',
  city: 'Ludhiana',
  region: 'Punjab',
  country: 'India',
  phone: '+91 62395 44175',
  phoneHref: 'tel:+916239544175',
  whatsapp: 'https://wa.me/916239544175',
  email: 'info@lotusclothingco.com',
  emailHref: 'mailto:info@lotusclothingco.com',
  replyWindow: 'one business day',
  description:
    'Dyed knitted fabric manufacturer in Ludhiana, Punjab. Cotton, polyester cotton and polyester knits from 140 to 320 GSM for garment makers, exporters and buying houses.',
  footerBlurb:
    'Fabric dyeing and knitted fabric manufacture in Ludhiana, India, supplying garment manufacturers and exporters.',
} as const;

/** OWNS: the process list and the GSM range. Nothing else restates them. */
export const hero = {
  sub: 'Knitted, dyed, compacted and inspected under one roof in Ludhiana. Cotton, polyester cotton and polyester constructions from 140 to 320 GSM, built to your specification.',
} as const;

/** OWNS: the shade promise. The thesis of the page. */
export const statement =
  'The shade you approve is the shade that ships. We control every stage in our own facility, so colour stays consistent lot after lot, and any problem is ours to fix.';

/** OWNS: how cloth is judged. Deliberately not a second process list. */
export const manifesto =
  'Cloth is judged by hand before it is judged by numbers. We knit for weight, finish for handle, and check both before a roll leaves the floor.';

/* ── fabric taxonomy ────────────────────────────────────── */

export type FamilyId = 'cotton' | 'pc' | 'poly';

/**
 * The three families. The cards that described them were removed: the
 * filter chips on the constructions list already carry that grouping, so
 * this now only supplies the footer's range links.
 */
export type Family = { id: FamilyId; title: string };

export const families: Family[] = [
  { id: 'cotton', title: 'Cotton Fabrics' },
  { id: 'pc', title: 'Polyester Cotton Fabrics' },
  { id: 'poly', title: 'Polyester Fabrics' },
];

export const familyLabel: Record<FamilyId, string> = {
  cotton: 'Cotton',
  pc: 'Polyester Cotton',
  poly: 'Polyester',
};

export type Construction = {
  id: string;
  family: FamilyId;
  name: string;
  gsm: string;
  yarn: string;
  use: string;
  /** OWNS: what this specific cloth is for. Kept off the card face so the
      face stays a spec; screen readers get it as the card's description. */
  blurb: string;
  /** id of the <pattern> in KnitPatterns, drawn on the card until it has a photo */
  pattern: string;
  /**
   * A photograph of the cloth for the middle of the card, e.g.
   * '/images/fabrics/single-jersey.jpg' (portrait or square, at least 600px
   * wide). Cards without one show the knit drawing instead.
   */
  photo?: string;
};

/**
 * Every card's photo lives at /images/fabrics/<id>.jpg (720×720). They are
 * Unsplash photos (free for commercial use; see SOURCES.txt beside them):
 * swap any one for a photo of your own cloth under the same name.
 */
const withPhoto = (c: Construction): Construction => ({ ...c, photo: `/images/fabrics/${c.id}.jpg` });

export const constructions: Construction[] = ([
  { id: 'single-jersey', family: 'cotton', name: 'Cotton Single Jersey', gsm: '140–220 gsm', yarn: 'Combed cotton', use: 'T-shirts, innerwear', blurb: 'The workhorse. Smooth face, soft hand, and the base cloth behind most tees and innerwear we ship.', pattern: 'p-jersey' },
  { id: 'cotton-lycra', family: 'cotton', name: 'Cotton Lycra', gsm: '180–240 gsm', yarn: 'Cotton + elastane', use: 'Fitted tees, leggings', blurb: 'Combed cotton with elastane for recovery, so it holds shape through wear and wash on fitted styles.', pattern: 'p-lycra' },
  { id: 'interlock', family: 'cotton', name: 'Cotton Interlock', gsm: '180–260 gsm', yarn: 'Combed cotton', use: 'Polos, kidswear', blurb: 'Double-knit, so it is thicker, more stable and more opaque than jersey at the same count.', pattern: 'p-interlock' },
  { id: 'pc-sinker', family: 'pc', name: 'Polyester Cotton Sinker', gsm: '150–200 gsm', yarn: 'Polyester / cotton blend', use: 'Tees, uniforms', blurb: 'A blended jersey that resists creasing and holds colour. The usual choice for uniform programmes.', pattern: 'p-sinker' },
  { id: 'pc-matty', family: 'pc', name: 'Polyester Cotton Matty', gsm: '180–220 gsm', yarn: 'Polyester / cotton blend', use: 'Polo shirts, corporate', blurb: 'Textured basket surface with structure in the cloth. The classic polo and corporate-wear fabric.', pattern: 'p-matty' },
  { id: 'pc-fleece', family: 'pc', name: 'Polyester Cotton Fleece', gsm: '260–320 gsm', yarn: 'Polyester / cotton blend', use: 'Hoodies, winterwear', blurb: 'Brushed on the back for warmth, stable on the face. Built for hoodies and winter programmes.', pattern: 'p-fleece' },
  { id: 'dry-fit', family: 'poly', name: 'Dry Fit', gsm: '140–200 gsm', yarn: '100% polyester', use: 'Sportswear, activewear', blurb: 'Micro-channel polyester that moves moisture off the skin. Disperse-dyed for shade depth.', pattern: 'p-dryfit' },
  { id: 'honeycomb', family: 'poly', name: 'Honeycomb', gsm: '140–180 gsm', yarn: '100% polyester', use: 'Sports tees, jerseys', blurb: 'Open hexagonal structure for airflow, with enough body to hold a printed or embroidered logo.', pattern: 'p-honeycomb' },
] satisfies Construction[]).map(withPhoto);

/**
 * The full range, for the /fabrics page: the best sellers above, then
 * the rest of the catalogue.
 *
 * DEMO VALUES: everything after the best sellers is placeholder data so the
 * page can be built and judged at its real size (about 30 cards). Replace
 * each entry with the mill's actual construction, GSM range, yarn and end
 * use before launch. `pattern` reuses the eight knit drawings in
 * KnitPatterns until each construction has its own.
 */
const demo = (
  id: string,
  family: FamilyId,
  name: string,
  gsm: string,
  yarn: string,
  use: string,
  pattern: string,
  blurb: string,
): Construction => withPhoto({ id, family, name, gsm, yarn, use, pattern, blurb });

export const catalogue: Construction[] = [
  ...constructions,
  demo('cotton-rib-1x1', 'cotton', 'Cotton 1x1 Rib', '180–240 gsm', 'Combed cotton', 'Cuffs, collars, tanks', 'p-lycra', 'Demo: a stretchy rib for trims and fitted tanks.'),
  demo('cotton-rib-2x2', 'cotton', 'Cotton 2x2 Rib', '220–280 gsm', 'Combed cotton', 'Neckbands, ribbed tees', 'p-lycra', 'Demo: a heavier rib with a clear vertical line.'),
  demo('cotton-pique', 'cotton', 'Cotton Pique', '180–220 gsm', 'Combed cotton', 'Polo shirts', 'p-matty', 'Demo: the classic polo cloth with a textured face.'),
  demo('cotton-waffle', 'cotton', 'Cotton Waffle', '200–260 gsm', 'Combed cotton', 'Thermals, loungewear', 'p-honeycomb', 'Demo: a grid texture that traps warmth.'),
  demo('cotton-terry', 'cotton', 'Cotton French Terry', '240–320 gsm', 'Combed cotton', 'Sweatshirts, joggers', 'p-fleece', 'Demo: loops on the back, smooth on the face.'),
  demo('cotton-fleece', 'cotton', 'Cotton 3-Thread Fleece', '280–340 gsm', 'Cotton', 'Hoodies, winterwear', 'p-fleece', 'Demo: brushed fleece for warm programmes.'),
  demo('poly-dofo', 'poly', 'Polyester Dofo Knit', '140–180 gsm', '100% polyester', 'Sports tees, uniforms', 'p-dryfit', 'Demo: a smooth polyester knit for sports tees and uniforms.'),
  demo('poly-rebock', 'poly', 'Polyester Rebock Knit', '150–200 gsm', '100% polyester', 'Track suits, sportswear', 'p-sinker', 'Demo: a textured polyester knit for track suits.'),
  demo('poly-honey-sap', 'poly', 'Polyester Honey Sap', '150–190 gsm', '100% polyester', 'Sports jerseys', 'p-honeycomb', 'Demo: a honeycomb-textured polyester for jerseys.'),
  demo('pc-jacquard', 'pc', 'Polyester Cotton Jacquard', '200–260 gsm', 'Polyester / cotton blend', 'Fashion tops', 'p-sinker', 'Demo: a pattern knitted into a polyester / cotton cloth.'),
  demo('pc-pique', 'pc', 'Polyester Cotton Pique', '180–220 gsm', 'Polyester / cotton blend', 'Uniform polos', 'p-matty', 'Demo: a hard-wearing pique for uniform polos.'),
  demo('pc-terry', 'pc', 'Polyester Cotton French Terry', '240–300 gsm', 'Polyester / cotton blend', 'Sweatshirts', 'p-fleece', 'Demo: terry loops with the stability of a blend.'),
  demo('pc-rib', 'pc', 'Polyester Cotton 2x2 Rib', '220–260 gsm', 'Polyester / cotton blend', 'Trims, collars', 'p-lycra', 'Demo: matching trims for polyester cotton garments.'),
  demo('pc-interlock', 'pc', 'Polyester Cotton Interlock', '200–240 gsm', 'Polyester / cotton blend', 'Schoolwear, kidswear', 'p-interlock', 'Demo: a smooth, stable double knit.'),
  demo('pc-lycra', 'pc', 'Polyester Cotton Lycra', '180–230 gsm', 'Polyester / cotton + elastane', 'Fitted uniforms', 'p-lycra', 'Demo: a blend with stretch and recovery.'),
  demo('pc-airtex', 'pc', 'Polyester Cotton Airtex', '160–200 gsm', 'Polyester / cotton blend', 'School shirts', 'p-honeycomb', 'Demo: an open mesh for breathable shirts.'),
  demo('poly-mesh', 'poly', 'Polyester Mesh', '120–160 gsm', '100% polyester', 'Linings, sports panels', 'p-honeycomb', 'Demo: an open mesh for airflow panels.'),
  demo('poly-interlock', 'poly', 'Polyester Interlock', '160–220 gsm', '100% polyester', 'Team kits', 'p-interlock', 'Demo: a smooth face that takes sublimation well.'),
  demo('poly-polar', 'poly', 'Polar Fleece', '220–300 gsm', '100% polyester', 'Jackets, blankets', 'p-fleece', 'Demo: brushed both sides for warmth.'),
  demo('poly-lycra', 'poly', 'Polyester Lycra', '180–240 gsm', 'Polyester + elastane', 'Activewear, leggings', 'p-lycra', 'Demo: four-way stretch for activewear.'),
  demo('poly-pique', 'poly', 'Dry Fit Pique', '150–190 gsm', '100% polyester', 'Sports polos', 'p-dryfit', 'Demo: a moisture-wicking pique for sports polos.'),
  demo('poly-jacquard', 'poly', 'Polyester Jacquard', '160–220 gsm', '100% polyester', 'Sports jerseys', 'p-sinker', 'Demo: a knitted-in pattern for jerseys.'),
];

/**
 * OWNS: the comparison drawn round a card when it is opened.
 * The left column is how fabric is commonly bought in the market, put as
 * a pattern and never about a named supplier. The right column is what
 * Lotus does instead, and every line of it must stay true: each one
 * comes from a claim made elsewhere on this page. `{gsm}` is replaced
 * with the opened card's own range.
 */
export const comparison = {
  title: 'Why buy {name} from us',
  them: 'Typical Supplier',
  us: 'Lotus Clothing Co.',
  rows: [
    { label: 'Dyeing', them: 'Often sent out to a job-work dyehouse', us: 'Dyed on our own soft-flow machines' },
    { label: 'Shade', them: 'Matched by eye, can drift lot to lot', us: 'Read on a spectrophotometer, held every lot' },
    { label: 'Weight', them: 'Sold in whatever weight is in stock', us: 'Knitted to the GSM you order, {gsm}' },
    { label: 'Shrinkage', them: 'Can shift after the first wash', us: 'Settled by tubular compaction before dispatch' },
    { label: 'Inspection', them: 'Checked by sample, not by roll', us: 'Every roll graded, anything out of tolerance held' },
    { label: 'Rate', them: 'A trader’s margin on top of the mill price', us: 'Mill-direct, quoted on your quantity' },
  ],
  cta: 'Get today’s rate',
} as const;

export const rangeFooter = {
  text: 'Need a construction that is not listed? We develop to sample for bulk orders.',
  link: 'Start with a swatch',
} as const;

/** OWNS: why this one is worth a closer look. Not a repeat of its card blurb. */
export const featured = {
  id: 'single-jersey',
  label: 'Core Construction',
  desc: 'Where most buyers start. Combed cotton knitted to a consistent hand and finished soft enough for next-to-skin wear.',
} as const;

/* ── process ─────────────────────────────────────────────
   OWNS: the STAGES. Equipment lives in `infrastructure`,
   measurements live in `qualityChecks`. */

export const processSteps = [
  // told as one story, from the field to the buyer; keep each line about this long so the stations stay even
  { title: 'Raw Yarn', desc: 'It begins in village cotton fields, as yarn we check the day it arrives.' },
  { title: 'Knitting', desc: 'Our circular machines knit that yarn into cloth at your gauge and width.' },
  { title: 'Dyeing', desc: 'The cloth takes your colour, matched to your shade, lot after lot.' },
  { title: 'Compacting', desc: 'Steam and pressure settle it, so it keeps its size after washing.' },
  { title: 'Inspection', desc: 'Every roll is checked under light. Faults never leave the floor.' },
  { title: 'Packing', desc: 'Each roll is labelled and wrapped, packed the way you need it.' },
  { title: 'Dispatch', desc: 'From Ludhiana, it travels on to your cutting table.' },
] as const;

/** OWNS: the stop after Dispatch where the process thread ends, at the buyer. */
export const processEnd = {
  label: 'Next',
  title: 'Your Order',
  desc: 'Your garment is the next chapter.',
  cta: 'Contact us',
} as const;

/* ── infrastructure ──────────────────────────────────────
   OWNS: the EQUIPMENT, and the numbers attached to it. */

export type IconKey = 'knitting' | 'dyeing' | 'compacting' | 'inspection' | 'lab';


export const infrastructure: { icon: IconKey; title: string; desc: string; img: string; alt: string }[] = [
  { icon: 'knitting', title: 'Circular Knitting', desc: 'Single jersey, pique, interlock, rib, terry and fleece on Terrot circular machines.',
    img: '/images/caps/knitting.jpg', alt: 'A single jersey circular knitting machine with its creel of yarn cones' },
  { icon: 'lab', title: 'Colour Lab', desc: 'Shade development done in-house, with 100+ shades held on file.',
    img: '/images/caps/lab.jpg', alt: 'The colour lab, with sample dyeing machines and shelves of dyestuff' },
  { icon: 'dyeing', title: 'Soft Flow Dyeing', desc: 'Reactive for cotton, disperse for polyester, in lot sizes matched to your order.',
    img: '/images/caps/dyeing.jpg', alt: 'A row of soft flow dyeing machines on the dyehouse floor' },
  { icon: 'compacting', title: 'Tubular & Compaction Finish', desc: 'Tubular compacting machines set the final width and weight of the cloth.',
    img: '/images/caps/compacting.jpg', alt: 'A tubular compacting machine that sets the width and weight of the cloth' },
  { icon: 'inspection', title: 'Inspection Line', desc: 'A light table and a grader between every roll and the packing bench.',
    img: '/images/caps/inspection.jpg', alt: 'Fabric being checked over a lit inspection table' },
]

/** OWNS: the facility-visit offer. The FAQ no longer repeats it. */
export const invitation = {
  label: 'Visit the Facility',
  body: 'Buyers and buying-house representatives are welcome on the floor. See the machines, meet the team, and check the cloth before you commit to a programme.',
  cta: 'Arrange a visit',
  by: 'Ludhiana, Punjab',
} as const;

/* ── about ──────────────────────────────────────────────── */

export const about = {
  statement,
  title: 'A mill that answers for its own cloth.',
  lede: 'A family textile business supplying garment manufacturers, exporters and buying houses with export-quality knitted fabric.',
} as const;

export type Stat = { value: number | string; suffix?: string; label: string; note: string; animate: boolean };

export const stats: Stat[] = [
  { value: 30, suffix: '+', label: 'Years of Experience', note: 'Three generations of knitting and dyeing in Ludhiana.', animate: true },
  { value: 100, suffix: '+', label: 'Shades Developed', note: 'Matched in our own colour lab and held on file for repeats.', animate: true },
  { value: 3, label: 'Fabric Families', note: 'Cotton, polyester and polyester cotton blends, knitted to your spec.', animate: true },
];

/** OWNS: the four reasons to choose Lotus. Each said only here. */
export const pillars = [
  { title: 'In-House Dyeing', desc: 'No sub-contracted dyehouse decides your shade.' },
  { title: 'Custom Development', desc: 'Bespoke constructions and shades, built to order for bulk programmes.' },
  { title: 'Export-Grade Quality', desc: 'We work to the tolerances buying houses audit against, not to our own.' },
  { title: 'Family Legacy', desc: 'Three generations of textile knowledge engineered into every metre we ship.' },
] as const;

/* ── quality ─────────────────────────────────────────────
   OWNS: the MEASUREMENTS and the shade approval route. */

export const qualityChecks = [
  { check: 'GSM', controls: 'Weight, against the sample you approved' },
  { check: 'Shade', controls: 'Read on a spectrophotometer, not by eye' },
  { check: 'Shrinkage', controls: 'Held inside the tolerance agreed at sampling' },
  { check: '4-Point Grading', controls: 'Visual defects scored by size, roll by roll' },
] as const;

export const shadeRoute = [
  { step: 'Lab Dip', desc: 'Three options developed against your physical swatch or Pantone reference.' },
  { step: 'Your Approval', desc: 'Nothing goes to bulk until you have signed off the shade.' },
  { step: 'Bulk', desc: 'Run against the signed dip, and checked again at every lot.' },
] as const;

/* ── faq ────────────────────────────────────────────────
   Every answer must add something. Anything already covered
   above was dropped rather than restated. */

export const faqs = [
  {
    q: 'What do you need from me to quote?',
    a: 'Composition, weight and quantity. If you already have a shade in mind, send the reference along with it, or its Pantone number.',
  },
  {
    q: 'Can you match a shade we already use?',
    a: 'Yes. Send us what you are matching to and we will work up dips until you are happy.',
  },
  {
    q: 'What is your lead time?',
    a: 'It depends on fabric availability, but most orders are ready in about 20 to 25 days.',
  },
  {
    q: 'Who do you normally supply?',
    a: 'Brands and factories that need consistent cloth in volume, across India and for export.',
  },
  {
    q: 'Can you work to our buyer’s test reports?',
    a: 'Send the test protocol with your enquiry. If we cannot meet a parameter we will say so before you place the order, not after.',
  },
] as const;

/* ── contact ────────────────────────────────────────────
   OWNS: what to send, and how fast we reply. */

export const contact = {
  title: 'Looking for a reliable fabric manufacturing partner?',
  lede: 'Share your composition, GSM and quantity. Our team responds within one business day.',
  /** OWNS: what the form says once the enquiry has been handed to WhatsApp */
  sentTitle: 'Your enquiry is ready in WhatsApp',
  sentBody: 'Press send there and it reaches our team directly.',
  sentFallback: 'WhatsApp did not open? Tap here.',
  submit: 'Send enquiry on WhatsApp',
} as const;

export const galleryLead = 'Inside the mill.';

/** OWNS: the lime scrolling strip above the footer. */
export const marquee = [
  'Knitted, dyed and finished in Ludhiana',
  'Cotton · Polyester Cotton · Polyester',
  '140 to 320 GSM',
  'Three generations of cloth',
] as const;

/** OWNS: the hero headline, split so the tail can drop to a lighter tone. */
export const heroHead = { strong: 'Dyed knitted fabric', light: 'built to your specification.' } as const;

/** OWNS: the three promises in the strip under the hero. */
export const promises = [
  { icon: 'dyeing' as const, title: 'In-House Dyeing', desc: 'No sub-contracted dyehouse decides your shade.' },
  { icon: 'inspection' as const, title: 'Export-Grade Quality', desc: 'We work to the tolerances buying houses audit against.' },
  { icon: 'lab' as const, title: 'Custom Development', desc: 'Bespoke constructions and shades, built to order.' },
] as const;

/**
 * Hero photograph: "White Cotton Threads Spools" via Unsplash on Wikimedia
 * Commons, CC0. Public domain, so no on-page credit is required. Replace
 * `alt` when Lotus supply their own factory photography.
 */
export const photoCredit = {
  alt: 'Cones of cotton yarn on the creel',
  millAlt: 'Yarn running down into a knitting machine on the mill floor',
  rollsAlt: 'Rolls of finished knitted fabric on the rack, dyed green and greige',
} as const;
