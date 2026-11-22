'use client';

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** element to render — defaults to a div */
  as?: ElementType;
  /**
   * How the element travels back to rest:
   *   text   rises from below (stacked content)
   *   media  rises and scales back
   *   left   slides in from the left   } paired side-by-side blocks that
   *   right  slides in from the right  } converge as the row enters view
   */
  variant?: 'text' | 'media' | 'left' | 'right';
  /** stagger position among siblings; each step adds 80ms */
  index?: number;
  className?: string;
  /** anything else (data-*, aria-*, role…) lands on the rendered element */
  [key: string]: unknown;
};

/**
 * Fades and lifts its children the first time they scroll into view.
 *
 * The markup ships visible and the effect only hides it once we know we can
 * bring it back, so the content is in the server-rendered HTML and stays
 * readable without JS. Under prefers-reduced-motion nothing is touched.
 *
 * `is-in` is held in REACT STATE, not added with classList. It used to be
 * imperative, which broke any caller that changes `className` between
 * renders: React rewrites the class attribute from the prop and silently
 * drops the imperative class, so the element re-hides itself. That is what
 * made an open FAQ row vanish when it was collapsed. `data-rv` can stay
 * imperative because React never manages that attribute.
 */
export default function Reveal({
  children,
  as,
  variant = 'text',
  index = 0,
  className,
  ...rest
}: Props) {
  const Tag = (as ?? 'div') as ElementType;
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return; // leave it visible, untouched
    }

    el.setAttribute('data-rv', variant); // hide, now that we can animate it back

    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          setShown(true);
          io.unobserve(en.target);
        }
      },
      { rootMargin: '0px 0px -2% 0px', threshold: 0.1 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [variant]);

  const classes = [className, shown ? 'is-in' : ''].filter(Boolean).join(' ');

  return (
    <Tag
      ref={ref}
      className={classes || undefined}
      style={index ? ({ '--i': index } as React.CSSProperties) : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
