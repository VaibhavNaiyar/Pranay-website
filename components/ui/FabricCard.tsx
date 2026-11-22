import Image from 'next/image';
import { Mark } from '@/components/ui/Icons';
import type { Construction } from '@/lib/content';

/**
 * One construction as a playing card: its name across the top,
 * the knit structure in the middle, and the spec rows (GSM, yarn, end
 * use) at the foot.
 *
 * The top row is what shows when a card is pulled part way out of the
 * fanned hand, so it has to identify the cloth on its own. The blurb is
 * kept off the face so it stays a spec; screen readers still get it.
 */
export function CardFace({ c }: { c: Construction }) {
  return (
    <div className="pc__face" data-fam={c.family}>
      <div className="pc__top">
        <h3>{c.name}</h3>
      </div>

      {/* the cloth itself: its photograph when there is one, else the knit drawing */}
      <span className={`pc__tex${c.photo ? ' pc__tex--photo' : ''}`} aria-hidden="true">
        {c.photo ? (
          <Image src={c.photo} alt="" fill sizes="(max-width:560px) 45vw, 260px" style={{ objectFit: 'cover' }} />
        ) : (
          <svg>
            <rect width="100%" height="100%" fill={`url(#${c.pattern})`} />
          </svg>
        )}
      </span>

      <p className="vh">{c.blurb}</p>

      <dl className="prod__spec">
        <div>
          <dt>GSM</dt>
          <dd>
            <b>{c.gsm.replace(' gsm', '')}</b>
          </dd>
        </div>
        <div>
          <dt>Yarn</dt>
          <dd>{c.yarn}</dd>
        </div>
        <div>
          <dt>Best for</dt>
          <dd>{c.use}</dd>
        </div>
      </dl>
    </div>
  );
}

/** The face-down side, seen while a card is being dealt. */
export function CardBack() {
  return (
    <div className="pc__back" aria-hidden="true">
      <span className="pc__backin">
        <Mark />
      </span>
    </div>
  );
}
