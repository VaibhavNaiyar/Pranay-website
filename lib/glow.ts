/**
 * A burst of light at a point: a ring that spreads out and fades, and a
 * handful of motes that drift up and away, like sparks off a lit thread.
 * Everything is made, animated (WAAPI) and removed here, so a caller only
 * needs a positioned host element. Skipped entirely under reduced motion.
 */
const MOTES = ['#F5C443', '#F08B1C', '#C23B7E', '#9DCB2C', '#FFF3D6'];

export function burst(host: HTMLElement, x: number, y: number, { count = 12, reach = 46 } = {}) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ring = document.createElement('span');
  ring.className = 'glow-ring';
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  host.appendChild(ring);
  ring
    .animate(
      [
        { transform: 'translate(-50%,-50%) scale(.15)', opacity: 0.95 },
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 },
      ],
      { duration: 820, easing: 'cubic-bezier(.22,1,.36,1)' },
    )
    .finished.then(() => ring.remove(), () => ring.remove());

  for (let i = 0; i < count; i++) {
    const m = document.createElement('span');
    m.className = 'glow-mote';
    const c = MOTES[i % MOTES.length];
    const size = 2 + Math.random() * 2.5;
    m.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${c};box-shadow:0 0 6px 1px ${c}`;
    host.appendChild(m);
    // mostly upward, fanned out to the sides
    const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
    const d = reach * (0.45 + Math.random() * 0.75);
    const dx = Math.cos(a) * d;
    const dy = Math.sin(a) * d - 10;
    m.animate(
      [
        { transform: 'translate(-50%,-50%) scale(.4)', opacity: 0 },
        { transform: `translate(calc(-50% + ${dx * 0.35}px), calc(-50% + ${dy * 0.35}px)) scale(1)`, opacity: 1, offset: 0.2 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.6)`, opacity: 0 },
      ],
      { duration: 900 + Math.random() * 700, delay: Math.random() * 120, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' },
    ).finished.then(() => m.remove(), () => m.remove());
  }
}
