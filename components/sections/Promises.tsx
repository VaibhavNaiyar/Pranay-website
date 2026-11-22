import Reveal from '@/components/fx/Reveal';
import { InfraIcon } from '@/components/ui/Icons';
import { promises } from '@/lib/content';

/** Pale-green strip of three promises, directly under the hero. */
export default function Promises() {
  return (
    <section className="sec--tight">
      <div className="wrap">
        <Reveal className="strip">
          <div className="strip__grid">
            {promises.map((p, i) => (
              <Reveal className="strip__i" key={p.title} index={i}>
                <InfraIcon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
