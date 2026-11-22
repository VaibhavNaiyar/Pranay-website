/**
 * Section registry: order, anchor ids and the header nav.
 * Reordering this array reorders the nav. Nothing else needs touching.
 */

export type SectionId = 'capabilities' | 'fabrics' | 'process' | 'about' | 'contact';

export type SectionDef = {
  id: SectionId;
  /** header nav label; omit to keep the section out of the nav */
  nav?: string;
};

/* order mirrors app/page.tsx */
export const sections: SectionDef[] = [
  { id: 'capabilities', nav: 'Capabilities' },
  { id: 'fabrics', nav: 'Fabrics' },
  { id: 'process', nav: 'Process' },
  { id: 'about', nav: 'About' },
  // no nav label: "Get in touch" in the header already goes here
  { id: 'contact' },
];

/**
 * Pages of their own: a section listed here links to its page instead of
 * its anchor on the home page.
 */
const pages: Partial<Record<SectionId, string>> = { fabrics: '/fabrics' };

/**
 * Header and footer nav, derived so a label can never drift from its anchor.
 * Links are rooted at "/" so they work from any page; on the home page the
 * browser just scrolls to the anchor.
 */
export const navItems = sections
  .filter((s): s is SectionDef & { nav: string } => Boolean(s.nav))
  .map((s) => ({ href: pages[s.id] ?? `/#${s.id}`, label: s.nav }));
