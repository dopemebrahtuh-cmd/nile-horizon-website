import { useState, useEffect, useRef, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  COMPANY_INFO,
  SITE_ASSETS,
  TENDER_PORTAL_CONTENT,
} from '../data/nileHorizonData';
import type { PageId } from './Header';

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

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
  inquiryType: string;
  bidDeadline: string;
  discipline: string;
  projectScope: string;
  website: string;
}

interface InquiryErrors {
  entityName?: string;
  executiveEmail?: string;
  projectScope?: string;
}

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
    inquiryType: TENDER_PORTAL_CONTENT.inquiryTypes[0],
    bidDeadline: '',
    discipline: selectedDiscipline || TENDER_PORTAL_CONTENT.disciplines[0],
    projectScope: '',
    website: '',
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showOptionalDetails, setShowOptionalDetails] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 640 : true
  );
  const [inquiryTypeOpen, setInquiryTypeOpen] = useState(false);
  const [disciplineOpen, setDisciplineOpen] = useState(false);
  const inquiryTypeRef = useRef<HTMLDivElement | null>(null);
  const disciplineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!inquiryTypeOpen && !disciplineOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (inquiryTypeRef.current && !inquiryTypeRef.current.contains(event.target as Node)) {
        setInquiryTypeOpen(false);
      }
      if (disciplineRef.current && !disciplineRef.current.contains(event.target as Node)) {
        setDisciplineOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setInquiryTypeOpen(false);
        setDisciplineOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [inquiryTypeOpen, disciplineOpen]);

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

    const isRfpInquiry = form.inquiryType === TENDER_PORTAL_CONTENT.inquiryTypes[0];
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
          inquiryType: form.inquiryType,
          ...(isRfpInquiry && form.bidDeadline ? { bidDeadline: form.bidDeadline } : {}),
          discipline: form.discipline,
          projectScope: form.projectScope.trim(),
          _website: form.website,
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
      inquiryType: TENDER_PORTAL_CONTENT.inquiryTypes[0],
      bidDeadline: '',
      discipline: TENDER_PORTAL_CONTENT.disciplines[0],
      projectScope: '',
      website: '',
    });
    setErrors({});
    setSendError(null);
    setSubmitted(false);
  };

  const isRfpSelected = form.inquiryType === TENDER_PORTAL_CONTENT.inquiryTypes[0];
  const bidDeadlineLine =
    isRfpSelected && form.bidDeadline
      ? `\nBid Submission Deadline: ${form.bidDeadline}`
      : '';

  const mailtoHref = `mailto:${COMPANY_INFO.tendersEmail}?subject=${encodeURIComponent(
    `${form.inquiryType} (${form.discipline}) — ${form.entityName}`
  )}&body=${encodeURIComponent(
    `Company / Organisation: ${form.entityName}\nContact Name & Title: ${form.contactName || 'Not provided'}\nEmail: ${form.executiveEmail}\nPhone: ${fullPhone || 'Not provided'}\nInquiry Classification: ${form.inquiryType}${bidDeadlineLine}\nInfrastructure Discipline: ${form.discipline}\n\nProject Scope / Technical Requirements:\n${form.projectScope}`
  )}`;

  const fieldBoxBase =
    'w-full rounded-lg bg-[#0d1d33] border px-3.5 py-2.5 text-[13.5px] sm:text-[15px] text-white placeholder:text-slate-400/65 focus:outline-none focus:border-asher-gold focus:ring-1 focus:ring-asher-gold/40 transition-colors';

  return (
    <footer
      id="tenders"
      className="asher-blueprint-bg scroll-mt-24 border-t border-white/10 text-white pt-10 pb-20 sm:pb-16 lg:py-16"
    >
      <div className="mx-auto max-w-[600px] px-5 sm:px-8">
        {/* Centered Engineering Consultation Form card */}
        <div
          id="expedited-form"
          className="scroll-mt-24 bg-asher-card/95 rounded-2xl px-5 py-6 sm:px-9 sm:py-9 shadow-[0_24px_54px_rgba(3,10,20,0.55)] border border-white/10"
        >
          <h2 className="font-display text-2xl sm:text-[1.85rem] font-extrabold text-asher-gold tracking-tight leading-[1.15]">
            Request an Engineering Consultation
          </h2>
          <p className="mt-1.5 font-mono text-xs font-bold tracking-[0.14em] text-slate-200 uppercase">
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
                <span className="font-semibold text-asher-gold">{form.discipline}</span> has been
                sent directly to{' '}
                <span className="text-white">{COMPANY_INFO.email}</span>. Our team will respond
                within 24 business hours.
              </p>
              <div className="mt-6 flex items-center justify-center">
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
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5 sm:space-y-4">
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
                  className="block text-xs sm:text-[13.5px] font-bold text-asher-gold mb-1.5"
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
                  htmlFor="executiveEmail"
                  className="block text-xs sm:text-[13.5px] font-bold text-asher-gold mb-1.5"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div ref={inquiryTypeRef} className="relative">
                  <label
                    id="inquiry-type-label"
                    htmlFor="inquiry-type-trigger"
                    className="block text-xs sm:text-[13.5px] font-bold text-asher-gold mb-1.5"
                  >
                    Inquiry Classification *
                  </label>
                  <input type="hidden" name="inquiryType" value={form.inquiryType} />
                  <button
                    id="inquiry-type-trigger"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={inquiryTypeOpen}
                    aria-labelledby="inquiry-type-label inquiry-type-trigger"
                    onClick={() => {
                      setDisciplineOpen(false);
                      setInquiryTypeOpen((prev) => !prev);
                    }}
                    className={`${fieldBoxBase} flex items-center justify-between gap-2 text-left cursor-pointer ${
                      inquiryTypeOpen
                        ? 'border-asher-gold ring-1 ring-asher-gold/40'
                        : 'border-white/18 hover:border-white/30'
                    }`}
                  >
                    <span className="truncate">{form.inquiryType}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-asher-gold shrink-0 transition-transform duration-200 ${
                        inquiryTypeOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {inquiryTypeOpen && (
                    <ul
                      role="listbox"
                      aria-labelledby="inquiry-type-label"
                      className="absolute left-0 right-0 z-40 mt-1.5 max-h-64 overflow-y-auto rounded-lg bg-[#0b192c] border border-asher-gold/45 shadow-[0_18px_42px_rgba(3,10,20,0.82)] divide-y divide-white/8 py-1"
                    >
                      {TENDER_PORTAL_CONTENT.inquiryTypes.map((opt) => {
                        const isSelected = form.inquiryType === opt;
                        return (
                          <li key={opt} role="option" aria-selected={isSelected}>
                            <button
                              type="button"
                              onClick={() => {
                                setForm((prev) => ({
                                  ...prev,
                                  inquiryType: opt,
                                  bidDeadline:
                                    opt === TENDER_PORTAL_CONTENT.inquiryTypes[0]
                                      ? prev.bidDeadline
                                      : '',
                                }));
                                setInquiryTypeOpen(false);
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

                <div ref={disciplineRef} className="relative">
                  <label
                    id="discipline-label"
                    htmlFor="discipline-trigger"
                    className="block text-xs sm:text-[13.5px] font-bold text-asher-gold mb-1.5"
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
                    onClick={() => {
                      setInquiryTypeOpen(false);
                      setDisciplineOpen((prev) => !prev);
                    }}
                    className={`${fieldBoxBase} flex items-center justify-between gap-2 text-left cursor-pointer ${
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
              </div>

              {isRfpSelected && (
                <div>
                  <label
                    htmlFor="bidDeadline"
                    className="flex items-center justify-between gap-2 text-xs sm:text-[13.5px] font-bold text-asher-gold mb-1.5"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Bid Submission Deadline</span>
                    </span>
                    <span className="text-xs font-normal text-slate-300">Optional</span>
                  </label>
                  <input
                    id="bidDeadline"
                    name="bidDeadline"
                    type="date"
                    value={form.bidDeadline}
                    onChange={(e) => setForm({ ...form, bidDeadline: e.target.value })}
                    className={`${fieldBoxBase} border-white/18 [color-scheme:dark]`}
                  />
                  <p className="mt-1 text-xs text-slate-300">
                    Helps our Tender &amp; Bid Management Desk prioritise urgent submissions.
                  </p>
                </div>
              )}

              <div>
                <label
                  htmlFor="projectScope"
                  className="block text-xs sm:text-[13.5px] font-bold text-asher-gold mb-1.5"
                >
                  Project Scope / Technical Requirements *
                </label>
                <textarea
                  id="projectScope"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share project scope, site location, timeline, or tender documents needed..."
                  value={form.projectScope}
                  onChange={(e) => {
                    setForm({ ...form, projectScope: e.target.value });
                    if (errors.projectScope)
                      setErrors({ ...errors, projectScope: undefined });
                  }}
                  className={`${fieldBoxBase} min-h-[108px] sm:min-h-[124px] pb-3 resize-y leading-relaxed ${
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

              {/* Compact optional details group (collapsed on mobile by default to cut drop-off) */}
              <div className="rounded-lg border border-white/12 bg-[#0d1d33]/65">
                <button
                  type="button"
                  aria-expanded={showOptionalDetails}
                  onClick={() => setShowOptionalDetails((prev) => !prev)}
                  className="w-full min-h-[42px] px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-xs sm:text-[13px] font-semibold text-slate-200 hover:text-asher-gold transition-colors cursor-pointer"
                >
                  <span>
                    Contact Name &amp; Phone / WhatsApp{' '}
                    <span className="font-normal text-slate-300">(Optional)</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-asher-gold shrink-0 transition-transform duration-200 ${
                      showOptionalDetails ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {showOptionalDetails && (
                  <div className="px-3.5 pb-3.5 pt-1 space-y-3 border-t border-white/10">
                    <div>
                      <label
                        htmlFor="contactName"
                        className="block text-xs font-bold text-asher-gold mb-1.5"
                      >
                        Your Name &amp; Job Title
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
                        htmlFor="callbackPhone"
                        className="block text-xs font-bold text-asher-gold mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <div className="flex items-stretch rounded-lg bg-[#0d1d33] border border-white/18 focus-within:border-asher-gold focus-within:ring-1 focus-within:ring-asher-gold/40 transition-colors overflow-hidden">
                        <select
                          aria-label="Country calling code"
                          value={form.countryCode}
                          onChange={(e) => setForm({ ...form, countryCode: e.target.value })}
                          className="bg-[#122640] text-white text-xs sm:text-sm font-medium px-2.5 sm:px-3 py-2.5 border-r border-white/15 focus:outline-none cursor-pointer shrink-0 [color-scheme:dark]"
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
                          className="flex-1 min-w-0 bg-transparent px-3.5 py-2.5 text-sm sm:text-[15px] text-white placeholder:text-slate-400/65 focus:outline-none font-mono"
                        />
                      </div>
                      {form.countryCode === '+251' && (
                        <p className="mt-1 text-xs text-slate-300 leading-snug">
                          9 digits without leading zero (e.g., 911…, 711…, or 11…).
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Direct tender desk email link for heavy engineering packages / BOQs */}
              <p className="text-[11.5px] text-slate-300/90 leading-relaxed">
                Sending tender packages, BOQs, or drawings (.PDF, .DWG, .XLSX, .ZIP)? Email files
                directly to our Tender &amp; Estimating Desk:
                <a
                  href={`mailto:${COMPANY_INFO.tendersEmail}?subject=${encodeURIComponent('Tender Package / BOQ Submission')}`}
                  className="mt-1 block font-medium text-asher-gold hover:text-white underline underline-offset-4 break-words"
                >
                  {COMPANY_INFO.tendersEmail}
                </a>
              </p>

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

        {/* Unified Contact & Corporate Headquarters Card */}
        <div id="contact" className="mt-10 scroll-mt-24 text-center">
          <div className="bg-asher-card/75 border border-white/12 rounded-2xl px-4 sm:px-7 py-6 shadow-[0_18px_40px_rgba(3,10,20,0.4)]">
            <p className="font-mono text-xs font-bold tracking-[0.14em] text-asher-gold uppercase">
              DIRECT DEPARTMENT DESKS
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 text-left">
              {COMPANY_INFO.phones.map((item) => (
                <div
                  key={item.href}
                  className="flex flex-col gap-2 px-3.5 sm:px-4 py-3.5 rounded-lg bg-[#0d1d33]/90 border border-asher-gold/25 hover:border-asher-gold/60 transition-colors"
                >
                  <span className="text-[11px] font-mono font-bold tracking-[0.12em] text-slate-200 uppercase">
                    {item.desk}
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
                    <a
                      href={`mailto:${item.email}`}
                      aria-label={`Email ${item.desk}: ${item.email}`}
                      className="min-h-[42px] inline-flex items-center gap-2 px-2.5 py-2 -mx-1 sm:mx-0 rounded-md bg-white/[0.04] hover:bg-asher-gold/12 text-xs sm:text-[13px] font-medium text-asher-gold hover:text-white underline underline-offset-4 decoration-asher-gold/50 whitespace-nowrap transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.email}</span>
                    </a>
                    <span aria-hidden="true" className="hidden sm:inline text-white/25 select-none">
                      |
                    </span>
                    <a
                      href={item.href}
                      aria-label={`Call ${item.desk}: ${item.number}`}
                      className="min-h-[42px] inline-flex items-center gap-2 px-2.5 py-2 -mx-1 sm:mx-0 rounded-md bg-white/[0.04] hover:bg-asher-gold/12 font-mono text-[13px] font-semibold tabular-nums text-white hover:text-asher-gold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-asher-gold shrink-0" aria-hidden="true" />
                      <span>{item.number}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
              <div className="flex flex-col gap-2 px-3.5 sm:px-4 py-3.5 rounded-lg bg-[#0d1d33]/75 border border-white/10 hover:border-asher-gold/55 transition-colors text-left">
                <span className="text-[11px] font-mono font-bold tracking-[0.12em] text-slate-200 uppercase">
                  {COMPANY_INFO.ceoDeskLabel}
                </span>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    aria-label={`Email Main Corporate Address: ${COMPANY_INFO.email}`}
                    className="min-h-[42px] inline-flex items-center gap-2 px-2.5 py-2 -mx-1 sm:mx-0 rounded-md bg-white/[0.04] hover:bg-asher-gold/12 text-xs sm:text-[13px] font-medium text-asher-gold hover:text-white underline underline-offset-4 decoration-asher-gold/50 whitespace-nowrap transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                  <span aria-hidden="true" className="hidden sm:inline text-white/25 select-none">
                    |
                  </span>
                  <a
                    href={COMPANY_INFO.ceoPhoneHref}
                    aria-label={`Call Corporate Office: ${COMPANY_INFO.ceoPhone}`}
                    className="min-h-[42px] inline-flex items-center gap-2 px-2.5 py-2 -mx-1 sm:mx-0 rounded-md bg-white/[0.04] hover:bg-asher-gold/12 font-mono text-[13px] font-semibold tabular-nums text-white hover:text-asher-gold whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-asher-gold shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.ceoPhone}</span>
                  </a>
                </div>
              </div>

              <div className="pt-1 flex flex-col items-center gap-1">
                <p className="text-xs text-slate-200">{COMPANY_INFO.emailSubtext}</p>
                <p className="text-xs font-medium text-asher-gold">
                  {COMPANY_INFO.emergencySupportNote}
                </p>
              </div>
            </div>

            <div className="mt-5 pt-5 border-t border-white/12 flex flex-col items-center">
              <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-slate-200 uppercase">
                {COMPANY_INFO.headquartersLabel}
              </p>
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 min-h-[42px] px-2 py-1.5 inline-flex items-start gap-1.5 text-sm sm:text-[15px] text-white hover:text-asher-gold underline decoration-asher-gold/45 underline-offset-4 font-light leading-relaxed max-w-[34ch] transition-colors"
              >
                <MapPin className="h-4 w-4 text-asher-gold shrink-0 mt-1" aria-hidden="true" />
                <span>{COMPANY_INFO.headquarters}</span>
              </a>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-asher-gold text-asher-navy-deep hover:bg-asher-gold-light text-xs sm:text-[13px] font-bold transition-colors shadow-sm"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>View on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#0d1d33] text-asher-gold border border-asher-gold/55 hover:bg-asher-gold/12 text-xs sm:text-[13px] font-bold transition-colors"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={COMPANY_INFO.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#0d1d33] text-asher-gold border border-asher-gold/55 hover:bg-asher-gold/12 text-xs sm:text-[13px] font-bold transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 w-full overflow-hidden rounded-xl border border-white/15 bg-asher-navy-deep shadow-inner aspect-[16/10] max-h-[220px]">
                <iframe
                  title="Nile Horizon General Trading PLC — Office Location on Google Maps"
                  src={COMPANY_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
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
          <div className="inline-flex items-center gap-3">
            <img
              src={SITE_ASSETS.logo}
              alt="Nile Horizon logo"
              className="h-[28px] w-auto object-contain shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
            />
            <span className="inline-flex flex-col items-start text-left leading-none">
              <span className="font-display text-[15.5px] font-extrabold tracking-[0.04em] text-white leading-none whitespace-nowrap">
                {COMPANY_INFO.brandShort}
              </span>
              <span className="mt-1 font-display text-[8px] font-semibold tracking-[0.16em] text-asher-gold uppercase leading-none whitespace-nowrap">
                GENERAL TRADING PLC
              </span>
            </span>
          </div>

          <p className="mt-2.5 text-xs sm:text-[13px] italic font-medium tracking-wide text-asher-gold-light">
            Your Vision, Our Horizon
          </p>

          <p className="mt-2.5 text-xs text-slate-300 leading-relaxed max-w-[54ch]">
            Licensed Grade 5 EPC contractor delivering civil construction, structural steelwork,
            road works, and electromechanical infrastructure systems across Ethiopia.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] font-mono text-slate-300">
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <ShieldCheck className="h-3.5 w-3.5 text-asher-gold/85 shrink-0" aria-hidden="true" />
              <span>Grade 5 Licensed Contractor</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-white/30">
              ·
            </span>
            <span className="text-slate-300">
              Commercial, TIN &amp; VAT Registered (Tax Clearance Available on Request)
            </span>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5 text-[11px] font-mono">
            <a
              href={COMPANY_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/22 bg-[#0d1d33]/80 text-slate-100 hover:border-asher-gold hover:text-asher-gold underline underline-offset-4 decoration-white/40 transition-colors"
            >
              <MapPin className="h-3.5 w-3.5 text-asher-gold shrink-0" aria-hidden="true" />
              <span>Google Maps Profile</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-80 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={COMPANY_INFO.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/22 bg-[#0d1d33]/80 text-slate-100 hover:border-asher-gold hover:text-asher-gold underline underline-offset-4 decoration-white/40 transition-colors"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-asher-gold shrink-0" />
              <span>LinkedIn Company Page</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-80 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-3.5 text-[11.5px] text-slate-300 leading-relaxed max-w-[56ch]">
            {COMPANY_INFO.brandTitleCase} ·{' '}
            <a
              href={COMPANY_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-asher-gold underline underline-offset-2 decoration-white/25"
            >
              {COMPANY_INFO.headquarters}
            </a>
          </p>

          <p className="mt-3 text-xs text-slate-400">
            © {new Date().getFullYear()} {COMPANY_INFO.brandTitleCase}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
