'use client';

import { useState } from 'react';
import SectionHead from '@/components/layout/SectionHead';
import Reveal from '@/components/fx/Reveal';
import { Tick, WhatsAppGlyph } from '@/components/ui/Icons';
import { WhatsAppInline } from '@/components/ui/WhatsApp';
import { catalogue, contact, faqs } from '@/lib/content';
import { whatsappLink } from '@/lib/enquiry';

type Field = 'name' | 'company' | 'email' | 'phone' | 'gsm';

const RULES: Record<Field, { test: (v: string) => boolean; msg: string }> = {
  name: { test: (v) => v.trim().length > 1, msg: 'Please enter your name' },
  company: { test: (v) => v.trim().length > 1, msg: 'Please enter your company' },
  email: { test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: 'Please enter a valid email' },
  phone: { test: (v) => v.trim() === '' || /^[\d\s+()-]{6,}$/.test(v.trim()), msg: 'Digits, spaces and + only' },
  gsm: { test: (v) => v.trim() === '' || /^\d{2,4}$/.test(v.trim()), msg: 'Enter a GSM value, e.g. 180' },
};

const FIELDS = Object.keys(RULES) as Field[];
const EMPTY = Object.fromEntries(FIELDS.map((f) => [f, ''])) as Record<Field, string>;

/** FAQ accordion on the left, enquiry form on the right. */
export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const [link, setLink] = useState('');
  const [open, setOpen] = useState<number | null>(0);

  const validate = (f: Field, v: string) => {
    const ok = RULES[f].test(v);
    setErrors((prev) => {
      const next = { ...prev };
      if (ok) delete next[f];
      else next[f] = RULES[f].msg;
      return next;
    });
    return ok;
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // we hand off to WhatsApp rather than posting
    const bad = FIELDS.filter((f) => !RULES[f].test(values[f]));
    if (bad.length) {
      setErrors(Object.fromEntries(bad.map((f) => [f, RULES[f].msg])));
      document.getElementById(bad[0])?.focus();
      return;
    }

    // the construction select and the message box are uncontrolled, so
    // read them off the form before it unmounts behind the sent state
    const fd = new FormData(e.currentTarget);
    const url = whatsappLink({
      ...values,
      construction: String(fd.get('construction') ?? ''),
      message: String(fd.get('message') ?? ''),
    });

    setLink(url);
    // a submit click is a real user gesture, so this is not a blocked popup
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const field = (f: Field, label: string, extra?: React.InputHTMLAttributes<HTMLInputElement>) => (
    <p className={`fld${errors[f] ? ' is-bad' : ''}`}>
      <label htmlFor={f}>{label}</label>
      <input
        id={f}
        name={f}
        value={values[f]}
        onChange={(e) => {
          const v = e.target.value;
          setValues((prev) => ({ ...prev, [f]: v }));
          if (errors[f]) validate(f, v); // clear the error as soon as it is fixed
        }}
        onBlur={() => validate(f, values[f])}
        aria-invalid={Boolean(errors[f])}
        aria-describedby={errors[f] ? `${f}-err` : undefined}
        {...extra}
      />
      <span className="err" id={`${f}-err`}>
        {errors[f] ?? ''}
      </span>
    </p>
  );

  return (
    <section className="sec" id="contact">
      <div className="wrap">
        <SectionHead title={contact.title} lede={contact.lede} />

        <div className="help">
          <div className="help__side">
            <div className="acc">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <Reveal className={`acc__i${isOpen ? ' is-open' : ''}`} key={f.q} index={i % 3}>
                    <button
                      className="acc__q"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <span>
                        {String(i + 1).padStart(2, '0')}. {f.q}
                      </span>
                      <i aria-hidden="true" />
                    </button>
                    <div
                      className="acc__a"
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                    >
                      <div>
                        <p>{f.a}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal>
              <WhatsAppInline />
            </Reveal>
          </div>

          <Reveal className="help__main" index={1}>
            {sent ? (
              <div className="form">
                <div className="form__ok" role="status" tabIndex={-1}>
                  <Tick />
                  <b>{contact.sentTitle}</b>
                  <span>
                    {contact.sentBody}
                    {/* a blocked tab is the one failure the visitor cannot
                        see, so the link stays on screen either way */}
                    <a href={link} target="_blank" rel="noopener noreferrer">
                      {contact.sentFallback}
                    </a>
                  </span>
                </div>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit} noValidate>
                <div className="f2">
                  {field('name', 'Full name', { autoComplete: 'name' })}
                  {field('company', 'Company', { autoComplete: 'organization' })}
                </div>
                <div className="f2">
                  {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
                  {field('phone', 'Phone', { autoComplete: 'tel' })}
                </div>
                <div className="f2">
                  <p className="fld">
                    <label htmlFor="construction">Construction</label>
                    <select id="construction" name="construction" defaultValue={catalogue[0].name}>
                      {catalogue.map((c) => (
                        <option key={c.id}>{c.name}</option>
                      ))}
                      <option>Something custom</option>
                      <option>Not sure yet</option>
                    </select>
                  </p>
                  {field('gsm', 'GSM', { inputMode: 'numeric', placeholder: 'e.g. 180' })}
                </div>

                <p className="fld">
                  <label htmlFor="message">Quantity, shades and anything else</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={2}
                    placeholder="e.g. 2,000 kg across 4 shades, need a lab dip against our swatch"
                  />
                </p>

                <button className="btn btn--full" type="submit">
                  {contact.submit}
                  <WhatsAppGlyph />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
