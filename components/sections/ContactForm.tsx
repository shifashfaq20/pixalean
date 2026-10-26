'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { serviceNames, site } from '@/lib/content';
import { SERVICE_EVENT } from '@/components/ui/SmartLink';
import { track } from '@/lib/analytics';

type Field = 'name' | 'email' | 'message';
type Status = { kind: '' | 'error' | 'success' | 'sending'; text: string; mailto?: string };

const SHORT: Record<string, string> = {
  'Photoshoots & Video': 'Photoshoot / video', 'PR & Media Coverage': 'PR & media', 'Influencer & Celebrity Marketing': 'Celebrities & influencers',
  'Styling & Creative Direction': 'Styling', 'Websites & Online Stores': 'Website', 'SEO (Google Ranking)': 'Google ranking',
  'Facebook & Instagram Ads': 'Instagram & Facebook ads', 'Google & YouTube Ads': 'Google & YouTube ads', 'AI Tools & Automation': 'AI tools',
};

const RULES: Record<Field, (v: string) => string> = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Enter your name.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email address like name@brand.com.'),
  message: (v) => (v.trim().length >= 20 ? '' : 'Add a little more detail, at least 20 characters.'),
};

export function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', company: '', message: '', website: '' });
  const [picked, setPicked] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<Field, string>>({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState<Record<Field, boolean>>({ name: false, email: false, message: false });
  const [status, setStatus] = useState<Status>({ kind: '', text: '' });
  const statusRef = useRef<HTMLDivElement>(null);
  const fieldRefs = { name: useRef<HTMLInputElement>(null), email: useRef<HTMLInputElement>(null), message: useRef<HTMLTextAreaElement>(null) };

  // Pre-select a service from links elsewhere on the site (event or ?service=)
  useEffect(() => {
    const add = (s: string) => serviceNames.includes(s) && setPicked((p) => (p.includes(s) ? p : [...p, s]));
    const fromUrl = new URLSearchParams(window.location.search).get('service');
    if (fromUrl) add(fromUrl);
    const on = (e: Event) => add((e as CustomEvent<string>).detail);
    window.addEventListener(SERVICE_EVENT, on);
    return () => window.removeEventListener(SERVICE_EVENT, on);
  }, []);

  const set = (k: keyof typeof values, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (k in RULES && touched[k as Field]) setErrors((e) => ({ ...e, [k]: RULES[k as Field](v) }));
  };
  const blur = (k: Field) => {
    if (!values[k]) return;
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((e) => ({ ...e, [k]: RULES[k](values[k]) }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next = { name: RULES.name(values.name), email: RULES.email(values.email), message: RULES.message(values.message) };
    setErrors(next);
    setTouched({ name: true, email: true, message: true });
    const bad = (Object.keys(next) as Field[]).filter((k) => next[k]);
    if (bad.length) {
      setStatus({ kind: 'error', text: bad.length === 1 ? 'One field needs attention before you can send.' : `${bad.length} fields need attention before you can send.` });
      fieldRefs[bad[0]].current?.focus();
      return;
    }
    setStatus({ kind: 'sending', text: '' });
    const payload = { ...values, services: picked };
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || 'Request failed');
      setStatus({ kind: 'success', text: `Enquiry sent. Thanks, ${values.name.trim()}. We'll reply to ${values.email.trim()}.` });
      setValues({ name: '', email: '', company: '', message: '', website: '' });
      setPicked([]);
      setTouched({ name: false, email: false, message: false });
      track('enquiry_submitted', { services: picked.join(', ') });
    } catch {
      const body = `Name: ${values.name}\nEmail: ${values.email}${values.company ? `\nCompany: ${values.company}` : ''}${picked.length ? `\nServices: ${picked.join(', ')}` : ''}\n\n${values.message}`;
      setStatus({
        kind: 'error',
        text: "We couldn't send your enquiry from the site. Your details are still in the form.",
        mailto: `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry from ${values.name}`)}&body=${encodeURIComponent(body)}`,
      });
      track('enquiry_failed');
    }
    window.setTimeout(() => statusRef.current?.focus(), 30);
  }

  const err = (k: Field) => (touched[k] ? errors[k] : '');

  return (
    <form className="form" onSubmit={submit} noValidate aria-describedby="form-status">
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input ref={fieldRefs.name} id="f-name" name="name" autoComplete="name" required value={values.name}
          onChange={(e) => set('name', e.target.value)} onBlur={() => blur('name')} aria-invalid={!!err('name')} aria-describedby="name-error" />
        <p className="field__error" id="name-error">{err('name')}</p>
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input ref={fieldRefs.email} id="f-email" name="email" type="email" inputMode="email" autoComplete="email" required value={values.email}
          onChange={(e) => set('email', e.target.value)} onBlur={() => blur('email')} aria-invalid={!!err('email')} aria-describedby="email-error" />
        <p className="field__error" id="email-error">{err('email')}</p>
      </div>
      <div className="field field--full">
        <label htmlFor="f-company">Company or brand <small>(optional)</small></label>
        <input id="f-company" name="company" autoComplete="organization" value={values.company} onChange={(e) => set('company', e.target.value)} />
      </div>
      {/* honeypot: hidden from people, tempting for bots */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set('website', e.target.value)} />
      </div>
      <fieldset className="field field--full">
        <legend>What do you need? <small>(choose any)</small></legend>
        <div className="chips">
          {serviceNames.map((s) => (
            <label key={s}>
              <input type="checkbox" name="services" value={s} checked={picked.includes(s)}
                onChange={(e) => setPicked((p) => (e.target.checked ? [...p, s] : p.filter((x) => x !== s)))} />
              <span>{SHORT[s] ?? s}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field field--full">
        <label htmlFor="f-message">Tell us about your project</label>
        <textarea ref={fieldRefs.message} id="f-message" name="message" required value={values.message} placeholder="For example: a shoot for our new collection in March, with one influencer."
          onChange={(e) => set('message', e.target.value)} onBlur={() => blur('message')} aria-invalid={!!err('message')} aria-describedby="message-error" />
        <p className="field__error" id="message-error">{err('message')}</p>
      </div>
      <div ref={statusRef} id="form-status" className={`form__status${status.kind && status.kind !== 'sending' ? ` is-${status.kind}` : ''}`} role="status" aria-live="polite" tabIndex={-1}>
        {status.kind === 'success' || status.kind === 'error' ? <span>{status.text}</span> : null}
        {status.mailto ? <> <a href={status.mailto}>Send it by email instead</a>, or write to {site.email}.</> : null}
      </div>
      <div className="form__foot">
        <button className="btn btn--pink" type="submit" disabled={status.kind === 'sending'}>
          <span className="btn__dot" aria-hidden="true" />{status.kind === 'sending' ? 'Sending…' : 'Send enquiry'}
        </button>
      </div>
    </form>
  );
}
