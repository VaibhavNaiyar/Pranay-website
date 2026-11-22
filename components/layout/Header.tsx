'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { navItems } from '@/lib/sections';
import { site } from '@/lib/content';
import { Mark, Arrow } from '@/components/ui/Icons';
import { burst } from '@/lib/glow';

export default function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const lastBurst = useRef(0);

  /** hovering the logo lights it: a ring spreads from the lotus and sparks drift off it */
  const lightLogo = (e: MouseEvent<HTMLAnchorElement>) => {
    const now = performance.now();
    if (now - lastBurst.current < 900) return;
    lastBurst.current = now;
    const ico = e.currentTarget.querySelector<HTMLElement>('.mark__ico');
    if (!ico) return;
    const a = e.currentTarget.getBoundingClientRect();
    const r = ico.getBoundingClientRect();
    burst(e.currentTarget, r.left - a.left + r.width / 2, r.top - a.top + r.height * 0.6);
  };

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`hdr${stuck ? ' is-stuck' : ''}`}>
      <div className="hdr__in">
        <Link className="mark" href="/#top" aria-label={`${site.name}, home`} onMouseEnter={lightLogo}>
          <Mark />
          <span className="mark__txt">
            {site.name}
            <em>{site.tagline}</em>
          </span>
        </Link>

        <nav
          id="site-nav"
          className={`nav${open ? ' is-open' : ''}`}
          aria-label="Sections"
          onClick={(e) => {
            if ((e.target as HTMLElement).tagName === 'A') setOpen(false);
          }}
        >
          {navItems.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hdr__act">
          <Link className="hdr__cta" href="/#contact">
            <Arrow />
            Get in touch
          </Link>
        </div>

        <button
          className="burger"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
