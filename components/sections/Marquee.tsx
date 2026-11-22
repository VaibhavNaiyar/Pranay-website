import { marquee } from '@/lib/content';

/**
 * The lime scrolling strip above the footer. The visible track is
 * duplicated so translateX(-50%) loops seamlessly; the readable copy is
 * exposed once, off-screen, for assistive tech.
 */
export default function Marquee() {
  const group = (
    <div className="mq__g" aria-hidden="true">
      {marquee.map((m) => (
        <span key={m}>{m}</span>
      ))}
    </div>
  );

  return (
    <div className="mq">
      <p className="vh">{marquee.join('. ')}.</p>
      <div className="mq__t">
        {group}
        {group}
      </div>
    </div>
  );
}
