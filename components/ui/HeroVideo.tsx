'use client';

import { useSyncExternalStore } from 'react';

/** phones get the vertical cut, everything wider the landscape one */
const PHONE = '(max-width: 700px)';

type Kind = 'phone' | 'desktop' | 'still';

function subscribe(onChange: () => void) {
  const a = window.matchMedia(PHONE);
  const b = window.matchMedia('(prefers-reduced-motion: reduce)');
  a.addEventListener('change', onChange);
  b.addEventListener('change', onChange);
  return () => {
    a.removeEventListener('change', onChange);
    b.removeEventListener('change', onChange);
  };
}
const snapshot = (): Kind =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'still'
    : window.matchMedia(PHONE).matches
      ? 'phone'
      : 'desktop';
/** on the server nothing is known about the screen, so only the still frame is drawn */
const serverSnapshot = (): Kind => 'still';

/**
 * The hero's moving fabric: a looping, muted clip of cloth in motion.
 *
 * There are two clips (public/videos): a wide 1920×1012 one for laptops and
 * desktops (Pexels video 6278959 by Kaboompics, free for commercial use;
 * played forward then backward so its 19 s loop has no jump) and a vertical
 * one for phones, so each screen gets
 * a picture shaped for it and only downloads its own. The first frame is
 * drawn as a still until the video is chosen, and stays the picture for
 * anyone who has asked for reduced motion.
 */
export default function HeroVideo() {
  const kind = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const cut = kind === 'phone' ? 'hero-mobile' : 'hero-desktop';

  return (
    <div className="hero__media" aria-hidden="true">
      {/* the still, under the video: what shows before it plays, and instead of it */}
      <picture>
        <source media={PHONE} srcSet="/videos/hero-mobile.jpg" />
        <img className="hero__still" src="/videos/hero-desktop.jpg" alt="" />
      </picture>
      {kind === 'still' ? null : (
        <video key={cut} className="hero__video" autoPlay muted loop playsInline preload="auto" poster={`/videos/${cut}.jpg`}>
          <source src={`/videos/${cut}.webm`} type="video/webm" />
          <source src={`/videos/${cut}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
