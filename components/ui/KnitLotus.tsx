'use client';

import { useEffect, useRef } from 'react';


/** rows the lotus is knitted in, bottom to top */
const ROWS = 22;

/** the yarn on the needle changes as the rows climb, as it does in the logo */
const YARN = ['#3F7B3C', '#8DAA2A', '#D9B51F', '#EC8A1F', '#D9531F', '#A73565', '#6E2C67'];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

function yarnAt(t: number) {
  const f = clamp(t) * (YARN.length - 1);
  const i = Math.min(YARN.length - 2, Math.floor(f));
  const k = f - i;
  const a = YARN[i].match(/\w\w/g)!.map((h) => parseInt(h, 16));
  const b = YARN[i + 1].match(/\w\w/g)!.map((h) => parseInt(h, 16));
  return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(',')})`;
}

/**
 * The logo's lotus, knitted row by row as the section scrolls in.
 *
 * The finished rows show the picture; the row on the needle shows only as
 * far as the needle has travelled, and each row runs the other way from
 * the one before, back and forth as hand knitting goes. A thread runs
 * down from a ball of yarn above the flower to the needle, and the ball and
 * thread take the colour of the row being worked, so the yarn is seen to
 * change as the flower climbs. A faint ghost of the flower shows what is still to come.
 *
 * Progress is written to the DOM directly, not to state: it changes every
 * frame and nothing else on the page needs to know.
 */
export default function KnitLotus({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const done = el.querySelector<HTMLElement>('.klotus__done')!;
    const cur = el.querySelector<HTMLElement>('.klotus__row')!;
    const needle = el.querySelector<HTMLElement>('.klotus__needle')!;
    const thread = el.querySelector<SVGPathElement>('.klotus__thread')!;
    const ball = el.querySelector<SVGGElement>('.klotus__ball')!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const h = 100 / ROWS;

    /** from the lotus coming on screen to its middle reaching the upper part of the view */
    const aim = () => {
      if (still) return 1;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      return clamp((vh * 0.9 - r.top) / Math.max(1, vh * 0.9 - (vh * 0.66 - r.height / 2)));
    };

    const paint = (p: number) => {
      const f = p * ROWS;
      const row = Math.min(ROWS - 1, Math.floor(f));
      const k = p >= 1 ? 1 : f - row;
      const ltr = row % 2 === 0;
      const top = 100 - (row + 1) * h;
      const bottom = row * h;
      done.style.clipPath = `inset(${100 - row * h}% 0 0 0)`;
      cur.style.clipPath = ltr
        ? `inset(${top}% ${(1 - k) * 100}% ${bottom}% 0)`
        : `inset(${top}% 0 ${bottom}% ${(1 - k) * 100}%)`;
      const x = ltr ? k * 100 : (1 - k) * 100;
      const y = top + h / 2;
      needle.style.left = `${x}%`;
      needle.style.top = `${y}%`;
      needle.style.setProperty('--dir', ltr ? '1' : '-1');
      const c = yarnAt(row / (ROWS - 1));
      el.style.setProperty('--yarn', c);
      // the thread sags from the ball (bottom left, outside the flower) to the needle
      // the yarn hangs from the ball above the flower down to the needle
      const bx = 50, by = -9;
      thread.setAttribute('d', `M${bx} ${by} C${bx} ${by + (y - by) * 0.55} ${x} ${y - (y - by) * 0.45} ${x} ${y}`);
      ball.style.transform = `rotate(${p * 900}deg)`;
      el.toggleAttribute('data-done', p >= 1);
    };

    let shown = aim();
    let target = shown;
    let raf = 0;
    const tick = () => {
      shown += (target - shown) * 0.12;
      if (Math.abs(target - shown) < 0.0006) shown = target;
      paint(shown);
      raf = shown === target ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      target = aim();
      if (!raf) raf = requestAnimationFrame(tick);
    };
    paint(shown);

    // once knitted, a light follows the pointer across the petals
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    el.addEventListener('pointermove', onMove);
    return () => {
      el.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="klotus" ref={box}>
      {/* eslint-disable @next/next/no-img-element -- stacked copies of one small image, clipped per frame */}
      {/* a blurred copy behind: once the lotus is finished, its colour glows out softly round the edges */}
      <img className="klotus__aura" src={src} alt="" aria-hidden="true" />
      <img className="klotus__ghost" src={src} alt="" aria-hidden="true" />
      <img className="klotus__done" src={src} alt={alt} />
      <img className="klotus__row" src={src} alt="" aria-hidden="true" />
      {/* eslint-enable @next/next/no-img-element */}

      {/* the light that follows the pointer, cut to the flower's shape */}
      <span className="klotus__light" aria-hidden="true" style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }} />

      <svg className="klotus__yarn" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="klotus__thread" d="M50 -16 L50 50" />
      </svg>

      {/* the ball of yarn above the flower; it takes the colour of the row being knitted */}
      <svg className="klotus__ballbox" viewBox="-20 -20 40 40" aria-hidden="true">
        <g className="klotus__ball">
          <circle r="16" />
          <path d="M-14 -6 C-4 -2 6 -2 14 -7 M-15 3 C-4 8 8 7 15 2 M-9 -13 C-2 -4 -1 6 -6 14 M3 -16 C10 -6 10 6 5 15" />
        </g>
      </svg>

      {/* the needle, its tip on the stitch being made; it faces the way the row runs */}
      <span className="klotus__needle" aria-hidden="true">
        <svg viewBox="0 0 90 20">
          <path className="klotus__steel" d="M2 10 L70 6.5 C78 6 86 7.5 86 10 C86 12.5 78 14 70 13.5 Z" />
          <ellipse className="klotus__eye" cx="77" cy="10" rx="5" ry="1.6" />
        </svg>
      </span>
    </div>
  );
}
