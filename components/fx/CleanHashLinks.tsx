'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** the element a "#name" points at; "#top" is the top of the page */
function target(hash: string): HTMLElement | 'top' | null {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return null;
  return document.getElementById(id) ?? (id === 'top' ? 'top' : null);
}

function go(t: HTMLElement | 'top', smooth: boolean) {
  const behavior: ScrollBehavior = smooth && !reduced() ? 'smooth' : 'auto';
  if (t === 'top') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  t.scrollIntoView({ behavior, block: 'start' });
  // the skip link and other jumps move keyboard focus with them
  if (t.tabIndex < 0 && !t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
  t.focus({ preventScroll: true });
}

/** the address without its "#name" */
function clean() {
  if (!window.location.hash) return;
  window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
}

/**
 * Keeps the address bar clean: links to a section ("#capabilities",
 * "/#contact") scroll to it without adding "#capabilities" to the address,
 * so it stays plain, e.g. "lotusclothing.in/". Arriving with a "#name"
 * (following "About" from the fabrics page, or a shared link) still lands
 * on that section; the "#name" is then dropped from the address.
 *
 * Only same-page section links are handled; links to other pages, new
 * tabs and modified clicks behave as normal.
 */
export default function CleanHashLinks() {
  const path = usePathname();

  // arriving with a #name: land on the section, then tidy the address
  useEffect(() => {
    if (!window.location.hash) return;
    const t = target(window.location.hash);
    const raf = requestAnimationFrame(() => {
      if (t) go(t, false);
      clean();
    });
    return () => cancelAnimationFrame(raf);
  }, [path]);

  // clicking a link to a section of this page
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const t = target(url.hash);
      if (!t) return;
      // handled here, so neither the browser nor the router adds the #name
      e.preventDefault();
      e.stopPropagation();
      go(t, true);
      clean();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
