'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { CardFace } from '@/components/ui/FabricCard';
import { comparison, type Construction } from '@/lib/content';
import { rateLink } from '@/lib/enquiry';

/** the card's own size; it is scaled up from this in the middle of the screen */
export const CARD_W = 250;
export const CARD_H = 370;

/** where a card currently sits on the page, in viewport pixels */
export type Origin = { x: number; y: number; angle: number; scale: number };

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isWide = () => window.matchMedia('(min-width: 901px)').matches;

function focusScale() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (!isWide()) return Math.min(1.15, (w - 48) / CARD_W, (h * 0.58) / CARD_H);
  // room above for the title, below for the button, and either side for the columns
  return Math.max(0.8, Math.min(1.4, (h - 230) / CARD_H, (w - 720) / CARD_W));
}

/** the card's flight between its place and the middle of the screen */
const FLY_MS = 720;
/** how long the rows take to retract before the card leaves (see .focus.is-closing) */
const RETRACT_MS = 420;
/** the crossfade with the real card at its place, leaving and returning */
export const HANDOFF_MS = 180;

/**
 * Keyframes from the card's origin to the middle: a lift above the
 * straight line and a slight overshoot in size, so it travels in an arc.
 * Reversed, the same path takes it home.
 */
function path(card: HTMLElement, o: Origin, fs: number): Keyframe[] {
  const r = card.getBoundingClientRect();
  const dx = o.x - (r.left + r.width / 2);
  const dy = o.y - (r.top + r.height / 2);
  return [
    { transform: `translate(${dx}px, ${dy}px) rotate(${o.angle}deg) scale(${o.scale})`, offset: 0 },
    {
      transform: `translate(${dx * 0.35}px, ${dy * 0.35 - 30}px) rotate(${o.angle * 0.25}deg) scale(${fs * 1.04})`,
      offset: 0.6,
    },
    { transform: `scale(${fs})`, offset: 1 },
  ];
}

/** the same keyframes run the other way; offsets are mirrored so they still ascend */
const backwards = (k: Keyframe[]) => k.map((f) => ({ ...f, offset: 1 - (f.offset as number) })).reverse();

const fill = (s: string, c: Construction) => s.replace('{gsm}', c.gsm.replace(' gsm', ' GSM')).replace('{name}', c.name);

/**
 * One card brought to the middle of the screen over a dimmed page, with
 * the case for buying it from Lotus laid out either side: how the market
 * typically supplies it on the left, what Lotus does on the right, each
 * row tied to the card by a line.
 *
 * The card flies in from wherever it was (the hand or the table) and
 * keeps its own colours. Closing plays the flight backwards to the
 * card's place, which is read again from `getOrigin` at that moment.
 */
export default function CardFocus({
  c,
  getOrigin,
  onLand,
  onClose,
}: {
  c: Construction;
  getOrigin: () => Origin | null;
  /** the card is back over its place: show the real one again, beneath this */
  onLand?: () => void;
  onClose: () => void;
}) {
  const [fs, setFs] = useState(focusScale);
  const [ready, setReady] = useState(false);
  /** closing: the rows are retracting. leaving: the card is flying home. */
  const [closing, setClosing] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const inRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const flownIn = useRef(false);
  const flight = useRef<Animation | null>(null);

  // Fly the card in from where it was sitting.
  useLayoutEffect(() => {
    if (flownIn.current) return;
    flownIn.current = true;

    const land = () => requestAnimationFrame(() => setReady(true));
    const card = cardRef.current;
    const o = getOrigin();
    if (!card || !o || reducedMotion()) {
      land();
      return;
    }
    flight.current = card.animate(path(card, o, fs), { duration: FLY_MS, easing: 'cubic-bezier(.2,.7,.25,1)' });
    flight.current.finished.then(land).catch(() => {});
    // fade in over the real card where it sits, which the parent hides a moment later
    card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: HANDOFF_MS, fill: 'backwards' });
  }, [fs, getOrigin]);

  useEffect(() => {
    if (ready) closeRef.current?.focus({ preventScroll: true });
  }, [ready]);

  useEffect(() => {
    const onResize = () => setFs(focusScale());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Hold the page still behind the dim, without the scrollbar jumping.
  useEffect(() => {
    const doc = document.documentElement;
    const gap = window.innerWidth - doc.clientWidth;
    const prev = { overflow: doc.style.overflow, pad: document.body.style.paddingRight };
    doc.style.overflow = 'hidden';
    document.body.style.paddingRight = `${gap}px`;
    return () => {
      doc.style.overflow = prev.overflow;
      document.body.style.paddingRight = prev.pad;
    };
  }, []);

  /**
   * Closing is the opening played backwards: the rows retract (text,
   * then lines back into the card, then the pins), and only then does
   * the card fly home along the same arc it came in on while the dim
   * lifts, landing as the dim clears.
   */
  const close = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setReady(false);

    const card = cardRef.current;
    const o = getOrigin();
    if (!card || !o || reducedMotion()) {
      onClose();
      return;
    }

    // Back at the card's place: the real card shows again beneath, behind
    // its neighbours, and this one fades off it, so it is never seen to
    // jump from on top of the hand to inside it.
    const handOff = () => {
      onLand?.();
      card.animate([{ opacity: 1 }, { opacity: 0 }], { duration: HANDOFF_MS, fill: 'forwards' }).finished.then(onClose).catch(onClose);
    };

    // Still flying in: turn round mid-air rather than jumping.
    if (flight.current && flight.current.playState === 'running') {
      setLeaving(true);
      flight.current.reverse();
      flight.current.finished.then(handOff).catch(onClose);
      return;
    }

    window.setTimeout(() => {
      setLeaving(true);
      card
        .animate(backwards(path(card, o, fs)), { duration: FLY_MS, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' })
        .finished.then(handOff)
        .catch(onClose);
    }, RETRACT_MS);
  }, [closing, fs, getOrigin, onClose, onLand]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      // keep Tab inside the dialog
      const f = Array.from(inRef.current?.querySelectorAll<HTMLElement>('button, a[href]') ?? []);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [close]);

  const rows = comparison.rows;

  return createPortal(
    <div
      className={`focus${ready ? ' is-ready' : ''}${closing ? ' is-closing' : ''}${leaving ? ' is-leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="focus-title"
    >
      <div
        className="focus__in"
        ref={inRef}
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest('.focus__card, .cmp__cell, .cmp__cta, .focus__x')) close();
        }}
      >
        <button className="focus__x" ref={closeRef} onClick={close} aria-label="Close">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 3l10 10M13 3 3 13" />
          </svg>
        </button>

        <div className="cmp" style={{ '--rows': rows.length } as CSSProperties}>
          <h2 className="cmp__title" id="focus-title">
            {fill(comparison.title, c)}
          </h2>
          <span className="cmp__head cmp__head--them">{comparison.them}</span>
          <span className="cmp__head cmp__head--us">{comparison.us}</span>

          <div className="focus__slot" style={{ width: CARD_W * fs, height: CARD_H * fs }}>
            <div className="focus__card" ref={cardRef} style={{ transform: `scale(${fs})` }}>
              <div className="pc">
                <CardFace c={c} />
              </div>
            </div>
          </div>

          {rows.map((r, k) => (
            <div key={r.label} style={{ display: 'contents' }}>
              <div className="cmp__cell cmp__cell--them" style={{ '--r': k + 1 } as CSSProperties}>
                <span className="cmp__label">{r.label}</span>
                <p>
                  <Cross />
                  {fill(r.them, c)}
                </p>
              </div>
              <div className="cmp__cell cmp__cell--us" style={{ '--r': k + 1 } as CSSProperties}>
                <span className="cmp__label">{r.label}</span>
                <p>
                  <Tick />
                  {fill(r.us, c)}
                </p>
              </div>
            </div>
          ))}

          <div className="cmp__cta">
            <a className="btn btn--lime" href={rateLink(c.name, c.gsm)} target="_blank" rel="noopener noreferrer">
              {comparison.cta}
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function Tick() {
  return (
    <svg className="cmp__ico" viewBox="0 0 16 16" role="img" aria-label="Lotus:">
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  );
}

function Cross() {
  return (
    <svg className="cmp__ico" viewBox="0 0 16 16" role="img" aria-label="Typical supplier:">
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
    </svg>
  );
}
