/**
 * Illustrations for the seven production stages, one per entry in
 * `processSteps`, drawn in the site's palette: cream and pale greens for
 * surfaces, lime for dyed cloth, ink outlines. Each sits in a 120×120 box.
 *
 * Fills come from classes (see `.pa` in globals.css) rather than
 * attributes, because presentation attributes cannot read CSS variables.
 */

/** a cross-wound yarn cone: tapered body, wind lines, paper tube on top */
function Cone({ cx, base, h, fill }: { cx: number; base: number; h: number; fill: string }) {
  const top = base - h;
  const tw = h * 0.19;
  const bw = h * 0.37;
  const lx = (y: number) => cx - tw - ((y - top) * (bw - tw)) / h;
  const rx = (y: number) => cx + tw + ((y - top) * (bw - tw)) / h;
  const wraps = [0.16, 0.34, 0.52, 0.7]
    .map((f) => {
      const y1 = top + h * f;
      const y2 = y1 + h * 0.15;
      return `M${lx(y1)} ${y1} L${rx(y2)} ${y2}`;
    })
    .join(' ');
  return (
    <g>
      <path className={fill} d={`M${cx - tw} ${top} L${cx + tw} ${top} L${cx + bw} ${base - 3} Q${cx} ${base + 4} ${cx - bw} ${base - 3} Z`} />
      <path className="th" d={wraps} />
      <rect className="f-cream" x={cx - 5} y={top - 9} width={10} height={10} rx={2} />
    </g>
  );
}

function RawYarn() {
  return (
    <svg className="pa" viewBox="0 0 120 120" aria-hidden="true">
      <ellipse className="f-shadow" cx="60" cy="106" rx="46" ry="5" />
      <Cone cx={40} base={100} h={56} fill="f-mid" />
      <Cone cx={76} base={104} h={66} fill="f-yarn" />
      {/* the loose end: the thread this whole journey follows */}
      <path className="thread" d="M76 29 C72 16 56 12 52 20 C48 28 36 28 30 20" />
    </svg>
  );
}

function Knitting() {
  const loops: string[] = [];
  for (const y of [60, 70, 80]) for (let x = 42; x <= 74; x += 8) loops.push(`M${x} ${y + 5} v-3 a4 4 0 0 1 8 0 v3`);
  return (
    <svg className="pa" viewBox="0 0 120 120" aria-hidden="true">
      <ellipse className="f-shadow" cx="60" cy="112" rx="44" ry="4" />
      <path d="M28 98 L24 112 M92 98 L96 112 M22 92 L22 28 M98 92 L98 28" />
      {/* yarn feeding down from the creel into the needle bed */}
      <path className="thread th-thin" d="M36 22 L52 46 M60 28 L60 46 M84 22 L68 46" />
      <rect className="f-pale" x="38" y="50" width="44" height="42" />
      <path className="th" d={loops.join(' ')} />
      <ellipse className="f-mid" cx="60" cy="50" rx="22" ry="6" />
      <rect className="f-green" x="18" y="92" width="84" height="8" rx="2" />
      <rect className="f-green" x="16" y="22" width="88" height="6" rx="3" />
      {[36, 60, 84].map((cx, i) => (
        <path key={cx} className={i === 1 ? 'f-lime' : 'f-yarn'} d={`M${cx - 4} 8 L${cx + 4} 8 L${cx + 8} 21 L${cx - 8} 21 Z`} />
      ))}
    </svg>
  );
}

function Dyeing() {
  const band = 'M26 34 L44 92 Q60 102 76 92 L94 34';
  return (
    <svg className="pa" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <clipPath id="pa-dye-clip">
          <rect x="0" y="74" width="120" height="46" />
        </clipPath>
      </defs>
      <ellipse className="f-shadow" cx="60" cy="112" rx="44" ry="4" />
      <path className="f-pale" d="M14 64 L106 64 L98 106 Q60 112 22 106 Z" />
      {/* cloth runs off one roller, down through the dye, and up the other */}
      <path className="band-o" d={band} />
      <path className="band-i" d={band} />
      <path className="band-dyed" d={band} clipPath="url(#pa-dye-clip)" />
      <path className="f-dye ns" d="M17 74 C30 68 42 80 60 74 S90 68 103 74 L98 106 Q60 112 22 106 Z" />
      <path className="th" d="M17 74 C30 68 42 80 60 74 S90 68 103 74" />
      <circle className="f-cream th" cx="38" cy="92" r="2.5" />
      <circle className="f-cream th" cx="72" cy="98" r="2" />
      <circle className="f-cream th" cx="86" cy="86" r="3" />
      <rect className="f-green" x="10" y="60" width="100" height="7" rx="3" />
      <circle className="f-mid" cx="32" cy="30" r="8" />
      <circle className="f-mid" cx="88" cy="30" r="8" />
      <circle className="f-ink ns" cx="32" cy="30" r="2" />
      <circle className="f-ink ns" cx="88" cy="30" r="2" />
      <path className="f-lime" d="M104 44 q-4 6 0 9 q4 -3 0 -9" />
    </svg>
  );
}

function Compacting() {
  return (
    <svg className="pa" viewBox="0 0 120 120" aria-hidden="true">
      <ellipse className="f-shadow" cx="60" cy="114" rx="40" ry="4" />
      {/* steam over the cloth */}
      <path className="f-cream th" d="M12 40 a5 5 0 0 1 8 -6 a6 6 0 0 1 11 2 a4 4 0 0 1 0 8 h-17 a4 4 0 0 1 -2 -4z" />
      <path className="f-cream th" d="M88 36 a4 4 0 0 1 7 -5 a5 5 0 0 1 9 2 a3.5 3.5 0 0 1 0 7 h-14 a3.5 3.5 0 0 1 -2 -4z" />
      {/* cloth goes in crinkled and comes out flat */}
      <path className="band-o" d="M6 66 q5 -9 10 0 t10 0 t10 0 t10 0 L50 66" />
      <path className="band-l" d="M6 66 q5 -9 10 0 t10 0 t10 0 t10 0 L50 66" />
      <path className="band-o" d="M70 66 L114 66" />
      <path className="band-l" d="M70 66 L114 66" />
      <rect className="f-green" x="34" y="104" width="52" height="7" rx="2" />
      <circle className="f-mid" cx="60" cy="46" r="19" />
      <circle className="f-cream" cx="60" cy="46" r="6" />
      <circle className="f-pale" cx="60" cy="86" r="19" />
      <circle className="f-cream" cx="60" cy="86" r="6" />
      <path d="M60 4 L60 18 M55 13 L60 18 L65 13" />
    </svg>
  );
}

function Inspection() {
  return (
    <svg className="pa" viewBox="0 0 120 120" aria-hidden="true">
      <ellipse className="f-shadow" cx="56" cy="112" rx="42" ry="4" />
      <path d="M22 98 L18 112 M86 98 L90 112" />
      <path className="f-cream" d="M14 98 L30 40 L104 40 L92 98 Z" />
      <path className="f-mid" d="M24 90 L36 48 L96 48 L86 90 Z" />
      <path className="th" d="M34 58 L92 58 M31 68 L89 68 M28 78 L87 78" />
      <path className="handle-o" d="M84 78 L102 98" />
      <path className="handle-i" d="M84 78 L102 98" />
      <circle className="f-cream lens" cx="70" cy="64" r="17" />
      <path className="th loops" d="M60 68 v-3 a4 4 0 0 1 8 0 v3 M68 68 v-3 a4 4 0 0 1 8 0 v3 M64 60 v-3 a4 4 0 0 1 8 0 v3" />
      <circle className="f-lime" cx="98" cy="26" r="11" />
      <path d="M93 26 L97 30 L104 22" />
    </svg>
  );
}

function Packing() {
  return (
    <svg className="pa" viewBox="0 0 120 120" aria-hidden="true">
      <ellipse className="f-shadow" cx="60" cy="100" rx="48" ry="5" />
      <rect className="f-yarn" x="58" y="20" width="44" height="34" rx="3" />
      <path d="M58 30 L102 30" />
      <rect className="f-lime ns" x="76" y="20" width="8" height="34" />
      <path className="f-green" d="M20 54 L92 54 A9 18 0 0 1 92 90 L20 90 A9 18 0 0 1 20 54 Z" />
      <path className="sheen" d="M30 60 L42 82 M52 58 L60 72" />
      <ellipse className="f-mid" cx="92" cy="72" rx="9" ry="18" />
      <ellipse className="f-cream" cx="92" cy="72" rx="3" ry="6" />
      {/* the twisted end of the poly wrap */}
      <path className="f-pale" d="M14 72 L4 64 L4 80 Z" />
      <rect className="f-cream" x="38" y="64" width="30" height="17" rx="2" />
      <path className="th" d="M42 68 v9 M45 68 v9 M47 68 v9 M51 68 v9 M54 68 v9 M58 68 v9 M61 68 v9 M64 68 v9" />
    </svg>
  );
}

function Dispatch() {
  return (
    <svg className="pa" viewBox="0 0 120 120" aria-hidden="true">
      <path className="th road" d="M4 104 L116 104" />
      <path className="th" d="M2 52 L12 52 M0 62 L10 62 M4 72 L12 72" />
      <rect className="f-cream" x="14" y="36" width="62" height="50" rx="4" />
      <rect className="f-lime ns" x="15" y="64" width="60" height="7" />
      <circle className="f-green" cx="36" cy="50" r="6" />
      <circle className="f-cream" cx="36" cy="50" r="2" />
      <circle className="f-mid" cx="52" cy="50" r="6" />
      <circle className="f-cream" cx="52" cy="50" r="2" />
      <path className="f-green" d="M76 52 L96 52 Q100 52 103 57 L110 70 L110 86 L76 86 Z" />
      <path className="f-pale" d="M82 57 L95 57 L102 69 L82 69 Z" />
      <rect className="f-lime" x="105" y="74" width="5" height="5" rx="1" />
      <rect className="f-ink ns" x="10" y="84" width="102" height="6" rx="2" />
      <circle className="f-ink" cx="32" cy="92" r="10" />
      <circle className="f-cream" cx="32" cy="92" r="4" />
      <circle className="f-ink" cx="92" cy="92" r="10" />
      <circle className="f-cream" cx="92" cy="92" r="4" />
    </svg>
  );
}

/** in the order of `processSteps` */
export const processArt = [RawYarn, Knitting, Dyeing, Compacting, Inspection, Packing, Dispatch];
