import HeroVideo from '@/components/ui/HeroVideo';
import { heroHead } from '@/lib/content';

/**
 * Full-bleed moving fabric with the headline set over it.
 *
 * The scrim on `.hero__media` is what keeps the white type legible over
 * the video (see globals.css).
 */
export default function Hero() {
  return (
    <section className="hero" id="top">
      <HeroVideo />

      <div className="wrap hero__in">
        <h1 className="hero__h rise" style={{ '--d': '80ms' } as React.CSSProperties}>
          {heroHead.strong} <em>{heroHead.light}</em>
        </h1>
      </div>
    </section>
  );
}
