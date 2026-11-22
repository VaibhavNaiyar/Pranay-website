import type { CSSProperties } from 'react';
import Reveal from '@/components/fx/Reveal';
import Counter from '@/components/ui/Counter';
import KnitLotus from '@/components/ui/KnitLotus';
import { about, site, stats } from '@/lib/content';

/**
 * Deep green panel: the logo's lotus knits itself on the left as the
 * section scrolls in, and the company with its three figures sits on the
 * right.
 *
 * The right column builds itself in once it is in view (see .about__copy in
 * globals.css): the heading word by word, the lede, and
 * then each figure, its stitched rule running out first and the number and
 * words following. Reveal only marks the column as in view; without JS or
 * under reduced motion everything is simply there.
 */
export default function About() {
  const words = about.title.split(' ');
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <Reveal className="panel">
          <div className="panel__tex" aria-hidden="true">
            <svg>
              <rect width="100%" height="100%" fill="url(#p-hero)" />
            </svg>
          </div>

          <div className="panel__in about">
            <div className="about__art">
              <KnitLotus src="/images/lotus-knit.webp" alt={`${site.name} lotus, knitted`} />
            </div>

            <Reveal className="about__copy">
              <h2 className="h2 h2--light about__title" aria-label={about.title}>
                {words.map((w, k) => (
                  <span className="about__w" key={k} aria-hidden="true" style={{ '--k': k } as CSSProperties}>
                    <span>{w}</span>{' '}
                  </span>
                ))}
              </h2>
              <p className="lede lede--light about__lede">{about.lede}</p>

              <ul className="figs">
                {stats.map((s, i) => (
                  <li key={s.label} style={{ '--k': i } as CSSProperties}>
                    <b>
                      {s.animate && typeof s.value === 'number' ? (
                        <Counter to={s.value} suffix={s.suffix} />
                      ) : (
                        `${s.value}${s.suffix ?? ''}`
                      )}
                    </b>
                    <span className="figs__txt">
                      <strong>{s.label}</strong>
                      <span>{s.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
