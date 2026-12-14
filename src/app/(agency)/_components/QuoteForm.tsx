'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { PRESELECT_EVENT, QUOTE_SERVICES, type QuoteServiceSlug } from '@/data/quoteServices';
import { trackLead } from '@/lib/tracking';
import {
  PACKAGE_PRESELECT_EVENT,
  VIDEO_PACKAGES,
  VIDEO_SHOOT_WINDOWS,
  VIDEO_TRADES,
  type VideoPackageSlug,
} from '@/data/videoQuote';

type Fields = {
  name: string;
  company: string;
  phone: string;
  email: string;
  comment: string;
};

type RequiredField = Exclude<keyof Fields, 'comment'>;

// Extra fields shown only with variant="video" (the /video page).
type VideoFields = {
  trade: string;
  city: string;
  website: string;
  package: string;
  shoot_window: string;
};

type VideoRequiredField = 'trade' | 'city' | 'package';
type ErrorKey = RequiredField | VideoRequiredField;

const EMPTY_VIDEO: VideoFields = { trade: '', city: '', website: '', package: '', shoot_window: '' };

type Status = 'idle' | 'sending' | 'success' | 'error';

const EMPTY: Fields = { name: '', company: '', phone: '', email: '', comment: '' };

// Real people take longer than this to fill the form; faster submits are treated as bots.
const MIN_FILL_MS = 3000;

function validate(f: Fields): Partial<Record<RequiredField, string>> {
  const errors: Partial<Record<RequiredField, string>> = {};
  if (!f.name.trim()) errors.name = 'Please enter your name.';
  if (!f.company.trim()) errors.company = 'Please enter your company name.';
  if (f.phone.replace(/\D/g, '').length < 10) errors.phone = 'Please enter a valid phone number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) errors.email = 'Please enter a valid email.';
  return errors;
}

function validateVideo(v: VideoFields): Partial<Record<VideoRequiredField, string>> {
  const errors: Partial<Record<VideoRequiredField, string>> = {};
  if (!v.trade) errors.trade = 'Please choose your trade.';
  if (!v.city.trim()) errors.city = 'Please enter your city.';
  if (!v.package) errors.package = 'Please choose a package.';
  return errors;
}

const isServiceSlug = (value: string | null): value is QuoteServiceSlug =>
  QUOTE_SERVICES.some((s) => s.slug === value);

const packageLabel = (slug: string | null) =>
  VIDEO_PACKAGES.find((p) => p.slug === (slug as VideoPackageSlug))?.label;

type QuoteFormProps = {
  // "video" adds trade, city, website, package and shoot window, and hides the service chips.
  variant?: 'default' | 'video';
  submitLabel?: string;
  successMessage?: string;
};

export default function QuoteForm({
  variant = 'default',
  submitLabel = 'Get My Quote',
  successMessage = "Thanks, we'll be in touch.",
}: QuoteFormProps = {}) {
  const isVideo = variant === 'video';
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [video, setVideo] = useState<VideoFields>(EMPTY_VIDEO);
  const [services, setServices] = useState<QuoteServiceSlug[]>([]);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const sending = useRef(false);

  // Video form: pre-select a package from ?package=<slug> on load, or from a package card click.
  useEffect(() => {
    if (!isVideo) return;
    const preselect = (slug: string | null) => {
      const label = packageLabel(slug);
      if (label) {
        setVideo((prev) => ({ ...prev, package: label }));
        setErrors((prev) => ({ ...prev, package: undefined }));
      }
    };

    preselect(new URLSearchParams(window.location.search).get('package'));

    const onPreselect = (e: Event) => preselect((e as CustomEvent<string>).detail);
    window.addEventListener(PACKAGE_PRESELECT_EVENT, onPreselect);
    return () => window.removeEventListener(PACKAGE_PRESELECT_EVENT, onPreselect);
  }, [isVideo]);

  // Pre-select a chip from ?service=<slug> on load, or from a service card click.
  useEffect(() => {
    const preselect = (slug: string | null) => {
      if (isServiceSlug(slug)) {
        setServices((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
      }
    };

    preselect(new URLSearchParams(window.location.search).get('service'));

    const onPreselect = (e: Event) => preselect((e as CustomEvent<string>).detail);
    window.addEventListener(PRESELECT_EVENT, onPreselect);
    return () => window.removeEventListener(PRESELECT_EVENT, onPreselect);
  }, []);

  const update = (key: keyof Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFields((prev) => ({ ...prev, [key]: e.target.value }));
    if (key !== 'comment' && errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const updateVideo = (key: keyof VideoFields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setVideo((prev) => ({ ...prev, [key]: e.target.value }));
    if ((key === 'trade' || key === 'city' || key === 'package') && errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const toggleService = (slug: QuoteServiceSlug) => {
    setServices((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending.current) return;

    // Bots fill the hidden field; pretend success and drop the submission.
    if (honeypot) {
      setStatus('success');
      return;
    }

    const found = { ...validate(fields), ...(isVideo ? validateVideo(video) : {}) };
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // Submitted too soon after page load: treat as a bot the same way.
    const elapsedMs = Math.round(performance.now());
    if (elapsedMs < MIN_FILL_MS) {
      setStatus('success');
      return;
    }

    sending.current = true;
    setStatus('sending');

    const serviceLabels = QUOTE_SERVICES.filter((s) => services.includes(s.slug)).map((s) => s.label);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...fields,
          services: serviceLabels,
          ...(isVideo ? { form: 'video', ...video } : {}),
          page: window.location.pathname,
          lym_hp_field: honeypot,
          elapsed_ms: elapsedMs,
        }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean } | null;

      if (!response.ok || !data?.ok) {
        throw new Error(`Quote request failed with status ${response.status}`);
      }

      // TRACKING: GA4 generate_lead + Meta Lead (success only; no-op without consent). No personal data.
      // On /video the package name goes along as content_name.
      if (isVideo) trackLead(serviceLabels, video.package);
      else trackLead(serviceLabels);

      setStatus('success');
    } catch (error) {
      console.error('Quote submit failed:', error);
      setStatus('error');
    } finally {
      sending.current = false;
    }
  };

  if (status === 'success') {
    return (
      <div className="notice" role="status">
        <p>{successMessage}</p>
      </div>
    );
  }

  const aria = (key: RequiredField) => ({
    id: `quote-${key}`,
    name: key,
    maxLength: 200,
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `quote-${key}-error` : undefined,
  });

  const videoAria = (key: keyof VideoFields) => {
    const err = key === 'trade' || key === 'city' || key === 'package' ? errors[key] : undefined;
    return {
      id: `quote-${key}`,
      name: key,
      'aria-invalid': Boolean(err),
      'aria-describedby': err ? `quote-${key}-error` : undefined,
    };
  };

  const field = (key: ErrorKey | 'website' | 'shoot_window', label: string, input: React.ReactNode, required = true) => (
    <div className="field">
      <label htmlFor={`quote-${key}`}>
        {label} {required ? <span className="req">*</span> : null}
      </label>
      {input}
      {key !== 'website' && key !== 'shoot_window' && errors[key] ? (
        <p id={`quote-${key}-error`} className="err">
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="slip">
      <div className="grid2">
        {field('name', 'Your name', (
          <input type="text" autoComplete="name" value={fields.name} onChange={update('name')} {...aria('name')} />
        ))}
        {field('company', 'Company name', (
          <input type="text" autoComplete="organization" value={fields.company} onChange={update('company')} {...aria('company')} />
        ))}
        {field('phone', 'Phone', (
          <input type="tel" autoComplete="tel" inputMode="tel" value={fields.phone} onChange={update('phone')} {...aria('phone')} />
        ))}
        {field('email', 'Email', (
          <input type="email" autoComplete="email" value={fields.email} onChange={update('email')} {...aria('email')} />
        ))}
      </div>

      {isVideo ? (
        <div className="grid2" style={{ marginTop: '1.1rem' }}>
          {field('trade', 'Trade', (
            <select value={video.trade} onChange={updateVideo('trade')} {...videoAria('trade')}>
              <option value="" disabled>Choose your trade</option>
              {VIDEO_TRADES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          ))}
          {field('city', 'City', (
            <input type="text" autoComplete="address-level2" maxLength={200} value={video.city} onChange={updateVideo('city')} {...videoAria('city')} />
          ))}
          {field('website', 'Website or Instagram', (
            <input type="text" autoComplete="url" maxLength={200} value={video.website} onChange={updateVideo('website')} {...videoAria('website')} />
          ), false)}
          {field('package', 'Package', (
            <select value={video.package} onChange={updateVideo('package')} {...videoAria('package')}>
              <option value="" disabled>Choose a package</option>
              {VIDEO_PACKAGES.map((p) => <option key={p.slug} value={p.label}>{p.label}</option>)}
            </select>
          ))}
          {field('shoot_window', 'Best shoot window', (
            <select value={video.shoot_window} onChange={updateVideo('shoot_window')} {...videoAria('shoot_window')}>
              <option value="">No preference</option>
              {VIDEO_SHOOT_WINDOWS.map((w) => <option key={w} value={w}>{w}</option>)}
            </select>
          ), false)}
        </div>
      ) : (
      <fieldset className="fieldset">
        <legend>What do you need help with?</legend>
        <div className="chips">
          {QUOTE_SERVICES.map((s) => {
            const selected = services.includes(s.slug);
            return (
              <button
                key={s.slug}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleService(s.slug)}
                className="chip"
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </fieldset>
      )}

      <div className="field" style={{ marginTop: '1.4rem' }}>
        <label htmlFor="quote-comment">
          Leave a comment
        </label>
        <textarea
          id="quote-comment"
          name="comment"
          rows={4}
          maxLength={2000}
          value={fields.comment}
          onChange={update('comment')}
        />
      </div>

      {/* Honeypot: hidden from people, visible to bots. Name and label are deliberately
          meaningless so browser autofill and password managers leave it empty. */}
      <div aria-hidden="true" className="hp">
        <label htmlFor="lym_hp_field">Leave this field empty</label>
        <input
          id="lym_hp_field"
          name="lym_hp_field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          data-1p-ignore
          data-lpignore="true"
          data-bwignore
          data-form-type="other"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {status === 'error' ? (
        <p className="form-error" role="alert">
          Something went wrong — email us at hello@yourlead.io or call +1 647 704 1489.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn btn--primary"
      >
        {status === 'sending' ? 'Sending...' : submitLabel}
      </button>
      <p className="consent">
        By submitting, you agree we can contact you about your request. See our{' '}
        <Link href="/privacy">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
