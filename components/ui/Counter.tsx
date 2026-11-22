'use client';

import { useEffect, useRef } from 'react';

/**
 * Counts up to `to` the first time it scrolls into view.
 *
 * The final value is what renders on the server, so the real number is in
 * the HTML for crawlers and for anyone without JS. On mount the client
 * resets it to zero and animates up when the element comes into view.
 *
 * The count writes to the DOM node directly rather than through state:
 * the value changes ~60 times a second and none of those frames need a
 * React re-render.
 */
export default function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // leave the server-rendered final value in place
    if (calm || !('IntersectionObserver' in window)) return;

    const write = (v: number) => {
      el.textContent = v.toLocaleString('en-US') + suffix;
    };

    write(0);

    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          io.unobserve(el);

          const dur = 1200;
          let t0: number | null = null;
          const tick = (t: number) => {
            if (t0 === null) t0 = t;
            const p = Math.min((t - t0) / dur, 1);
            const e = 1 - Math.pow(1 - p, 3); // easeOutCubic
            write(Math.round(to * e));
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 },
    );

    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      write(to); // restore the final value if this unmounts mid-count
    };
  }, [to, suffix]);

  return (
    <span ref={ref}>
      {to.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
