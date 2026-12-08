import nodemailer from 'nodemailer';

interface ApiRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: Record<string, unknown>) => void;
  setHeader: (name: string, value: string) => void;
}

const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REVIEWS_PER_IP = 3;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= MAX_REVIEWS_PER_IP) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function getClientIp(req: ApiRequest): string {
  const fwd = req.headers?.['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  if (Array.isArray(fwd) && fwd[0]) {
    return fwd[0].split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function stripHeaderBreaks(value: string): string {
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

const RATING_LABELS: Record<number, string> = {
  1: 'Needs Improvement',
  2: 'Fair',
  3: 'Satisfactory',
  4: 'Very Good',
  5: 'Excellent',
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many submissions. Please wait a few minutes before trying again.',
    });
  }

  const rawBody =
    typeof req.body === 'string'
      ? (() => {
          try {
            return JSON.parse(req.body) as Record<string, unknown>;
          } catch {
            return null;
          }
        })()
      : req.body && typeof req.body === 'object'
        ? (req.body as Record<string, unknown>)
        : null;

  if (!rawBody) {
    return res.status(400).json({ ok: false, error: 'Invalid request payload.' });
  }

  // Silent honeypot check against automated bots
  if (typeof rawBody._website === 'string' && rawBody._website.trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const ratingRaw = Number(rawBody.rating);
  if (!Number.isInteger(ratingRaw) || ratingRaw < 1 || ratingRaw > 5) {
    return res.status(400).json({
      ok: false,
      error: 'Please select a valid star rating between 1 and 5.',
    });
  }

  const reviewerName =
    typeof rawBody.reviewerName === 'string' ? stripHeaderBreaks(rawBody.reviewerName) : '';
  const organisation =
    typeof rawBody.organisation === 'string' ? stripHeaderBreaks(rawBody.organisation) : '';
  const projectRef =
    typeof rawBody.projectRef === 'string' ? stripHeaderBreaks(rawBody.projectRef) : '';
  const email =
    typeof rawBody.email === 'string' ? stripHeaderBreaks(rawBody.email) : '';
  const comment =
    typeof rawBody.comment === 'string' ? rawBody.comment.trim() : '';
  const consentToPublish = Boolean(rawBody.consentToPublish);

  if (reviewerName.length < 2 || reviewerName.length > 100) {
    return res.status(400).json({
      ok: false,
      error: 'Please enter your name or initials (2–100 characters).',
    });
  }
  if (organisation.length > 140) {
    return res.status(400).json({ ok: false, error: 'Organisation name is too long.' });
  }
  if (projectRef.length > 140) {
    return res.status(400).json({ ok: false, error: 'Project or service category is too long.' });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && (email.length > 180 || !emailRegex.test(email))) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (comment.length < 10 || comment.length > 1200) {
    return res.status(400).json({
      ok: false,
      error: 'Please write a review between 10 and 1,200 characters.',
    });
  }

  const smtpHost = process.env.SMTP_HOST || 'mail.nilehorizongeneraltrading.com';
  const smtpPort = Number(process.env.SMTP_PORT || '465');
  const smtpUser = process.env.SMTP_USER || 'contact@nilehorizongeneraltrading.com';
  const smtpPass = process.env.SMTP_PASS;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'contact@nilehorizongeneraltrading.com';

  if (!smtpPass) {
    return res.status(503).json({
      ok: false,
      notConfigured: true,
      error: 'Direct email dispatch is not configured yet.',
    });
  }

  const starsVisual = `${'★'.repeat(ratingRaw)}${'☆'.repeat(5 - ratingRaw)}`;
  const ratingLabel = RATING_LABELS[ratingRaw] || '';
  const subject = `[Pending Review] ${ratingRaw}/5 Stars — ${organisation || reviewerName}`;

  const textBody = [
    'New Client Review Submission [PENDING APPROVAL] — Nile Horizon General Trading PLC',
    '==================================================================================',
    `Rating: ${ratingRaw}/5 (${starsVisual} — ${ratingLabel})`,
    `Reviewer: ${reviewerName}`,
    ...(organisation ? [`Organisation: ${organisation}`] : []),
    ...(projectRef ? [`Project / Service: ${projectRef}`] : []),
    `Private Verification Email: ${email || 'Not provided'}`,
    `Permission to Publish After Verification: ${consentToPublish ? 'Yes' : 'No (internal feedback only)'}`,
    '',
    'Review Comment:',
    comment,
    '',
    'Note: For security, reviews are never published automatically.',
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #112136; max-width: 600px; margin: 0 auto; border: 1px solid #d9e2ec; border-radius: 10px; overflow: hidden;">
      <div style="background: #112136; color: #e3a734; padding: 20px 24px; border-bottom: 3px solid #e3a734;">
        <h2 style="margin: 0; font-size: 19px;">New Client Review &middot; Pending Approval</h2>
        <p style="margin: 4px 0 0; font-size: 12px; color: #cbd5e1; letter-spacing: 0.08em; text-transform: uppercase;">
          Nile Horizon General Trading PLC &middot; Verified Feedback Desk
        </p>
      </div>
      <div style="padding: 24px; background: #ffffff;">
        <div style="margin-bottom: 18px; padding: 12px 16px; background: #fef9ec; border: 1px solid #f2d48a; border-radius: 8px; text-align: center;">
          <div style="font-size: 26px; color: #d99a2e; letter-spacing: 3px;">${starsVisual}</div>
          <div style="margin-top: 4px; font-size: 13px; font-weight: 700; color: #112136;">
            ${ratingRaw} / 5 &mdash; ${escapeHtml(ratingLabel)}
          </div>
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 7px 12px 7px 0; color: #475569; font-weight: bold; width: 160px; vertical-align: top;">Reviewer:</td>
            <td style="padding: 7px 0; color: #0f172a;">${escapeHtml(reviewerName)}</td>
          </tr>
          ${
            organisation
              ? `<tr>
                  <td style="padding: 7px 12px 7px 0; color: #475569; font-weight: bold; vertical-align: top;">Organisation:</td>
                  <td style="padding: 7px 0; color: #0f172a;">${escapeHtml(organisation)}</td>
                </tr>`
              : ''
          }
          ${
            projectRef
              ? `<tr>
                  <td style="padding: 7px 12px 7px 0; color: #475569; font-weight: bold; vertical-align: top;">Project / Service:</td>
                  <td style="padding: 7px 0; color: #0f172a;">${escapeHtml(projectRef)}</td>
                </tr>`
              : ''
          }
          <tr>
            <td style="padding: 7px 12px 7px 0; color: #475569; font-weight: bold; vertical-align: top;">Private Email:</td>
            <td style="padding: 7px 0; color: #0f172a;">${
              email
                ? `<a href="mailto:${escapeHtml(email)}" style="color: #0e5a8d; text-decoration: none;">${escapeHtml(email)}</a>`
                : 'Not provided'
            }</td>
          </tr>
          <tr>
            <td style="padding: 7px 12px 7px 0; color: #475569; font-weight: bold; vertical-align: top;">Publish Consent:</td>
            <td style="padding: 7px 0; color: #0f172a;">${
              consentToPublish ? 'Yes (after verification)' : 'No &mdash; internal feedback only'
            }</td>
          </tr>
        </table>
        <div style="margin-top: 18px; padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
          <div style="font-size: 11px; font-weight: bold; color: #475569; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px;">
            Review Comment
          </div>
          <div style="font-size: 14px; line-height: 1.6; color: #0f172a; white-space: pre-wrap;">${escapeHtml(comment)}</div>
        </div>
        <p style="margin-top: 16px; font-size: 11.5px; color: #64748b;">
          <strong>Security Notice:</strong> This review is <em>not</em> displayed publicly until verified and approved by Nile Horizon management. Never publish the submitter&rsquo;s private email address.
        </p>
      </div>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    await transporter.sendMail({
      from: `"Nile Horizon Website" <${smtpUser}>`,
      to: toEmail,
      ...(email ? { replyTo: email } : {}),
      subject,
      text: textBody,
      html: htmlBody,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[api/review] SMTP dispatch error:', err instanceof Error ? err.message : err);
    return res.status(502).json({
      ok: false,
      error: 'Unable to send your review right now. Please try again shortly or email us directly.',
    });
  }
}
