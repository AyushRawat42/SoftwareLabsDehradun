'use client';

import { useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { trackEvent, trackLeadConversion } from '@/lib/analytics';

export default function AuditRequestForm() {
  const [name, setName] = useState('');
  const [website, setWebsite] = useState('');
  const [contact, setContact] = useState('');
  const [companyFax, setCompanyFax] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const hasStartedRef = useRef(false);

  const handleFormStart = () => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    trackEvent('audit_form_start', {
      form_source: 'Homepage Free SEO Audit',
      page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    });
  };

  const validate = () => {
    const trimmedName = name.trim();
    const trimmedWebsite = website.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      return 'Please enter your name.';
    }
    if (!trimmedWebsite || (!trimmedWebsite.includes('.') && !trimmedWebsite.toLowerCase().includes('http'))) {
      return 'Please enter your website domain or Google Maps link.';
    }
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/\D/g, '');
    const looksLikePhone = digitsOnly.length >= 10 && digitsOnly.length <= 15;

    if (!looksLikeEmail && !looksLikePhone) {
      return 'Please enter a valid WhatsApp number (10+ digits) or email address.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setValidationError(err);
      return;
    }

    setValidationError(null);
    setStatus('submitting');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          source: 'Homepage Free SEO Audit',
          name: name.trim(),
          website: website.trim(),
          contact: contact.trim(),
          service: 'Free 3-Minute AI Visibility & Local SEO Audit',
          companyFax,
          pagePath: typeof window !== 'undefined' ? window.location.pathname : '/',
        }),
      });

      if (response.ok) {
        trackLeadConversion({
          formSource: 'Homepage Free SEO Audit',
          pagePath: typeof window !== 'undefined' ? window.location.pathname : '/',
        });
        setStatus('success');
        setName('');
        setWebsite('');
        setContact('');
        setCompanyFax('');
      } else {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        if (response.status === 400 && data?.error) {
          setValidationError(data.error);
          setStatus('idle');
        } else {
          setStatus('error');
        }
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 text-[#0F172A] shadow-xl shadow-slate-900/5 sm:p-8">
      {status === 'success' ? (
        <div
          role="status"
          className="rounded-xl border border-blue-200 bg-blue-50 p-5 text-[#0F172A]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#2563EB]" />
            <div>
              <p className="font-display text-base font-bold">
                Audit request received!
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-700">
                Thank you. Within 24 hours, I’ll personally record and send your 3-minute AI &amp; Local SEO video breakdown.
              </p>
              <button
                type="button"
                onClick={() => {
                  hasStartedRef.current = false;
                  setStatus('idle');
                }}
                className="mt-4 text-xs font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]"
              >
                Submit another website
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          onFocusCapture={handleFormStart}
          noValidate
          className="space-y-4"
        >
          <input
            type="text"
            name="companyFax"
            value={companyFax}
            onChange={(e) => setCompanyFax(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          {validationError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-950"
            >
              <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-700" />
              <span>{validationError}</span>
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900"
            >
              <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-rose-600" />
              <span>
                Could not submit right now. Please send your link directly via{' '}
                <a
                  href="https://wa.me/919870871386?text=Hello%20Software%20Lab,%20I%20would%20like%20my%20free%203-minute%20AI%20Visibility%20Audit."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      location: 'audit_form_error',
                      page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
                    })
                  }
                  className="font-semibold underline"
                >
                  WhatsApp (+91 98708 71386)
                </a>{' '}
                or email{' '}
                <a
                  href="mailto:softwarelabdehradun@gmail.com"
                  className="font-semibold underline"
                >
                  softwarelabdehradun@gmail.com
                </a>
                .
              </span>
            </div>
          )}

          <div>
            <label htmlFor="audit-name" className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Name *
            </label>
            <input
              id="audit-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Dr. Ankit Verma"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label htmlFor="audit-website" className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Business Website / Google Maps Link *
            </label>
            <input
              id="audit-website"
              name="website"
              type="text"
              required
              autoComplete="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="e.g. https://yourclinic.in or Google Maps link"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label htmlFor="audit-contact" className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              WhatsApp Number or Email *
            </label>
            <input
              id="audit-contact"
              name="contact"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="e.g. +91 98765 43210 or you@business.com"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-4 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                <span>Sending Request...</span>
              </>
            ) : (
              <>
                <span>Send Me My Free Audit</span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </>
            )}
          </button>

          <p className="text-center text-xs text-slate-500">
            100% free custom video audit. No spam, no obligations.
          </p>
        </form>
      )}
    </div>
  );
}
