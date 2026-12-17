import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_RECIPIENT = 'softwarelabdehradun@gmail.com';

interface NormalizedLead {
  source: string;
  name: string;
  website: string;
  contact: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  replyTo?: string;
  pagePath?: string;
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidPhone(value: string): boolean {
  const digitsOnly = value.replace(/\D/g, '');
  return digitsOnly.length >= 10 && digitsOnly.length <= 15;
}

function buildWhatsAppUrl(phoneValue: string): string | null {
  const digits = phoneValue.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return null;
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}`;
}

function normalizeHttpUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function parseAndValidateLead(
  raw: Record<string, unknown>,
): { ok: true; lead: NormalizedLead } | { ok: false; error: string } {
  const rawSource = cleanString(raw.source, 100);
  const rawFormType = cleanString(raw.formType, 20).toLowerCase();

  const isContactSource =
    rawSource === 'Contact Page' ||
    rawFormType === 'contact' ||
    (!rawSource && !rawFormType && 'email' in raw && 'message' in raw && !('website' in raw));

  const source =
    rawSource || (isContactSource ? 'Contact Page' : 'Homepage Free SEO Audit');

  const name = cleanString(raw.name, 150);
  if (name.length < 2) {
    return { ok: false, error: 'Please enter your name (at least 2 characters).' };
  }

  const pagePath = cleanString(raw.pagePath, 300) || undefined;
  const service = cleanString(raw.service, 150);
  const message = cleanString(raw.message, 5000);
  const website = cleanString(raw.website ?? raw.websiteOrMapsLink, 500);

  if (isContactSource) {
    const email = cleanString(raw.email, 254);
    const rawContact = cleanString(raw.contact, 254);
    const contactInput = email || rawContact;

    const isContactEmail = EMAIL_REGEX.test(contactInput);
    const isContactPhone = !isContactEmail && isValidPhone(contactInput);

    if (email && !EMAIL_REGEX.test(email)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!email && !isContactEmail && !isContactPhone) {
      return {
        ok: false,
        error: 'Please enter a valid email address or WhatsApp number.',
      };
    }

    const rawPhone = cleanString(raw.phone, 40);
    const phone =
      rawPhone && rawPhone.toLowerCase() !== 'not provided'
        ? rawPhone
        : isContactPhone
          ? contactInput
          : '';
    if (phone && !isValidPhone(phone)) {
      return { ok: false, error: 'Please enter a valid phone / WhatsApp number.' };
    }

    if (message.length < 2 && !website) {
      return { ok: false, error: 'Please share your website link or project overview.' };
    }

    const resolvedEmail = isContactEmail ? contactInput : '';
    const contactDisplay =
      resolvedEmail && phone
        ? `${resolvedEmail} / ${phone}`
        : resolvedEmail || phone;

    return {
      ok: true,
      lead: {
        source,
        name,
        website,
        contact: contactDisplay,
        email: resolvedEmail,
        phone,
        service: service || 'General Inquiry',
        message,
        replyTo: resolvedEmail ? sanitizeHeader(resolvedEmail) : undefined,
        pagePath,
      },
    };
  }

  if (!website || (!website.includes('.') && !website.toLowerCase().includes('http'))) {
    return { ok: false, error: 'Please enter a valid website domain or Google Maps link.' };
  }

  const contact = cleanString(raw.contact ?? raw.whatsappOrEmail, 254);
  const isEmail = EMAIL_REGEX.test(contact);
  if (!isEmail && !isValidPhone(contact)) {
    return {
      ok: false,
      error: 'Please enter a valid WhatsApp number (10+ digits) or email address.',
    };
  }

  return {
    ok: true,
    lead: {
      source,
      name,
      website,
      contact,
      email: isEmail ? contact : '',
      phone: isEmail ? '' : contact,
      service: service || 'Free 3-Minute AI Visibility & Local SEO Audit',
      message,
      replyTo: isEmail ? sanitizeHeader(contact) : undefined,
      pagePath,
    },
  };
}

function renderContactHtml(lead: NormalizedLead): string {
  const parts: string[] = [];

  if (lead.email) {
    parts.push(
      `<a href="mailto:${escapeHtml(lead.email)}" style="color:#2563eb;text-decoration:underline;">${escapeHtml(lead.email)}</a>`,
    );
  }

  const phoneValue = lead.phone || (!lead.email ? lead.contact : '');
  if (phoneValue) {
    const waUrl = buildWhatsAppUrl(phoneValue);
    if (waUrl) {
      parts.push(
        `${escapeHtml(phoneValue)} (<a href="${escapeHtml(waUrl)}" style="color:#16a34a;font-weight:600;text-decoration:underline;">Open WhatsApp</a>)`,
      );
    } else {
      parts.push(escapeHtml(phoneValue));
    }
  }

  return parts.length > 0 ? parts.join(' &middot; ') : escapeHtml(lead.contact);
}

function buildEmailContent(lead: NormalizedLead) {
  const submittedAtIst = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const subject = sanitizeHeader(`[New Lead] ${lead.source} — ${lead.name}`);
  const safeWebsiteUrl = lead.website ? normalizeHttpUrl(lead.website) : null;
  const waUrl = lead.phone ? buildWhatsAppUrl(lead.phone) : null;

  const textLines: string[] = [
    `Source: ${lead.source}`,
    `Name: ${lead.name}`,
    `Website / Maps Link: ${lead.website || 'Not separately provided (see message)'}`,
    `WhatsApp / Email: ${lead.contact}`,
    ...(waUrl ? [`WhatsApp Direct Link: ${waUrl}`] : []),
    ...(lead.service ? [`Service: ${lead.service}`] : []),
    ...(lead.message ? [`Message / Overview:\n${lead.message}`] : []),
    ...(lead.pagePath ? [`Page Path: ${lead.pagePath}`] : []),
    `Submitted At (IST): ${submittedAtIst}`,
  ];

  const htmlRows: Array<{ label: string; valueHtml: string }> = [
    { label: 'Name', valueHtml: escapeHtml(lead.name) },
    {
      label: 'Website / Maps Link',
      valueHtml: safeWebsiteUrl
        ? `<a href="${escapeHtml(safeWebsiteUrl)}" style="color:#2563eb;text-decoration:underline;">${escapeHtml(lead.website)}</a>`
        : escapeHtml(lead.website || 'Provided in overview below'),
    },
    { label: 'WhatsApp / Email', valueHtml: renderContactHtml(lead) },
    ...(lead.service
      ? [{ label: 'Service Interest', valueHtml: escapeHtml(lead.service) }]
      : []),
    ...(lead.message
      ? [{ label: 'Message / Overview', valueHtml: escapeHtml(lead.message) }]
      : []),
    {
      label: 'Page Source',
      valueHtml: escapeHtml(
        lead.pagePath ? `${lead.source} (${lead.pagePath})` : lead.source,
      ),
    },
    { label: 'Timestamp (IST)', valueHtml: escapeHtml(submittedAtIst) },
  ];

  const rowsMarkup = htmlRows
    .map(
      ({ label, valueHtml }) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#334155;width:190px;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#0f172a;white-space:pre-wrap;word-break:break-word;">
            ${valueHtml}
          </td>
        </tr>`,
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#0b1b34;padding:20px 24px;color:#ffffff;">
        <p style="margin:0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;font-weight:700;">
          www.thesoftwarelab.in
        </p>
        <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;">
          ${escapeHtml(lead.source)}
        </h1>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
        ${rowsMarkup}
      </table>
    </div>
  </body>
</html>`;

  return { subject, text: textLines.join('\n'), html };
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request payload.' },
      { status: 400 },
    );
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 },
    );
  }

  const body = rawBody as Record<string, unknown>;

  // Honeypot check: silently accept bot submissions without sending mail.
  if (
    cleanString(body._gotcha, 100) ||
    cleanString(body.companyFax, 100) ||
    cleanString(body.honeypot, 100)
  ) {
    return NextResponse.json({ ok: true });
  }

  const validated = parseAndValidateLead(body);
  if (!validated.ok) {
    return NextResponse.json({ ok: false, error: validated.error }, { status: 400 });
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (!smtpUser || !smtpPass) {
    console.error('[api/lead] Missing SMTP_USER or SMTP_PASS environment variables.');
    return NextResponse.json(
      { ok: false, error: 'Email delivery is not configured on the server.' },
      { status: 500 },
    );
  }

  const portStr = process.env.SMTP_PORT || '465';
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(portStr),
    secure: portStr === '465',
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const to =
    process.env.LEAD_RECEIVER_EMAIL?.trim() ||
    smtpUser ||
    DEFAULT_RECIPIENT;
  const from = `"Software Lab Leads" <${smtpUser}>`;
  const { subject, text, html } = buildEmailContent(validated.lead);

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo: validated.lead.replyTo,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[api/lead] Failed to send email via Nodemailer:', error);
    return NextResponse.json(
      {
        ok: false,
        error: 'Could not send your request right now. Please reach out via WhatsApp or email directly.',
      },
      { status: 500 },
    );
  }
}
