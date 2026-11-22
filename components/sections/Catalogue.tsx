'use client';

import Link from 'next/link';
import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Reveal from '@/components/fx/Reveal';
import { CardBack, CardFace } from '@/components/ui/FabricCard';
import CardFocus, { CARD_W, HANDOFF_MS, type Origin } from '@/components/ui/CardFocus';
import { catalogue, familyLabel, rangeFooter, type FamilyId } from '@/lib/content';

type Filter = 'all' | FamilyId;
const FILTERS: Filter[] = ['all', 'cotton', 'pc', 'poly'];
const filterLabel = (f: Filter) => (f === 'all' ? 'All fabrics' : familyLabel[f]);
const pick = (f: Filter) => (f === 'all' ? catalogue : catalogue.filter((c) => c.family === f));

const GSMS = catalogue.flatMap((c) => (c.gsm.match(/\d+/g) ?? []).map(Number));
const GSM_LO = Math.min(...GSMS);
const GSM_HI = Math.max(...GSMS);

/* Timings. The stagger runs the cards one after another along the grid. */
const STEP_MS = 35; // between one card and the next
const FLIP_MS = 460; // one turn over
const MOVE_MS = 480; // a card sliding to its new place after a filter change
const FADE_MS = 260; // a card leaving, or joining, the table

const EASE = 'cubic-bezier(.22,1,.36,1)';
const EASE_FLIP = 'cubic-bezier(.3,.7,.25,1)';
const FACE_DOWN = { transform: 'rotateY(180deg)' };
const FACE_UP = { transform: 'rotateY(0deg)' };

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The full range, laid out as a table of cards (the /fabrics page).
 *
 * The cards rise into place as they scroll into view, the same way the
 * text does (Reveal).
 * Choosing a family turns every card on the table face down (the lotus
 * side); the cards of other families leave, the chosen ones slide into
 * their places and any new ones appear face down in theirs, and then they
 * all turn face up again. Any card opens in the middle of the screen, as on
 * the home page (CardFocus).
 *
 * The cards are in the server-rendered HTML face up, so the page reads
 * without JS; the motion is skipped under prefers-reduced-motion.
 */
export default function Catalogue({ initial }: { initial: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial);
  /** the family chosen but not yet on the table (the old cards are still turning over) */
  const [pending, setPending] = useState<Filter | null>(null);
  const [open, setOpen] = useState<{ id: string; el: HTMLElement } | null>(null);
  const [outId, setOutId] = useState<string | null>(null);

  const tableRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const anims = useRef<Animation[]>([]);
  const timers = useRef<number[]>([]);
  /** where each card sat before a filter change, by id; null when the page has just opened */
  const before = useRef<Map<string, DOMRect> | null>(null);

  const shown = useMemo(() => pick(filter), [filter]);
  const active = pending ?? filter;

  const stop = () => {
    for (const a of anims.current) a.cancel();
    anims.current = [];
  };
  const run = (el: Element, kf: Keyframe[], opts: KeyframeAnimationOptions) => {
    const a = el.animate(kf, opts);
    anims.current.push(a);
    return a;
  };


  // Lay the table out. On opening, each card rises into place. After a
  // filter change, the cards that stayed slide from where they were and any
  // new ones fade in where they belong, all face down, and then every card
  // turns face up in order.
  useLayoutEffect(() => {
    const table = tableRef.current;
    if (!table || reducedMotion()) {
      before.current = null;
      busy.current = false;
      return;
    }
    stop();
    const prev = before.current;
    before.current = null;
    const slots = Array.from(table.querySelectorAll<HTMLElement>('.tslot'));
    busy.current = true;

    const done = slots.map((el, i) => {
      const at = i * STEP_MS;
      // on opening there is nothing to do here: each card rises in as it
      // scrolls into view, like the text (Reveal)
      if (!prev) return Promise.resolve();
      const r = el.getBoundingClientRect();
      const was = prev.get(el.dataset.id ?? '');
      if (was) {
        const dx = was.left - r.left;
        const dy = was.top - r.top;
        if (Math.abs(dx) + Math.abs(dy) > 1) {
          run(el, [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], {
            duration: MOVE_MS,
            easing: EASE,
            fill: 'backwards',
          });
        }
      } else {
        run(el, [{ opacity: 0, transform: 'scale(.95)' }, { opacity: 1, transform: 'none' }], {
          duration: FADE_MS + 100,
          delay: at * 0.4,
          easing: 'ease-out',
          fill: 'backwards',
        });
      }
      const flip = el.querySelector('.pc__flip');
      if (!flip) return Promise.resolve();
      return run(flip, [FACE_DOWN, FACE_UP], {
        duration: FLIP_MS,
        delay: MOVE_MS * 0.7 + at,
        easing: EASE_FLIP,
        fill: 'backwards',
      }).finished;
    });

    Promise.all(done)
      .catch(() => {})
      .finally(() => {
        busy.current = false;
      });
  }, [filter]);

  /**
   * Choose a family: everything on the table turns face down, the cards
   * that are not in it are lifted away, then the table is re-dealt.
   */
  const choose = (f: Filter) => {
    if (f === active || busy.current) return;
    // keep the address in step, so a reload or a shared link opens the same view
    const url = new URL(window.location.href);
    if (f === 'all') url.searchParams.delete('family');
    else url.searchParams.set('family', f);
    window.history.replaceState(null, '', url);

    const table = tableRef.current;
    if (!table || reducedMotion()) {
      setFilter(f);
      return;
    }
    busy.current = true;
    stop();
    setPending(f);
    // every card turns face down; those not in the family then leave the table
    const keep = new Set(pick(f).map((c) => c.id));
    const slots = Array.from(table.querySelectorAll<HTMLElement>('.tslot'));
    const done = slots.map((el, i) => {
      const flip = el.querySelector('.pc__flip');
      const turned = flip
        ? run(flip, [FACE_UP, FACE_DOWN], {
            duration: FLIP_MS,
            delay: i * (STEP_MS * 0.6),
            easing: 'cubic-bezier(.6,0,.4,1)',
            fill: 'forwards',
          }).finished
        : Promise.resolve();
      if (keep.has(el.dataset.id ?? '')) return turned;
      return turned.then(
        () =>
          run(el, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.94)' }], {
            duration: FADE_MS,
            easing: 'ease-in',
            fill: 'forwards',
          }).finished,
      );
    });

    Promise.all(done)
      .catch(() => {})
      .then(() => {
        const rects = new Map<string, DOMRect>();
        for (const el of slots) {
          const id = el.dataset.id ?? '';
          if (keep.has(id)) rects.set(id, el.getBoundingClientRect());
        }
        before.current = rects;
        setPending(null);
        setFilter(f);
      });
  };

  /* ── opening a card, as on the home page ───────────────── */

  const getOrigin = useCallback((): Origin | null => {
    if (!open) return null;
    const pc = open.el.querySelector<HTMLElement>('.pc');
    if (!pc) return null;
    const r = pc.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, angle: 0, scale: pc.offsetWidth / CARD_W };
  }, [open]);

  const openCard = (id: string, el: HTMLElement) => {
    if (open || busy.current) return;
    setOpen({ id, el });
    timers.current.push(window.setTimeout(() => setOutId(id), HANDOFF_MS));
  };
  const landFocus = useCallback(() => setOutId(null), []);
  const closeFocus = useCallback(() => {
    open?.el.focus({ preventScroll: true });
    setOutId(null);
    setOpen(null);
  }, [open]);

  useLayoutEffect(
    () => () => {
      for (const a of anims.current) a.cancel();
      for (const t of timers.current) window.clearTimeout(t);
    },
    [],
  );

  const opened = open ? catalogue.find((c) => c.id === open.id) : undefined;

  return (
    <section className="sec cat">
      <div className="wrap">

        <div className="cat__head">
          <div>
            <Reveal as="h1" className="h2 cat__title" index={1}>
              Every fabric we knit.
            </Reveal>
            <Reveal as="p" className="lede" index={2}>
              Cotton, polyester cotton and polyester constructions from {GSM_LO} to {GSM_HI} GSM. Choose a family to see its
              cards, and open any card for its details.
            </Reveal>
          </div>

          <Reveal className="deck__filters cat__filters" index={3} role="group" aria-label="Filter by family">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`btn btn--sm ${active === f ? 'btn--lime' : 'btn--ghost'}`}
                aria-pressed={active === f}
                onClick={() => choose(f)}
              >
                {filterLabel(f)}
              </button>
            ))}
          </Reveal>
        </div>

        <div className="table cat__table" ref={tableRef} aria-live="polite">
          {shown.map((c, i) => (
            <Reveal
              as="article"
              index={i % 6}
              className={`tslot${outId === c.id ? ' is-out' : ''}`}
              key={c.id}
              data-id={c.id}
              tabIndex={0}
              onClick={(e: React.MouseEvent<HTMLElement>) => openCard(c.id, e.currentTarget)}
              onKeyDown={(e: React.KeyboardEvent<HTMLElement>) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                e.preventDefault();
                openCard(c.id, e.currentTarget);
              }}
            >
              <div className="pc">
                <div className="pc__flip">
                  <CardFace c={c} />
                  <CardBack />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="lede cat__foot">
          {rangeFooter.text}{' '}
          <Link href="/#contact">
            <b>{rangeFooter.link}</b>
          </Link>
          .
        </p>
      </div>

      {opened ? (
        <CardFocus key={opened.id} c={opened} getOrigin={getOrigin} onLand={landFocus} onClose={closeFocus} />
      ) : null}
    </section>
  );
}
