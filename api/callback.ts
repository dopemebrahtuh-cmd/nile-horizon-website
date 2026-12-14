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

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_IP = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_IP) {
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

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many requests. Please wait a few minutes and try again.',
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

  // Silent honeypot check for automated bots
  if (typeof rawBody._website === 'string' && rawBody._website.trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const entityName =
    typeof rawBody.entityName === 'string' ? stripHeaderBreaks(rawBody.entityName) : '';
  const contactName =
    typeof rawBody.contactName === 'string' ? stripHeaderBreaks(rawBody.contactName) : '';
  const executiveEmail =
    typeof rawBody.executiveEmail === 'string'
      ? stripHeaderBreaks(rawBody.executiveEmail)
      : '';
  const phone =
    typeof rawBody.phone === 'string' ? stripHeaderBreaks(rawBody.phone) : '';
  const inquiryType =
    typeof rawBody.inquiryType === 'string' ? stripHeaderBreaks(rawBody.inquiryType) : '';
  const bidDeadline =
    typeof rawBody.bidDeadline === 'string' ? stripHeaderBreaks(rawBody.bidDeadline) : '';
  const discipline =
    typeof rawBody.discipline === 'string' ? stripHeaderBreaks(rawBody.discipline) : '';
  const projectScope =
    typeof rawBody.projectScope === 'string' ? rawBody.projectScope.trim() : '';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!entityName || entityName.length > 150) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid Company / Organization name.' });
  }
  if (contactName.length > 150) {
    return res.status(400).json({ ok: false, error: 'Contact name & title is too long.' });
  }
  if (!executiveEmail || executiveEmail.length > 200 || !emailRegex.test(executiveEmail)) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
  }
  if (phone.length > 40) {
    return res.status(400).json({ ok: false, error: 'Phone number is too long.' });
  }
  if (inquiryType.length > 150) {
    return res.status(400).json({ ok: false, error: 'Inquiry classification is too long.' });
  }
  if (bidDeadline.length > 40) {
    return res.status(400).json({ ok: false, error: 'Bid submission deadline is invalid.' });
  }
  if (!discipline || discipline.length > 150) {
    return res.status(400).json({ ok: false, error: 'Please select an infrastructure discipline.' });
  }
  if (!projectScope || projectScope.length < 6 || projectScope.length > 4000) {
    return res.status(400).json({ ok: false, error: 'Please include a brief project scope message.' });
  }

  // Optional Tender / BOQ / Drawing attachment (max 3 MB raw file)
  const ALLOWED_EXTENSIONS = new Set([
    '.pdf',
    '.dwg',
    '.dxf',
    '.doc',
    '.docx',
    '.xls',
    '.xlsx',
    '.zip',
    '.png',
    '.jpg',
    '.jpeg',
  ]);
  const MAX_ATTACHMENT_BYTES = 3 * 1024 * 1024;
  let mailAttachment: { filename: string; content: Buffer; contentType?: string } | null = null;

  if (rawBody.attachment && typeof rawBody.attachment === 'object') {
    const att = rawBody.attachment as Record<string, unknown>;
    const rawName = typeof att.filename === 'string' ? stripHeaderBreaks(att.filename) : '';
    const base64 = typeof att.contentBase64 === 'string' ? att.contentBase64.trim() : '';
    const contentType =
      typeof att.contentType === 'string' ? stripHeaderBreaks(att.contentType) : undefined;

    const safeFilename = rawName.replace(/[^a-zA-Z0-9._ -]/g, '_').slice(0, 120);
    const dotIdx = safeFilename.lastIndexOf('.');
    const ext = dotIdx >= 0 ? safeFilename.slice(dotIdx).toLowerCase() : '';

    if (!safeFilename || !ALLOWED_EXTENSIONS.has(ext)) {
      return res.status(400).json({
        ok: false,
        error: 'Unsupported attachment file type. Please attach PDF, DWG, DXF, Office, image, or ZIP files.',
      });
    }
    if (!base64 || base64.length > Math.ceil(MAX_ATTACHMENT_BYTES * 1.4)) {
      return res.status(400).json({
        ok: false,
        error: 'Attachment exceeds the 3 MB size limit. Please email larger files directly.',
      });
    }
    const buf = Buffer.from(base64, 'base64');
    if (buf.byteLength === 0 || buf.byteLength > MAX_ATTACHMENT_BYTES) {
      return res.status(400).json({
        ok: false,
        error: 'Attachment exceeds the 3 MB size limit. Please email larger files directly.',
      });
    }
    mailAttachment = {
      filename: safeFilename,
      content: buf,
      contentType: contentType && contentType.length < 100 ? contentType : undefined,
    };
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

  const subject = inquiryType
    ? `${inquiryType} (${discipline}) — ${entityName}`
    : `Engineering Consultation (${discipline}) — ${entityName}`;
  const textBody = [
    'New Engineering Consultation — Nile Horizon General Trading PLC',
    '===============================================================',
    `Company / Organization: ${entityName}`,
    ...(contactName ? [`Contact Name & Title: ${contactName}`] : []),
    `Email: ${executiveEmail}`,
    `Phone: ${phone || 'Not provided'}`,
    ...(inquiryType ? [`Inquiry Classification: ${inquiryType}`] : []),
    ...(bidDeadline ? [`Bid Submission Deadline: ${bidDeadline}`] : []),
    `Infrastructure Discipline: ${discipline}`,
    '',
    'Project Scope / Technical Requirements:',
    projectScope,
  ].join('\n');

  const sanitizedTel = phone.replace(/(?!^\+)[^\d]/g, '');
  const phoneHtml =
    phone && sanitizedTel.replace(/\+/g, '').length >= 5
      ? `<a href="tel:${escapeHtml(sanitizedTel)}" style="color: #0e5a8d; text-decoration: underline; font-weight: 600;">${escapeHtml(phone)}</a>`
      : escapeHtml(phone || 'Not provided');

  const emailHtml = `<a href="mailto:${escapeHtml(executiveEmail)}" style="color: #0e5a8d; text-decoration: none;">${escapeHtml(executiveEmail)}</a>`;

  const contactNameRow = contactName
    ? `<tr>
            <td style="padding: 8px 12px 8px 0; color: #475569; font-weight: bold; vertical-align: top;">Name &amp; Title:</td>
            <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(contactName)}</td>
          </tr>`
    : '';

  const inquiryTypeRow = inquiryType
    ? `<tr>
            <td style="padding: 8px 12px 8px 0; color: #475569; font-weight: bold; vertical-align: top;">Classification:</td>
            <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(inquiryType)}</td>
          </tr>`
    : '';

  const bidDeadlineRow = bidDeadline
    ? `<tr>
            <td style="padding: 8px 12px 8px 0; color: #475569; font-weight: bold; vertical-align: top;">Bid Deadline:</td>
            <td style="padding: 8px 0; color: #b45309; font-weight: bold;">${escapeHtml(bidDeadline)}</td>
          </tr>`
    : '';

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #112136; max-width: 600px; margin: 0 auto; border: 1px solid #d9e2ec; border-radius: 10px; overflow: hidden;">
      <div style="background: #112136; color: #e3a734; padding: 20px 24px; border-bottom: 3px solid #e3a734;">
        <h2 style="margin: 0; font-size: 20px;">New Consultation Request</h2>
        <p style="margin: 4px 0 0; font-size: 12px; color: #cbd5e1; letter-spacing: 0.08em; text-transform: uppercase;">
          Nile Horizon General Trading PLC · Technical Desk
        </p>
      </div>
      <div style="padding: 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 12px 8px 0; color: #475569; font-weight: bold; width: 145px; vertical-align: top;">Organization:</td>
            <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(entityName)}</td>
          </tr>
          ${contactNameRow}
          <tr>
            <td style="padding: 8px 12px 8px 0; color: #475569; font-weight: bold; vertical-align: top;">Email:</td>
            <td style="padding: 8px 0; color: #0f172a;">${emailHtml}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px 8px 0; color: #475569; font-weight: bold; vertical-align: top;">Phone:</td>
            <td style="padding: 8px 0; color: #0f172a;">${phoneHtml}</td>
          </tr>
          ${inquiryTypeRow}
          ${bidDeadlineRow}
          <tr>
            <td style="padding: 8px 12px 8px 0; color: #475569; font-weight: bold; vertical-align: top;">Discipline:</td>
            <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(discipline)}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
          <div style="font-size: 12px; font-weight: bold; color: #475569; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 8px;">
            Message / Project Scope
          </div>
          <div style="font-size: 14px; line-height: 1.6; color: #0f172a; white-space: pre-wrap;">${escapeHtml(projectScope)}</div>
        </div>
        <p style="margin-top: 20px; font-size: 12px; color: #64748b;">
          Tip: Simply hit <strong>Reply</strong> to respond directly to ${escapeHtml(executiveEmail)}.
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
      replyTo: executiveEmail,
      subject,
      text: mailAttachment
        ? `${textBody}\n\nAttached file: ${mailAttachment.filename}`
        : textBody,
      html: htmlBody,
      ...(mailAttachment ? { attachments: [mailAttachment] } : {}),
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Callback SMTP dispatch error:', err instanceof Error ? err.message : 'Unknown');
    return res.status(502).json({
      ok: false,
      error: 'Unable to deliver your message automatically right now.',
    });
  }
}
