'use client';

import Image from 'next/image';
import { useState } from 'react';
import SectionHead from '@/components/layout/SectionHead';
import Reveal from '@/components/fx/Reveal';
import { Arrow } from '@/components/ui/Icons';
import { infrastructure } from '@/lib/content';

/**
 * Capability list on the left, a panel on the right that swaps with the
 * selected row: each stage has its own photograph of its own floor.
 */
export default function Capabilities() {
  const [active, setActive] = useState(0);
  const cur = infrastructure[active];

  return (
    <section className="sec" id="capabilities">
      <div className="wrap">
        <SectionHead
          title="A dedicated floor for every stage."
          action={
            <a className="btn" href="#process">
              See the process
              <Arrow />
            </a>
          }
        />

        <div className="caps">
          <Reveal className="caplist" variant="left" role="tablist" aria-label="Capabilities">
            {infrastructure.map((c, i) => (
              <button
                key={c.title}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
              >
                {c.title}
              </button>
            ))}
          </Reveal>

          <Reveal className="cappanel" variant="right">
            {/* one photograph per stage, all loaded up front and crossfaded, so
                moving down the list never waits on a download */}
            <div className="cappanel__tex">
              {infrastructure.map((c, i) => (
                <Image
                  key={c.img}
                  src={c.img}
                  alt={i === active ? c.alt : ''}
                  aria-hidden={i !== active}
                  data-on={i === active || undefined}
                  fill
                  sizes="(max-width:1100px) 100vw, 55vw"
                  style={{ objectFit: 'cover' }}
                />
              ))}
            </div>
            {/* the selected row is already highlighted in the list beside
                this, so the card carries the detail only, not the name again */}
            <div className="cappanel__card">
              <p>{cur.desc}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
