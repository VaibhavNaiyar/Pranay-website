import type { CSSProperties } from 'react';

/**
 * The hand holding the fan, drawn in two layers so the cards can sit
 * between them, the way a real grip works: the palm, wrist and sleeve go
 * behind the cards, and the thumb with the pad at its base goes on top,
 * covering the corner where every card meets the pivot.
 *
 * Both layers share the stage's 600×720 box. The hand is drawn upright
 * around its own origin (the pivot the cards turn on, see `.hslot`) and
 * then turned into place, so the shape is easy to adjust without
 * recomputing every point.
 *
 * The hand is sewn in as the section scrolls into view. Every line is a
 * `.sew` path with its own slice of the `--sew` progress (0 to 1, set on
 * `.hand` by Constructions): the thumb first, since it is the first part
 * to scroll into view, then down the palm to the cuff and sleeve. Each
 * fill comes in once its outline is closed. Without JS `--sew` is unset
 * and reads as 1, finished.
 */
const PLACE = 'translate(255 446) rotate(15)';

/**
 * The four fingers, index to little, in the hand's upright frame: root
 * (inside the palm), lean from upright in degrees, length and width at
 * the root. They sit side by side, close as a relaxed hand holds them,
 * tapering to the tip; the middle is longest and the little finger short
 * and set lower, as on a real hand.
 */
type Finger = { x: number; y: number; lean: number; len: number; w: number };
const FINGERS: Finger[] = [
  { x: -36, y: -38, lean: -6, len: 120, w: 33 },
  { x: -2, y: -46, lean: 0, len: 134, w: 34 },
  { x: 32, y: -40, lean: 6, len: 124, w: 32 },
  { x: 60, y: -24, lean: 13, len: 98, w: 27 },
];

/** a finger: sides that taper from root to tip, and a round tip, leaning from its root */
function finger({ x, y, lean, len, w }: Finger) {
  const a = (lean * Math.PI) / 180;
  const u = { x: Math.sin(a), y: -Math.cos(a) };
  const n = { x: Math.cos(a), y: Math.sin(a) };
  const r0 = w / 2;
  const r1 = w * 0.42;
  const tx = x + u.x * (len - r1);
  const ty = y + u.y * (len - r1);
  return `M${x - n.x * r0} ${y - n.y * r0} L${tx - n.x * r1} ${ty - n.y * r1} A${r1} ${r1} 0 0 1 ${tx + n.x * r1} ${ty + n.y * r1} L${x + n.x * r0} ${y + n.y * r0} Z`;
}

/** the two knuckle creases across a finger's pad side */
function creases({ x, y, lean, len, w }: Finger) {
  const a = (lean * Math.PI) / 180;
  const u = { x: Math.sin(a), y: -Math.cos(a) };
  const n = { x: Math.cos(a), y: Math.sin(a) };
  return [0.3, 0.56, 0.8]
    .map((f) => {
      const px = x + u.x * len * f;
      const py = y + u.y * len * f;
      return `M${px - n.x * w * 0.24} ${py - n.y * w * 0.24} L${px + n.x * w * 0.24} ${py + n.y * w * 0.24}`;
    })
    .join(' ');
}

/** this line's slice of the sewing, as fractions of the whole */
const sew = (from: number, to: number) =>
  ({ className: 'sew', pathLength: 1, style: { '--from': from, '--to': to } as CSSProperties });

export function HandBack() {
  return (
    <svg className="hand__art hand__art--back" viewBox="0 0 600 720" aria-hidden="true">
      <g transform={PLACE}>
        {/* shirt cuff and sleeve */}
        <path {...sew(0.7, 0.86)} className="sew hand__sleeve" d="M-60 250 L68 250 L80 420 L-74 420 Z" />
        <path {...sew(0.8, 0.98)} className="sew hand__fold" d="M-30 268 C-26 296 -28 326 -36 356 M24 266 C30 296 32 326 28 358" />
        <path {...sew(0.66, 0.78)} className="sew hand__cuff" d="M-56 224 L64 224 L66 252 L-58 252 Z" />

        {/* the fingers, behind where the cards go: the cards sit between them
            and the thumb, so once the fan is in they are hidden behind it, as
            in a real grip. Drawn before the palm so it covers their roots. */}
        {FINGERS.map((f, i) => (
          <g key={i}>
            <path {...sew(0.44 + i * 0.04, 0.6 + i * 0.04)} className="sew hand__skin" d={finger(f)} />
            <path {...sew(0.6 + i * 0.04, 0.68 + i * 0.04)} className="sew hand__hatch" d={creases(f)} />
          </g>
        ))}

        {/* palm, heel and wrist */}
        <path
          {...sew(0.38, 0.66)}
          className="sew hand__skin"
          d="M-74 6 C-76 -36 -32 -56 10 -54 C52 -52 84 -34 86 4 L90 108 C88 140 72 160 58 176 L60 236 L-50 236 L-48 174 C-68 150 -78 118 -76 80 Z"
        />
        <path
          {...sew(0.6, 0.7)}
          className="sew hand__hatch"
          d="M34 142 C50 136 66 138 82 148 M-26 196 C-22 208 -22 220 -26 232 M34 194 C30 208 30 220 34 232"
        />
        {/* the palm's creases: heart, head, life (round the thumb pad) and fate
            lines, and the bracelet crease at the wrist */}
        <path {...sew(0.56, 0.66)} className="sew hand__crease" d="M88 24 C62 14 36 8 14 -2 C4 -7 -6 -14 -14 -22" />
        <path {...sew(0.58, 0.68)} className="sew hand__crease" d="M-54 8 C-20 18 20 34 70 62" />
        <path {...sew(0.6, 0.7)} className="sew hand__crease" d="M-40 -4 C2 22 30 70 28 118 C27 140 20 158 10 174" />
        <path {...sew(0.62, 0.7)} className="sew hand__crease hand__crease--faint" d="M14 172 C18 130 24 92 30 54" />
        <path {...sew(0.64, 0.72)} className="sew hand__crease hand__crease--faint" d="M-40 190 C-8 198 28 198 54 188" />
      </g>
    </svg>
  );
}

export function HandFront() {
  return (
    <svg className="hand__art hand__art--front" viewBox="0 0 600 720" aria-hidden="true">
      <g transform={PLACE}>
        {/* the thumb and the pad at its base, one shape; its lower edge is left
            unstroked so it melts into the palm drawn behind the cards. It stands
            open, out to the side, while the hand is empty and closes over the
            cards as they arrive (.hand__thumb in globals.css). */}
        <g className="hand__thumb">
        <path
          {...sew(0, 0.28)}
          className="sew hand__skin hand__skin--bare"
          d="M35.7 -42.7 C40.4 -58.3 24.8 -70.8 12.3 -64.5 C4.5 -60.6 -0.2 -55.2 0.6 -47.4 C-8 -20.8 -25.1 19.7 -37.6 49.4 C-50.1 71.2 -62.6 91.5 -57.9 110.2 C-53.2 128.9 -25.1 135.2 -4.8 125.8 C13.9 118 20.1 96.2 13.9 75.9 C9.2 61.8 9.2 52.5 13.9 36.9 C20.1 13.5 29.5 -14.6 35.7 -42.7 Z"
        />
        <path
          {...sew(0, 0.28)}
          className="sew hand__line"
          d="M-57.9 110.2 C-62.6 91.5 -50.1 71.2 -37.6 49.4 C-25.1 19.7 -8 -20.8 0.6 -47.4 C-0.2 -55.2 4.5 -60.6 12.3 -64.5 C24.8 -70.8 40.4 -58.3 35.7 -42.7 C29.5 -14.6 20.1 13.5 13.9 36.9 C9.2 52.5 9.2 61.8 13.9 75.9"
        />
        {/* the crease where the thumb pad meets the palm */}
        <path {...sew(0.24, 0.32)} className="sew hand__hatch" d="M13.9 75.9 C20.1 96.2 13.9 116.4 -3.3 125.8" />
        <path {...sew(0.28, 0.36)} className="sew hand__nail" d="M10 -48.9 C10.8 -59.8 26.4 -64.5 30.3 -53.6 L27.1 -40.3 C21.7 -37.2 13.1 -38 8.4 -42.7 Z" />
        <path
          {...sew(0.32, 0.42)}
          className="sew hand__hatch"
          d="M-14.2 2.6 C-6.4 8 4.5 10.4 15.4 8 M-15.8 11.1 C-8 15.8 2.2 17.4 12.3 15.8 M-43.8 83.7 L-37.6 80.6 M-45.4 93 L-38.4 89.9 M-43.8 102.4 L-37.6 100.1"
        />
        </g>
      </g>
    </svg>
  );
}
