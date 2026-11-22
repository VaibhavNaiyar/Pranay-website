'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import SectionHead from '@/components/layout/SectionHead';
import Reveal from '@/components/fx/Reveal';
import { Arrow } from '@/components/ui/Icons';
import { processArt } from '@/components/ui/ProcessArt';
import { processEnd, processSteps } from '@/lib/content';

type Pt = { x: number; y: number };
type Geo = { w: number; h: number; segs: string[]; full: string; stops: number[]; wide: boolean };

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/* A loose thread does not swing the same way twice. Each gap between
   stations gets its own swing depth and its own point of turn, fixed here
   so the route is the same on every visit. */
const SWING = [1, 0.8, 1.15, 0.88, 1.06, 0.84, 1.1];
const TURN = [0.46, 0.54, 0.4, 0.5, 0.44, 0.56, 0.42];

/**
 * A smooth curve through the points, one cubic per segment (Catmull-Rom).
 * Segments are kept apart so each can be measured and drawn in turn.
 */
function curve(p: Pt[]) {
  const segs: string[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    segs.push(`M${p1.x} ${p1.y} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p2.x} ${p2.y}`);
  }
  const full = segs.map((s, i) => (i ? s.slice(s.indexOf('C')) : s)).join(' ');
  return { segs, full };
}

/**
 * The production process as a journey. One yarn thread comes up from
 * the bottom-left, runs through each of the seven stages in order, and
 * ends at an eighth stop on the same wave, the buyer's order, which is
 * the contact link: the cloth's route ends with whoever is reading.
 *
 * The thread hangs loose rather than running station to station in
 * straight lines: after a low station it dips below, swings up through
 * the next, overshoots above it and falls again. It still passes behind
 * every disc, so the order is never in doubt. The route is measured from
 * where the stations actually sit, so it holds at any width: a wave
 * across the panel on wide screens, a snake down it on narrow ones.
 *
 * It starts drawing once the first stage is on screen, runs the whole
 * route in about half a screen of scrolling, and glides after the scroll
 * rather than jumping with it. Each stage lights up as the thread reaches
 * it. Without JS, or under reduced motion, every stage is shown lit.
 */
export default function Process() {
  const panelRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const ghostRefs = useRef<(SVGPathElement | null)[]>([]);
  const maskRefs = useRef<(SVGPathElement | null)[]>([]);
  const headRef = useRef<SVGCircleElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);

  // Route the thread past the discs, and again whenever the layout moves.
  useEffect(() => {
    const panel = panelRef.current;
    const journey = journeyRef.current;
    if (!panel || !journey) return;

    const measure = () => {
      const pr = panel.getBoundingClientRect();
      const at = (el: Element, fx = 0.5, fy = 0.5): Pt => {
        const r = el.getBoundingClientRect();
        return { x: r.left - pr.left + r.width * fx, y: r.top - pr.top + r.height * fy };
      };
      const discs = Array.from(journey.querySelectorAll('.jstep__disc')).map((d) => at(d));
      if (!discs.length) return;

      const wide = window.matchMedia('(min-width: 1101px)').matches;
      // the panel's own left edge, past its padding
      const left = (panel.parentElement?.getBoundingClientRect() ?? pr).left - pr.left;

      const pts: Pt[] = [];
      /** where each disc falls in `pts`, so a stage lights when the thread reaches it */
      const stops: number[] = [];

      if (wide) {
        const ys = discs.map((d) => d.y);
        const lo = Math.max(...ys);
        const hi = Math.min(...ys);
        const swing = (lo - hi) * 0.62;

        pts.push({ x: left, y: lo + swing * 1.5 });
        discs.forEach((d, k) => {
          stops.push(pts.length);
          pts.push(d);
          const next = discs[k + 1];
          if (!next) return;
          // dip below after a low station, overshoot above after a high one
          const low = d.y > (lo + hi) / 2;
          pts.push({ x: d.x + (next.x - d.x) * TURN[k], y: d.y + (low ? 1 : -1) * swing * SWING[k] });
        });
        // the last disc is the order stop, so the thread simply ends in it, on the wave
      } else {
        // stacked: snake down past the discs, bowing out between them
        pts.push({ x: left, y: discs[0].y - 70 });
        discs.forEach((d, k) => {
          stops.push(pts.length);
          pts.push(d);
          const next = discs[k + 1];
          if (!next) return;
          pts.push({ x: (d.x + next.x) / 2 + (k % 2 ? 1 : -1) * 64 * SWING[k], y: d.y + (next.y - d.y) * TURN[k] });
        });
      }

      setGeo({ w: pr.width, h: pr.height, ...curve(pts), stops, wide });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(panel);
    return () => ro.disconnect();
  }, []);

  // Draw as much thread as the scroll has reached, and light the stages it has passed.
  useLayoutEffect(() => {
    const journey = journeyRef.current;
    const first = journey?.querySelector('.jstep__disc');
    if (!geo || !journey || !first) return;

    // progress is spent by length, so the tip moves at an even pace whatever the segment
    const lens = ghostRefs.current.map((p) => p?.getTotalLength() ?? 0);
    const cum: number[] = [];
    let total = 0;
    for (const l of lens) {
      cum.push(total);
      total += l;
    }
    const reach = geo.stops.map((i) => cum[i] ?? total);
    const steps = Array.from(journey.querySelectorAll<HTMLElement>('.jstep'));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /**
     * how far along the scroll says the thread should be: it starts as the
     * first stage comes on screen and is finished by the time the panel's
     * middle reaches the middle of the screen, where the whole section is in
     * view at once
     */
    const aim = () => {
      if (still) return 1;
      const vh = window.innerHeight;
      const top = first.getBoundingClientRect().top;
      // finished a little before the panel's middle reaches the middle of the
      // screen (which sits below vh/2, under the header)
      const p = (panelRef.current ?? journey).getBoundingClientRect();
      const toMiddle = p.top + p.height / 2 - top;
      const span = Math.max(vh * 0.2, vh * 0.92 - (vh * 0.64 - toMiddle));
      return clamp((vh * 0.92 - top) / span);
    };

    const paint = (p: number) => {
      const drawn = p * total;
      maskRefs.current.forEach((el, k) => {
        if (!el) return;
        el.style.strokeDasharray = `${lens[k]}`;
        el.style.strokeDashoffset = `${lens[k] * (1 - clamp((drawn - cum[k]) / (lens[k] || 1)))}`;
      });

      const head = headRef.current;
      let k = cum.findIndex((c, j) => drawn <= c + lens[j]);
      if (k < 0) k = lens.length - 1;
      const seg = ghostRefs.current[k];
      if (head && seg) {
        const pt = seg.getPointAtLength(clamp((drawn - cum[k]) / (lens[k] || 1)) * lens[k]);
        head.setAttribute('cx', `${pt.x}`);
        head.setAttribute('cy', `${pt.y}`);
        head.style.opacity = p > 0.001 && p < 0.999 ? '1' : '0';
      }

      steps.forEach((s, i) => s.toggleAttribute('data-on', drawn >= reach[i] - 4));
      panelRef.current?.toggleAttribute('data-done', p >= 0.999);
    };

    // the drawn thread eases after the scroll target instead of jumping to it
    let shown = still ? 1 : 0;
    let target = aim();
    let raf = 0;
    const tick = () => {
      shown += (target - shown) * 0.1;
      if (Math.abs(target - shown) < 0.0008) shown = target;
      paint(shown);
      raf = shown === target ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      target = aim();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    paint(shown);
    if (shown !== target) raf = requestAnimationFrame(tick);
    // greying unreached stations is opt-in, so they stay lit without JS or motion
    journey.toggleAttribute('data-live', !still);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [geo]);

  return (
    <section className="sec" id="process">
      <div className="wrap">
        <Reveal className="panel panel--pale">
          <div className="panel__tex" aria-hidden="true">
            <svg>
              <rect width="100%" height="100%" fill="url(#p-hero)" />
            </svg>
          </div>

          <div className="journey__panel" ref={panelRef}>
            {geo ? (
              <svg className="journey__thread" width={geo.w} height={geo.h} aria-hidden="true">
                <defs>
                  {/* the thread starts left of this box, at the panel's edge, so the mask reaches past it */}
                  <mask id="journey-mask" maskUnits="userSpaceOnUse" x="-200" y="-200" width={geo.w + 400} height={geo.h + 400}>
                    {geo.segs.map((d, k) => (
                      <path
                        key={k}
                        d={d}
                        ref={(el) => {
                          maskRefs.current[k] = el;
                        }}
                      />
                    ))}
                  </mask>
                </defs>
                {/* the route still to come, faint */}
                {geo.segs.map((d, k) => (
                  <path
                    key={k}
                    className="journey__ghost"
                    d={d}
                    ref={(el) => {
                      ghostRefs.current[k] = el;
                    }}
                  />
                ))}
                {/* the yarn itself: a lime strand with a darker ply twisted round it */}
                <g mask="url(#journey-mask)">
                  <path className="journey__yarn" d={geo.full} />
                  <path className="journey__ply" d={geo.full} />
                </g>
                {/* a spark that runs the finished thread now and then */}
                <path className="journey__glint" d={geo.full} pathLength={1} />
                <circle className="journey__head" ref={headRef} r="6" cx="0" cy="0" />
              </svg>
            ) : null}

            <div className="panel__in">
              <SectionHead title="Our production process." />

              <div className="journey" ref={journeyRef}>
                {processSteps.map((s, i) => {
                  const Art = processArt[i];
                  return (
                    <div
                      className="jstep"
                      key={s.title}
                      data-side={i % 2 ? 'top' : 'bottom'}
                      style={{ '--c': i + 1 } as CSSProperties}
                    >
                      <div className="jstep__disc">
                        <Art />
                      </div>
                      <div className="jstep__txt">
                        {/* the heading already says these are steps, so the number stands alone */}
                        <span className="jstep__n">{String(i + 1).padStart(2, '0')}</span>
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                      </div>
                    </div>
                  );
                })}

                {/* where the thread ends: with the buyer. It takes the next place on the wave. */}
                <div
                  className="jstep jstep--end"
                  data-side={processSteps.length % 2 ? 'top' : 'bottom'}
                  style={{ '--c': processSteps.length + 1 } as CSSProperties}
                >
                  <a className="jstep__disc" href="#contact">
                    <Arrow />
                    {processEnd.cta}
                  </a>
                  <div className="jstep__txt">
                    <span className="jstep__n">{processEnd.label}</span>
                    <h3>{processEnd.title}</h3>
                    <p>{processEnd.desc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
