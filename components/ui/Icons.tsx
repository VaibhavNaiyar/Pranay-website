import Image from 'next/image';
import type { IconKey } from '@/lib/content';

export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2z" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M8.6 7.6c.3 0 .5.1.7.5l.7 1.6c.1.3 0 .5-.2.7l-.5.5a7 7 0 0 0 3.3 3.3l.5-.5c.2-.2.4-.3.7-.2l1.6.7c.4.2.5.4.5.7 0 1-.8 1.8-1.8 1.8A8.4 8.4 0 0 1 6.8 9.4c0-1 .8-1.8 1.8-1.8z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Tick() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12.5 9.5 18 20 7" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

/** Line icons for the infrastructure grid. */
export function InfraIcon({ name }: { name: IconKey }) {
  const paths: Record<IconKey, React.ReactNode> = {
    knitting: (
      <>
        <circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16 5v6M16 21v6M5 16h6M21 16h6" stroke="currentColor" strokeWidth="1.8" />
      </>
    ),
    dyeing: (
      <>
        <path d="M16 4c4 6 8 9 8 14a8 8 0 0 1-16 0c0-5 4-8 8-14z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M11 19c1.6 1.6 3.4 1.6 5 0s3.4-1.6 5 0" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
    compacting: (
      <>
        <rect x="4" y="11" width="24" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 16h24M10 11v10M22 11v10" stroke="currentColor" strokeWidth="1.4" opacity=".6" />
        <path d="M8 7h16M8 25h16" stroke="currentColor" strokeWidth="1.8" />
      </>
    ),
    inspection: (
      <>
        <path d="M6 6h20v20H6z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M11 16.5 14.5 20 21 12.5" fill="none" stroke="currentColor" strokeWidth="2" />
      </>
    ),
    lab: (
      <>
        <circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16 5a11 11 0 0 1 0 22z" fill="currentColor" opacity=".22" />
        <circle cx="16" cy="16" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  };

  return (
    <svg className="inf__i" viewBox="0 0 32 32" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

/** The logo mark: the knitted lotus. Decorative, since the name sits beside it. */
export function Mark() {
  return <Image className="mark__ico" src="/images/logo.png" alt="" width={240} height={177} />;
}

export function Phone() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export function Pin() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function Mail() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="m4 8 8 5 8-5" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
