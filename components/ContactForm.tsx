'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { trackEvent, trackLeadConversion } from '@/lib/analytics';

const SERVICE_QUERY_MAP: Record<string, string> = {
  'web-development': 'Custom Website & Web App',
  'seo-retainer': 'SEO, AEO & Google Ads',
  'tracking-setup': 'Web Analytics & GA4 Tracking',
  'custom-erp': 'Custom Software & Higher Education ERP',
  'local-growth': 'Dehradun Growth & AI Visibility Audit',
  audit: 'Free 3-Min AI Visibility & SEO Audit',
};

const DEFAULT_SERVICE = 'Free 3-Min AI Visibility & SEO Audit';

function ContactFormInner() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service');
  const mappedService = (serviceParam && SERVICE_QUERY_MAP[serviceParam]) || DEFAULT_SERVICE;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: mappedService,
    message: '',
  });

  useEffect(() => {
    if (serviceParam && SERVICE_QUERY_MAP[serviceParam]) {
      setFormData((prev) => ({ ...prev, service: SERVICE_QUERY_MAP[serviceParam] }));
    }
  }, [serviceParam]);

  const [companyFax, setCompanyFax] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const hasStartedRef = useRef(false);

  const handleFormStart = () => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    trackEvent('audit_form_start', {
      form_source: 'Contact Page',
      page_path: typeof window !== 'undefined' ? window.location.pathname : '/contact',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      setValidationError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError('Please enter a valid work email address.');
      return;
    }
    if (trimmedMessage.length < 2) {
      setValidationError('Please share your website link or project overview.');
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
          source: 'Contact Page',
          name: trimmedName,
          email: trimmedEmail,
          contact: trimmedEmail,
          phone: formData.phone.trim(),
          service: formData.service,
          message: trimmedMessage,
          companyFax,
          pagePath: typeof window !== 'undefined' ? window.location.pathname : '/contact',
        }),
      });

      if (response.ok) {
        trackLeadConversion({
          formSource: 'Contact Page',
          pagePath: typeof window !== 'undefined' ? window.location.pathname : '/contact',
        });
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: mappedService,
          message: '',
        });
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
      <h2 className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
        Send Project or Audit Inquiry
      </h2>
      <p className="mt-1.5 text-sm text-[#475569]">
        Fill out this brief form and we will respond within one business day.
      </p>

      {status === 'success' && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-[#0F172A]"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2563EB]" />
          <span>Thank you! Your message has been sent. We will get back to you shortly.</span>
        </div>
      )}

      {validationError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-950"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-amber-700" />
          <span>{validationError}</span>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-rose-600" />
          <span>
            Could not submit form. Please reach out via{' '}
            <a
              href="https://wa.me/919870871386?text=Hello%20Software%20Lab,%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('whatsapp_click', {
                  location: 'contact_form_error',
                  page_path: typeof window !== 'undefined' ? window.location.pathname : '/contact',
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

      <form onSubmit={handleSubmit} onFocusCapture={handleFormStart} className="mt-5 space-y-4">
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Your Name *
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Rahul Sharma"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Work Email *
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="name@organization.com"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/15"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Phone / WhatsApp
            </label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Project Interest
            </label>
            <select
              id="service"
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/15"
            >
              <option value="Free 3-Min AI Visibility & SEO Audit">
                Free 3-Min AI Visibility &amp; SEO Audit
              </option>
              <option value="Dehradun Growth & AI Visibility Audit">
                Dehradun Growth &amp; AI Visibility Audit
              </option>
              <option value="SEO, AEO & Google Ads">SEO, AEO &amp; Google Ads</option>
              <option value="Custom Website & Web App">Custom Website &amp; Web App</option>
              <option value="Web Analytics & GA4 Tracking">Web Analytics &amp; GA4 Tracking</option>
              <option value="Custom Software & Higher Education ERP">
                Custom Software &amp; Higher Education ERP
              </option>
              <option value="Other Custom Software">Other Custom Software</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
            Website URL / Project Overview *
          </label>
          <textarea
            id="message"
            required
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Share your website link, goals, or requirements..."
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
              <Loader2 className="size-4 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Inquiry</span>
              <ArrowUpRight className="size-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default function ContactForm() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
            Send Project or Audit Inquiry
          </h2>
          <p className="mt-1.5 text-sm text-[#475569]">Loading inquiry form...</p>
        </div>
      }
    >
      <ContactFormInner />
    </Suspense>
  );
}
