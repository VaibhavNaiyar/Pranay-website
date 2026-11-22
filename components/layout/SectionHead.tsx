import type { ReactNode } from 'react';
import Reveal from '@/components/fx/Reveal';

/**
 * The recurring opener: a heading, an optional lede, and an optional
 * action pinned to the right of the heading row.
 */
export default function SectionHead({
  title,
  lede,
  action,
  light,
}: {
  title: ReactNode;
  lede?: string;
  action?: ReactNode;
  /** on a dark green panel */
  light?: boolean;
}) {
  return (
    <div className="headrow">
      <div>
        <Reveal as="h2" className={`h2${light ? ' h2--light' : ''}`} index={1}>
          {title}
        </Reveal>
        {lede ? (
          <Reveal as="p" className={`lede${light ? ' lede--light' : ''}`} index={2}>
            {lede}
          </Reveal>
        ) : null}
      </div>
      {action ? <Reveal index={2}>{action}</Reveal> : null}
    </div>
  );
}
