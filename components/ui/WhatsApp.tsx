import type { ReactNode } from 'react';
import { site } from '@/lib/content';
import { WhatsAppGlyph } from './Icons';

/**
 * Both WhatsApp entry points share one link definition, so the number,
 * the new-tab behaviour and the `rel="noopener"` guard can only be set
 * in one place.
 */
function WhatsAppLink({ className, children, label }: { className: string; children: ReactNode; label?: string }) {
  return (
    <a className={className} href={site.whatsapp} target="_blank" rel="noopener" aria-label={label}>
      {children}
    </a>
  );
}

/** Floating button, present on every screen. */
export function WhatsAppFab() {
  return (
    <WhatsAppLink className="wa-fab" label={`Message ${site.name} on WhatsApp`}>
      <WhatsAppGlyph />
      <span>WhatsApp</span>
    </WhatsAppLink>
  );
}

/** Inline block in the contact section, with the number shown. */
export function WhatsAppInline() {
  return (
    <WhatsAppLink className="wa-inline">
      <WhatsAppGlyph />
      <span>
        <b>Message us on WhatsApp</b>
        {site.phone}
      </span>
    </WhatsAppLink>
  );
}
