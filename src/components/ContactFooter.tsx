import { useState, useEffect, useRef, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Paperclip,
  Phone,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  SITE_ASSETS,
  TENDER_PORTAL_CONTENT,
} from '../data/nileHorizonData';
import type { PageId } from './Header';

interface ContactFooterProps {
  selectedDiscipline: string;
  selectedNote?: string;
  onNavigate?: (page: PageId) => void;
}

interface InquiryFormState {
  entityName: string;
  contactName: string;
  executiveEmail: string;
  countryCode: string;
  phone: string;
  discipline: string;
  projectScope: string;
  website: string;
}

interface AttachedDocument {
  filename: string;
  size: number;
  contentType: string;
  contentBase64: string;
}

interface InquiryErrors {
  entityName?: string;
  executiveEmail?: string;
  projectScope?: string;
  attachment?: string;
}

const MAX_ATTACHMENT_BYTES = 3 * 1024 * 1024; // 3 MB
const ACCEPTED_FILE_TYPES = '.pdf,.dwg,.dxf,.doc,.docx,.xls,.xlsx,.zip,.png,.jpg,.jpeg';

const COUNTRY_CODES = [
  { code: '+251', label: '🇪🇹 +251' },
  { code: '+254', label: '🇰🇪 +254' },
  { code: '+253', label: '🇩🇯 +253' },
  { code: '+256', label: '🇺🇬 +256' },
  { code: '+971', label: '🇦🇪 +971' },
  { code: '+966', label: '🇸🇦 +966' },
  { code: '+90', label: '🇹🇷 +90' },
  { code: '+86', label: '🇨🇳 +86' },
  { code: '+44', label: '🇬🇧 +44' },
  { code: '+1', label: '🇺🇸 +1' },
  { code: '', label: 'Other' },
] as const;

const FOOTER_LINKS: { label: string; href: string; page: PageId }[] = [
  { label: 'About Us', href: '/about-us', page: 'about' },
  { label: 'Services', href: '/products-and-services', page: 'capabilities' },
  { label: 'Projects', href: '/projects', page: 'projects' },
  { label: 'Careers', href: '/vacancy', page: 'vacancy' },
  { label: 'Safety', href: '/safety', page: 'safety' },
  { label: 'FAQ', href: '/faq', page: 'faq' },
  { label: 'Values & Impact', href: '/values', page: 'values' },
  { label: 'Contact Us', href: '/contact-us', page: 'contact' },
];

function buildFullPhone(countryCode: string, localNumber: string): string {
  const trimmed = localNumber.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('+') || !countryCode) return trimmed;
  return `${countryCode} ${trimmed}`;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ContactFooter({
  selectedDiscipline,
  selectedNote,
  onNavigate,
}: ContactFooterProps) {
  const [form, setForm] = useState<InquiryFormState>({
    entityName: '',
    contactName: '',
    executiveEmail: '',
    countryCode: '+251',
    phone: '',
    discipline: selectedDiscipline || TENDER_PORTAL_CONTENT.disciplines[0],
    projectScope: '',
    website: '',
  });
  const [attachment, setAttachment] = useState<AttachedDocument | null>(null);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [disciplineOpen, setDisciplineOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const disciplineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!disciplineOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (disciplineRef.current && !disciplineRef.current.contains(event.target as Node)) {
        setDisciplineOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDisciplineOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [disciplineOpen]);

  useEffect(() => {
    if (selectedDiscipline) {
      setForm((prev) => ({
        ...prev,
        discipline: selectedDiscipline,
      }));
      setSubmitted(false);
    }
  }, [selectedDiscipline]);

  useEffect(() => {
    if (selectedNote) {
      setForm((prev) => ({
        ...prev,
        projectScope: prev.projectScope
          ? prev.projectScope
          : `Regarding: ${selectedNote} — `,
      }));
      setSubmitted(false);
    }
  }, [selectedNote]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_ATTACHMENT_BYTES) {
      setAttachment(null);
      setErrors((prev) => ({
        ...prev,
        attachment: `File exceeds the 3 MB limit (${formatFileSize(file.size)}). Please email larger files directly to ${COMPANY_INFO.email}.`,
      }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      const base64 = commaIdx >= 0 ? result.slice(commaIdx + 1) : '';
      if (!base64) {
        setErrors((prev) => ({
          ...prev,
          attachment: 'Could not read the selected file. Please try another file.',
        }));
        return;
      }
      setAttachment({
        filename: file.name,
        size: file.size,
        contentType: file.type || 'application/octet-stream',
        contentBase64: base64,
      });
      setErrors((prev) => ({ ...prev, attachment: undefined }));
    };
    reader.onerror = () => {
      setErrors((prev) => ({
        ...prev,
        attachment: 'Could not read the selected file. Please try again.',
      }));
    };
    reader.readAsDataURL(file);
  };

  const clearAttachment = () => {
    setAttachment(null);
    setErrors((prev) => ({ ...prev, attachment: undefined }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const validate = (): InquiryErrors => {
    const next: InquiryErrors = {};
    if (!form.entityName.trim()) {
      next.entityName = 'Please enter your Company / Organisation Name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.executiveEmail.trim()) {
      next.executiveEmail = 'Please enter an email address.';
    } else if (!emailRegex.test(form.executiveEmail.trim())) {
      next.executiveEmail = 'Please enter a valid email address.';
    }
    if (!form.projectScope.trim() || form.projectScope.trim().length < 6) {
      next.projectScope = 'Please describe your project scope or technical requirements.';
    }
    return next;
  };

  const fullPhone = buildFullPhone(form.countryCode, form.phone);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSendError(null);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entityName: form.entityName.trim(),
          contactName: form.contactName.trim(),
          executiveEmail: form.executiveEmail.trim(),
          phone: fullPhone,
          discipline: form.discipline,
          projectScope: form.projectScope.trim(),
          _website: form.website,
          ...(attachment
            ? {
                attachment: {
                  filename: attachment.filename,
                  contentType: attachment.contentType,
                  contentBase64: attachment.contentBase64,
                },
              }
            : {}),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        notConfigured?: boolean;
      };

      if (response.ok && data.ok) {
        setSubmitted(true);
      } else {
        setSendError(
          data.error ||
            'Direct email dispatch is temporarily unavailable. You can try again or use your email app below.'
        );
      }
    } catch {
      setSendError(
        'Could not reach the server right now. Please try again or send directly via your email app below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({
      entityName: '',
      contactName: '',
      executiveEmail: '',
      countryCode: '+251',
      phone: '',
      discipline: TENDER_PORTAL_CONTENT.disciplines[0],
      projectScope: '',
      website: '',
    });
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setErrors({});
    setSendError(null);
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Callback Request (${form.discipline}) — ${form.entityName}`
  )}&body=${encodeURIComponent(
    `Company / Organization: ${form.entityName}\nContact Name & Title: ${form.contactName || 'Not provided'}\nEmail: ${form.executiveEmail}\nPhone: ${fullPhone || 'Not provided'}\nInfrastructure Discipline: ${form.discipline}\n\nProject Scope / Technical Requirements:\n${form.projectScope}`
  )}`;

  const fieldBoxBase =
    'w-full rounded-lg bg-[#0d1d33] border px-3.5 py-3 text-[13.5px] sm:text-[15px] text-white placeholder:text-slate-400/65 focus:outline-none focus:border-asher-gold focus:ring-1 focus:ring-asher-gold/40 transition-colors';

  return (
    <footer
      id="tenders"
      className="asher-blueprint-bg border-t border-white/10 text-white pt-16 pb-28 sm:pb-24 lg:py-24"
    >
      <div className="mx-auto max-w-[600px] px-5 sm:px-8">
        {/* Centered Engineering Consultation Form card */}
        <div
          id="expedited-form"
          className="bg-asher-card/95 rounded-2xl px-5 py-8 sm:px-10 sm:py-11 shadow-[0_24px_54px_rgba(3,10,20,0.55)] border border-white/10"
        >
          <h2 className="font-display text-2xl sm:text-[2rem] font-extrabold text-asher-gold tracking-tight leading-[1.15]">
            Request an Engineering Consultation
          </h2>
          <p className="mt-2 font-mono text-[11px] font-semibold tracking-widest text-slate-300/85 uppercase">
            24-HOUR TENDER &amp; PROJECT RESPONSE
          </p>

          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2
                className="h-12 w-12 text-nile-green mx-auto"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-2xl font-bold text-asher-gold">
                Submitted to Technical Desk
              </h3>
              <p className="mt-2.5 text-sm text-slate-200 max-w-md mx-auto leading-relaxed">
                Thank you,{' '}
                <span className="font-semibold text-white">
                  {form.contactName || form.entityName}
                </span>
                . Your inquiry for{' '}
                <span className="font-semibold text-asher-gold">{form.discipline}</span>
                {attachment ? ` (with ${attachment.filename})` : ''} has been sent directly to{' '}
                <span className="text-white">{COMPANY_INFO.email}</span>. Our team will respond
                within 24 business hours.
              </p>
              <div className="mt-7 flex items-center justify-center">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 text-sm font-bold text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer"
                >
                  New Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              {/* Hidden spam-protection honeypot field */}
              <input
                type="text"
                name="_website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
              />

              <div>
                <label
                  htmlFor="entityName"
                  className="block text-xs sm:text-[13.5px] font-semibold text-asher-gold mb-1.5"
                >
                  Company / Organisation Name *
                </label>
                <input
                  id="entityName"
                  name="organization"
                  type="text"
                  required
                  placeholder="e.g., Ethiopian Electric Utility"
                  value={form.entityName}
                  onChange={(e) => {
                    setForm({ ...form, entityName: e.target.value });
                    if (errors.entityName) setErrors({ ...errors, entityName: undefined });
                  }}
                  className={`${fieldBoxBase} ${
                    errors.entityName ? 'border-rose-400' : 'border-white/18'
                  }`}
                />
                {errors.entityName && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.entityName}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contactName"
                  className="block text-xs sm:text-[13.5px] font-semibold text-asher-gold mb-1.5"
                >
                  Your Name &amp; Job Title{' '}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>
                <input
                  id="contactName"
                  name="contactName"
                  type="text"
                  placeholder="e.g., Abebe Kebede — Project Manager"
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  className={`${fieldBoxBase} border-white/18`}
                />
              </div>

              <div>
                <label
                  htmlFor="executiveEmail"
                  className="block text-xs sm:text-[13.5px] font-semibold text-asher-gold mb-1.5"
                >
                  Work Email *
                </label>
                <input
                  id="executiveEmail"
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={form.executiveEmail}
                  onChange={(e) => {
                    setForm({ ...form, executiveEmail: e.target.value });
                    if (errors.executiveEmail)
                      setErrors({ ...errors, executiveEmail: undefined });
                  }}
                  className={`${fieldBoxBase} ${
                    errors.executiveEmail ? 'border-rose-400' : 'border-white/18'
                  }`}
                />
                {errors.executiveEmail && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.executiveEmail}</span>
                  </p>
                )}
              </div>

              {/* Clean Ethiopian flag +251 country code dropdown + distinct phone input box */}
              <div>
                <label
                  htmlFor="callbackPhone"
                  className="block text-xs sm:text-[13.5px] font-semibold text-asher-gold mb-1.5"
                >
                  Phone / WhatsApp{' '}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>
                <div className="flex items-stretch rounded-lg bg-[#0d1d33] border border-white/18 focus-within:border-asher-gold focus-within:ring-1 focus-within:ring-asher-gold/40 transition-colors overflow-hidden">
                  <select
                    aria-label="Country calling code"
                    value={form.countryCode}
                    onChange={(e) => setForm({ ...form, countryCode: e.target.value })}
                    className="bg-[#122640] text-white text-xs sm:text-sm font-medium px-2.5 sm:px-3 py-3 border-r border-white/15 focus:outline-none cursor-pointer shrink-0 [color-scheme:dark]"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option
                        key={c.label}
                        value={c.code}
                        className="bg-asher-navy-deep text-white"
                      >
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    id="callbackPhone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={
                      form.countryCode === '+251' ? '9XX XXX XXX' : 'Enter phone number'
                    }
                    className="flex-1 min-w-0 bg-transparent px-3.5 py-3 text-sm sm:text-[15px] text-white placeholder:text-slate-400/60 focus:outline-none font-mono"
                  />
                </div>
                {form.countryCode === '+251' && (
                  <p className="mt-1.5 text-[11px] text-slate-400 leading-snug">
                    9 digits without leading zero (e.g., 911…, 711…, or 11…).
                  </p>
                )}
              </div>

              <div ref={disciplineRef} className="relative">
                <label
                  id="discipline-label"
                  htmlFor="discipline-trigger"
                  className="block text-xs sm:text-[13.5px] font-semibold text-asher-gold mb-1.5"
                >
                  Infrastructure Discipline *
                </label>
                <input type="hidden" name="discipline" value={form.discipline} />
                <button
                  id="discipline-trigger"
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={disciplineOpen}
                  aria-labelledby="discipline-label discipline-trigger"
                  onClick={() => setDisciplineOpen((prev) => !prev)}
                  className={`${fieldBoxBase} flex items-center justify-between gap-3 text-left cursor-pointer ${
                    disciplineOpen
                      ? 'border-asher-gold ring-1 ring-asher-gold/40'
                      : 'border-white/18 hover:border-white/30'
                  }`}
                >
                  <span className="truncate">{form.discipline}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-asher-gold shrink-0 transition-transform duration-200 ${
                      disciplineOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {disciplineOpen && (
                  <ul
                    role="listbox"
                    aria-labelledby="discipline-label"
                    className="absolute left-0 right-0 z-30 mt-1.5 max-h-72 overflow-y-auto rounded-lg bg-[#0b192c] border border-asher-gold/45 shadow-[0_18px_42px_rgba(3,10,20,0.82)] divide-y divide-white/8 py-1"
                  >
                    {TENDER_PORTAL_CONTENT.disciplines.map((opt) => {
                      const isSelected = form.discipline === opt;
                      return (
                        <li key={opt} role="option" aria-selected={isSelected}>
                          <button
                            type="button"
                            onClick={() => {
                              setForm((prev) => ({ ...prev, discipline: opt }));
                              setDisciplineOpen(false);
                            }}
                            className={`w-full px-3.5 py-2.5 text-left text-[13.5px] sm:text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-asher-gold/15 text-asher-gold font-semibold'
                                : 'text-slate-100 hover:bg-white/6 hover:text-white'
                            }`}
                          >
                            <span className="leading-snug">{opt}</span>
                            {isSelected ? (
                              <Check
                                className="h-4 w-4 text-asher-gold shrink-0"
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                            ) : (
                              <span
                                className="h-3.5 w-3.5 rounded-full border border-white/25 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div>
                <label
                  htmlFor="projectScope"
                  className="block text-xs sm:text-[13.5px] font-semibold text-asher-gold mb-1.5"
                >
                  Project Scope / Technical Requirements *
                </label>
                <textarea
                  id="projectScope"
                  name="message"
                  rows={5}
                  required
                  placeholder="Share project scope, site location, timeline, or tender documents needed..."
                  value={form.projectScope}
                  onChange={(e) => {
                    setForm({ ...form, projectScope: e.target.value });
                    if (errors.projectScope)
                      setErrors({ ...errors, projectScope: undefined });
                  }}
                  className={`${fieldBoxBase} min-h-[136px] pb-4 resize-y leading-relaxed ${
                    errors.projectScope ? 'border-rose-400' : 'border-white/18'
                  }`}
                />
                {errors.projectScope && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.projectScope}</span>
                  </p>
                )}
              </div>

              {/* Optional Tender / BOQ / Drawing file attachment */}
              <div>
                <label
                  htmlFor="tenderAttachment"
                  className="block text-xs sm:text-[13.5px] font-semibold text-asher-gold mb-1.5"
                >
                  Attach Tender / BOQ / Drawing{' '}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>
                <input
                  ref={fileInputRef}
                  id="tenderAttachment"
                  type="file"
                  accept={ACCEPTED_FILE_TYPES}
                  onChange={handleFileChange}
                  className="sr-only"
                />
                {attachment ? (
                  <div className="flex items-center justify-between gap-3 rounded-lg bg-[#0d1d33] border border-asher-gold/45 px-3.5 py-2.5 text-xs sm:text-sm">
                    <div className="flex items-center gap-2 min-w-0">
                      <Paperclip
                        className="h-4 w-4 text-asher-gold shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate text-white font-medium">
                        {attachment.filename}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 shrink-0">
                        ({formatFileSize(attachment.size)})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={clearAttachment}
                      aria-label="Remove attached file"
                      className="h-7 w-7 rounded-md inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="tenderAttachment"
                    className="flex items-center justify-center gap-2 rounded-lg bg-[#0d1d33] border border-dashed border-white/25 hover:border-asher-gold/70 px-4 py-3 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors cursor-pointer text-center"
                  >
                    <Paperclip
                      className="h-4 w-4 text-asher-gold shrink-0"
                      aria-hidden="true"
                    />
                    <span>Choose PDF, DWG, XLSX, DOCX, or ZIP</span>
                  </label>
                )}
                <p className="mt-1.5 text-[11px] text-slate-400 leading-snug">
                  <span className="font-semibold text-slate-300">Max file size: 3 MB.</span> For larger BOQs or heavy .DWG / .ZIP files, email directly or paste a share link in your message.
                </p>
                {errors.attachment && (
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errors.attachment}</span>
                  </p>
                )}
              </div>

              {sendError && (
                <div
                  role="alert"
                  className="rounded-lg border border-rose-400/50 bg-rose-950/40 px-4 py-3.5 text-xs sm:text-sm text-rose-100 space-y-2.5"
                >
                  <p className="flex items-start gap-2">
                    <AlertCircle
                      className="h-4 w-4 text-rose-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{sendError}</span>
                  </p>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 font-bold text-asher-gold hover:underline underline-offset-4"
                  >
                    <span>Send via Email App instead</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              {/* High-converting full-width solid gold Submit button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-display font-bold tracking-wide text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-md shadow-[0_10px_24px_rgba(3,10,20,0.45)] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Project Inquiry</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Direct contact cards with clear tap-to-call indicators */}
        <div id="contact" className="mt-10 space-y-4 text-center">
          <div className="bg-asher-card/65 border border-white/10 rounded-xl px-4 sm:px-6 py-5 flex flex-col items-center">
            <span className="h-10 w-10 rounded-lg bg-asher-gold/12 border border-asher-gold/30 inline-flex items-center justify-center">
              <Phone
                className="h-5 w-5 text-asher-gold"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
            <p className="mt-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-slate-400 uppercase">
              TAP ANY DESK TO CALL
            </p>
            <div className="mt-3 space-y-2.5 w-full max-w-md">
              {COMPANY_INFO.phones.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-label={`Call ${item.desk}: ${item.number}`}
                  className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3 w-full px-4 py-3 rounded-lg bg-[#0d1d33]/90 border border-asher-gold/25 hover:border-asher-gold hover:bg-[#122640] transition-colors group text-left"
                >
                  <span className="text-[10px] font-sans font-bold tracking-[0.14em] text-asher-gold/90 uppercase sm:order-2">
                    {item.desk}
                  </span>
                  <span className="inline-flex items-center gap-2.5 sm:order-1">
                    <Phone
                      className="h-3.5 w-3.5 text-asher-gold shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[15px] font-semibold tabular-nums text-white group-hover:text-asher-gold underline decoration-asher-gold/40 underline-offset-4 transition-colors whitespace-nowrap">
                      {item.number}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-asher-card/65 border border-white/10 rounded-xl px-4 py-5 flex flex-col items-center">
            <span className="h-10 w-10 rounded-lg bg-asher-gold/12 border border-asher-gold/30 inline-flex items-center justify-center">
              <Mail
                className="h-5 w-5 text-asher-gold"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="mt-3.5 max-w-full px-1 text-[11px] min-[380px]:text-[12.5px] sm:text-base text-asher-gold underline underline-offset-4 decoration-asher-gold/60 hover:text-white hover:decoration-white transition-colors whitespace-nowrap"
            >
              {COMPANY_INFO.email}
            </a>
            <p className="mt-1.5 text-xs text-slate-300">{COMPANY_INFO.emailSubtext}</p>
          </div>

          <div className="bg-asher-card/65 border border-white/10 rounded-xl px-8 py-5 flex flex-col items-center">
            <span className="h-10 w-10 rounded-lg bg-asher-gold/12 border border-asher-gold/30 inline-flex items-center justify-center">
              <MapPin
                className="h-5 w-5 text-asher-gold"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
            <p className="mt-3.5 text-sm sm:text-base text-white font-light leading-relaxed max-w-[26ch] sm:max-w-[34ch]">
              {COMPANY_INFO.headquarters}
            </p>
          </div>
        </div>

        {/* Consistent corporate footer navigation matching top header labels */}
        <nav
          aria-label="Footer navigation"
          className="mt-10 pt-8 border-t border-white/12 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-3 text-xs sm:text-sm font-semibold text-slate-300 text-left sm:text-center"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(link.page);
                }
              }}
              className="py-1 hover:text-asher-gold underline-offset-4 hover:underline transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Corporate Identity, Summary & Registration Credentials */}
        <div className="mt-8 pt-7 border-t border-white/10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center rounded-lg bg-white/12 ring-1 ring-white/22 px-1.5 py-1 shrink-0">
              <img
                src={SITE_ASSETS.logo}
                alt="Nile Horizon logo"
                className="h-7 w-auto object-contain brightness-110 contrast-105"
              />
            </span>
            <span className="flex flex-col text-left leading-none">
              <span className="font-display text-sm font-extrabold tracking-wide text-white">
                {COMPANY_INFO.brandShort}
              </span>
              <span className="mt-0.5 font-display text-[8px] font-semibold tracking-[0.2em] text-white/75 uppercase">
                GENERAL TRADING PLC
              </span>
            </span>
          </div>

          <p className="mt-3 text-xs text-slate-300 leading-relaxed max-w-[54ch]">
            Licensed Grade 5 EPC contractor delivering civil construction, structural steelwork,
            road works, and electromechanical infrastructure systems across Ethiopia.
          </p>

          <div className="mt-3.5 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-asher-gold/95">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Grade 5 Licensed Contractor</span>
            </span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-slate-300">Commercial &amp; Tax / TIN Registered</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <a
              href={COMPANY_INFO.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-300 hover:text-asher-gold underline-offset-4 hover:underline transition-colors"
            >
              <Star className="h-3 w-3 text-asher-gold/85 shrink-0" aria-hidden="true" />
              <span>Review us on Google</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-75 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            © {new Date().getFullYear()} {COMPANY_INFO.brandTitleCase}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
