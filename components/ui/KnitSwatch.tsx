import type { FamilyId } from '@/lib/content';

/**
 * The card visual for a construction: its actual knit geometry, drawn at
 * scale on a tinted ground.
 *
 * Stock photography has no pictures of "polyester cotton matty" or "cotton interlock",
 * and a mismatched photo is worse than none: a buyer reading "Cotton
 * Interlock" under a picture of a plaid throw stops trusting the page.
 * A structure diagram is both correct and, being vector, sharp at any size.
 */
export default function KnitSwatch({
  pattern,
  family,
  label,
}: {
  pattern: string;
  family: FamilyId;
  label: string;
}) {
  return (
    <div className="swatch" data-fam={family} role="img" aria-label={`${label} knit structure`}>
      <svg className="swatch__tex" aria-hidden="true">
        <rect width="100%" height="100%" fill={`url(#${pattern})`} />
      </svg>
      <span className="swatch__edge" aria-hidden="true" />
    </div>
  );
}
