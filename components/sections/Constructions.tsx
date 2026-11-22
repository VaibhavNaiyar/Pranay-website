'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Reveal from '@/components/fx/Reveal';
import { CardBack, CardFace } from '@/components/ui/FabricCard';
import CardFocus, { CARD_W, HANDOFF_MS, type Origin } from '@/components/ui/CardFocus';
import { HandBack, HandFront } from '@/components/ui/HandArt';
import { Arrow } from '@/components/ui/Icons';
import { constructions, rangeFooter } from '@/lib/content';

/** cards in the hand and full rows in the list; the rest of the best sellers fade out under the list */
const SHOW = 5;
/** rows shown fading below the full ones, hinting that the range goes on */
const TEASE = 2;
const inHand = constructions.slice(0, SHOW);
const listed = constructions.slice(0, SHOW + TEASE);

/** the GSM range across the best sellers, read from the cards so it stays true as they change */
const GSMS = constructions.flatMap((c) => (c.gsm.match(/\d+/g) ?? []).map(Number));
const GSM_LO = Math.min(...GSMS);
const GSM_HI = Math.max(...GSMS);

/** the stage the hand is drawn on; it is scaled to fit the column */
const STAGE_W = 600;
/** the hand may be drawn a little larger than its 600px design size on wide screens */
const MAX_S = 1.15;
/** the whole fan leans right a little, the way a right hand holds cards */
const TILT = 2;
/** total spread of the fan, in degrees */
const SPREAD = 64;

function fanAngle(i: number, n: number) {
  if (n < 2) return TILT;
  return (i - (n - 1) / 2) * Math.min(9, SPREAD / (n - 1)) + TILT;
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** the fan closing (.hand:not(.is-fanned)), shared with globals.css */
const STACK_MS = 800;
/** the cards dropping into the sewn hand, 70ms apart (.hand.is-arriving), before the fan opens */
const arriveMs = (n: number) => n * 70 + 600;
/** how far (stage px, along the card's own angle) a card is drawn out of the fan before it is lifted away; clear of the thumb */
const PULL = 170;
const PULL_MS = 360;

/**
 * The best sellers, held as a hand of cards, with the same cards listed
 * beside it.
 *
 * Each construction is a playing card fanned out on the right. Hovering a
 * card, or its row in the list, slides it far enough out of the hand to
 * read; clicking either opens it in the middle of the screen with its
 * details called out (see CardFocus). The whole range, dealt out as a
 * table of cards, is on its own page (/fabrics).
 *
 * Everything is in the server-rendered HTML as a readable fan; the motion
 * is layered on after mount and skipped under prefers-reduced-motion.
 */
export default function Constructions() {
  const [fanned, setFanned] = useState(true);
  /** the cards are in the hand (they arrive once it is sewn) / and are still dropping in */
  const [held, setHeld] = useState(true);
  const [arriving, setArriving] = useState(false);
  /** what `hold` last asked for; null when unknown (after the effect that drives it is torn down) */
  const heldRef = useRef<boolean | null>(true);
  /** the card pulled forward by hovering its row in the list, or the row lit by hovering its card */
  const [hot, setHot] = useState<string | null>(null);
  /** the card opened in the middle of the screen, and the element it came from */
  const [open, setOpen] = useState<{ id: string; el: HTMLElement; angle: number } | null>(null);
  /** the card hidden from its place while its copy is in the middle (set just after `open`, cleared on landing) */
  const [outId, setOutId] = useState<string | null>(null);
  /** a hand card held pulled out of the fan while it is open */
  const pullRef = useRef<Animation | null>(null);

  const handRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const later = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const shown = inHand;

  // Scale the fixed-size stage to whatever width the column gives it.
  useEffect(() => {
    const el = handRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([en]) => {
      el.style.setProperty('--s', String(Math.min(MAX_S, en.contentRect.width / STAGE_W)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /**
   * Put the cards into the sewn hand, or take them back out. In: they drop
   * into the hand one at a time as a stack, then the fan opens. Out: the
   * fan closes, then they lift away. Guarded by `heldRef` so a quick
   * scroll back and forth cannot leave the two halves out of step.
   */
  const hold = useCallback(
    (v: boolean) => {
      if (heldRef.current === v) return;
      heldRef.current = v;
      if (v) {
        setFanned(false);
        setHeld(true);
        setArriving(true);
        later(arriveMs(constructions.length), () => {
          if (!heldRef.current) return;
          setArriving(false);
          setFanned(true);
        });
      } else {
        setFanned(false);
        later(STACK_MS, () => {
          if (!heldRef.current) setHeld(false);
        });
      }
    },
    [later],
  );

  // As the hand scrolls in it is sewn, line by line, and once it is whole
  // the cards arrive in it; scrolling back unpicks both.
  useEffect(() => {
    const el = handRef.current;
    if (!el || reducedMotion()) return;

    let raf = 0;
    const check = () => {
      raf = 0;
      const vh = window.innerHeight;
      // from the hand coming on screen to the section being just short of
      // the middle of the screen, so the cards have landed by the time it is centred
      const top = el.getBoundingClientRect().top;
      const deck = (el.parentElement ?? el).getBoundingClientRect();
      const toMiddle = deck.top + deck.height / 2 - top;
      const span = Math.max(vh * 0.2, vh * 0.95 - (vh * 0.68 - toMiddle));
      const sewn = Math.min(1, Math.max(0, (vh * 0.95 - top) / span));
      el.style.setProperty('--sew', String(sewn));
      if (sewn >= 0.999) hold(true);
      else if (sewn < 0.9) hold(false);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };

    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      // any step still pending is cancelled with the timers, so the next run re-applies its state
      heldRef.current = null;
    };
  }, [hold]);

  useEffect(
    () => () => {
      for (const t of timers.current) window.clearTimeout(t);
    },
    [],
  );

  /** Where the opened card's source sits right now, read fresh for the flight back. */
  const getOrigin = useCallback((): Origin | null => {
    if (!open) return null;
    const pc = open.el.querySelector<HTMLElement>('.pc');
    if (!pc) return null;
    const r = pc.getBoundingClientRect();
    const stage = parseFloat(getComputedStyle(open.el).getPropertyValue('--s')) || 1;
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, angle: open.angle, scale: stage || pc.offsetWidth / CARD_W };
  }, [open]);

  /**
   * Open a card the way you take one from a hand. It first slides up out
   * of the fan along its own angle, still behind its neighbours and under
   * the thumb; only then does CardFocus lift it away, fading in over it at
   * that spot before the real one is hidden. The pull is held (fill:
   * forwards) while the card is open, so the flight home comes back to the
   * same spot.
   */
  const openCard = (id: string, el: HTMLElement, angle: number) => {
    if (open || pullRef.current) return;
    const show = () => {
      setOpen({ id, el, angle });
      later(HANDOFF_MS, () => setOutId(id));
    };
    const pc = el.querySelector<HTMLElement>('.pc');
    if (!pc || reducedMotion()) {
      show();
      return;
    }
    pullRef.current = pc.animate(
      [{ transform: getComputedStyle(pc).transform }, { transform: `translateY(-${PULL}px)` }],
      { duration: PULL_MS, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' },
    );
    pullRef.current.finished.then(show).catch(() => {
      pullRef.current = null;
    });
  };

  /** Open a card from its row in the list: the same as clicking the card itself. */
  const openFromList = (id: string) => {
    const el = handRef.current?.querySelector<HTMLElement>(`.hslot[data-id="${id}"]`);
    const i = shown.findIndex((c) => c.id === id);
    if (el && i >= 0) openCard(id, el, fanAngle(i, shown.length));
  };

  /** The card is back over its place: show the real one beneath the fading copy. */
  const landFocus = useCallback(() => setOutId(null), []);

  /** Then slide it down along its angle, back between its neighbours. */
  const closeFocus = useCallback(() => {
    const pc = open?.el.querySelector<HTMLElement>('.pc');
    const pull = pullRef.current;
    pullRef.current = null;
    if (pc && pull) {
      pull.cancel();
      // finish where the card would rest now (still lifted if the pointer is over it)
      const rest = getComputedStyle(pc).transform;
      pc.animate([{ transform: `translateY(-${PULL}px)` }, { transform: rest }], {
        duration: PULL_MS + 200,
        easing: 'cubic-bezier(.25,.8,.25,1)',
      });
    }
    open?.el.focus({ preventScroll: true });
    setOutId(null);
    setOpen(null);
  }, [open]);

  const cardProps = (id: string, angle: number) => ({
    tabIndex: 0,
    onClick: (e: React.MouseEvent<HTMLElement>) => openCard(id, e.currentTarget, angle),
    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      openCard(id, e.currentTarget, angle);
    },
    onMouseEnter: () => setHot(id),
    onMouseLeave: () => setHot((h) => (h === id ? null : h)),
  });

  const opened = open ? constructions.find((c) => c.id === open.id) : undefined;

  return (
    <section className="sec" id="fabrics">
      <div className="wrap deck">
        <div className="deck__copy">
          <Reveal as="h2" className="h2" index={1}>
            What comes off the machines.
          </Reveal>
          <Reveal as="p" className="lede" index={2}>
            Our best sellers in cotton, polyester cotton and polyester, from {GSM_LO} to {GSM_HI} GSM. Pick one from the list or
            pull a card from the hand to read it.
          </Reveal>

          {/* the same cards as the hand, as a list: hovering a row pulls its card out of the fan */}
          <Reveal as="ul" className="deck__list" index={3} aria-label="Best sellers">
            {listed.map((c, i) => (
              <li key={c.id} className={i >= SHOW ? 'is-tease' : undefined} aria-hidden={i >= SHOW || undefined}>
                <button
                  tabIndex={i >= SHOW ? -1 : undefined}
                  className={hot === c.id ? 'is-hot' : undefined}
                  onMouseEnter={() => setHot(c.id)}
                  onMouseLeave={() => setHot((h) => (h === c.id ? null : h))}
                  onFocus={() => setHot(c.id)}
                  onBlur={() => setHot((h) => (h === c.id ? null : h))}
                  onClick={() => openFromList(c.id)}
                >
                  <span className="deck__name">{c.name}</span>
                  <b className="deck__gsm">{c.gsm.replace(' gsm', '')} GSM</b>
                </button>
              </li>
            ))}
          </Reveal>

          <Reveal className="deck__act" index={4}>
            <Link className="btn" href="/fabrics">
              Explore all fabrics
              <Arrow />
            </Link>
            <p className="deck__foot">
              {rangeFooter.text}{' '}
              <a href="#contact">
                <b>{rangeFooter.link}</b>
              </a>
              .
            </p>
          </Reveal>
        </div>

        <div
          className={`hand${fanned ? ' is-fanned' : ''}${held ? ' is-held' : ''}${arriving ? ' is-arriving' : ''}`}
          ref={handRef}
          style={{ '--n': shown.length } as CSSProperties}
        >
          <div className="hand__stage">
            <HandBack />
            {shown.map((c, i) => {
              const a = fanAngle(i, shown.length);
              return (
                <article
                  key={c.id}
                  data-id={c.id}
                  className={`hslot${outId === c.id ? ' is-out' : ''}${hot === c.id ? ' is-hot' : ''}`}
                  style={{ '--a': `${a}deg`, '--i': i } as CSSProperties}
                  {...cardProps(c.id, a)}
                >
                  <div className="pc">
                    <div className="pc__flip">
                      <CardFace c={c} />
                      <CardBack />
                    </div>
                  </div>
                </article>
              );
            })}
            <HandFront />
          </div>
        </div>
      </div>

      {opened ? (
        <CardFocus key={opened.id} c={opened} getOrigin={getOrigin} onLand={landFocus} onClose={closeFocus} />
      ) : null}
    </section>
  );
}
