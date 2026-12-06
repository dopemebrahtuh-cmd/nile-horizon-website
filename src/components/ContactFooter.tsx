import { useState, useEffect, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  COMPANY_INFO,
  TENDER_PORTAL_CONTENT,
} from '../data/nileHorizonData';

interface ContactFooterProps {
  selectedDiscipline: string;
  selectedNote?: string;
}

interface InquiryFormState {
  entityName: string;
  executiveEmail: string;
  phone: string;
  discipline: string;
  projectScope: string;
}

interface InquiryErrors {
  entityName?: string;
  executiveEmail?: string;
  projectScope?: string;
}

export function ContactFooter({
  selectedDiscipline,
  selectedNote,
}: ContactFooterProps) {
  const [form, setForm] = useState<InquiryFormState>({
    entityName: '',
    executiveEmail: '',
    phone: '',
    discipline: selectedDiscipline || TENDER_PORTAL_CONTENT.disciplines[0],
    projectScope: '',
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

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
      next.entityName = 'Please enter your Entity / Authority Name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.executiveEmail.trim()) {
      next.executiveEmail = 'Please enter an email address.';
    } else if (!emailRegex.test(form.executiveEmail.trim())) {
      next.executiveEmail = 'Please enter a valid email address.';
    }
    if (!form.projectScope.trim() || form.projectScope.trim().length < 6) {
      next.projectScope = 'Please write a short message about your project scope.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError(null);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const formData = new FormData();
      formData.append('name', form.entityName.trim());
      formData.append('email', form.executiveEmail.trim());
      formData.append('phone', form.phone.trim() || 'Not provided');
      formData.append('discipline', form.discipline);
      formData.append('message', form.projectScope.trim());
      formData.append(
        '_subject',
        `Callback Request (${form.discipline}) — ${form.entityName.trim()}`
      );
      formData.append('_replyto', form.executiveEmail.trim());
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');
      formData.append('_honey', '');

      const response = await fetch(
        `https://formsubmit.co/ajax/${COMPANY_INFO.email}`,
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
          },
          body: formData,
          signal: controller.signal,
        }
      );

      const data = await response.json().catch(() => null);
      const serverMessage =
        typeof data?.message === 'string' ? data.message : '';

      if (response.ok && (data?.success === 'true' || data?.success === true)) {
        setSubmitted(true);
      } else if (serverMessage.toLowerCase().includes('activat')) {
        setSubmitError(
          `One-time activation needed: please check ${COMPANY_INFO.email} (including Spam) and click "Activate Form", then submit again.`
        );
      } else {
        setSubmitError(
          serverMessage ||
            'Unable to send your message right now. Please try again in a moment.'
        );
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setSubmitError(
          'Sending timed out. Please check your connection and tap Submit again.'
        );
      } else {
        setSubmitError(
          'Network error while sending your message. Please check your connection and try again.'
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({
      entityName: '',
      executiveEmail: '',
      phone: '',
      discipline: TENDER_PORTAL_CONTENT.disciplines[0],
      projectScope: '',
    });
    setErrors({});
    setSubmitError(null);
    setSubmitted(false);
  };

  return (
    <footer
      id="tenders"
      className="asher-blueprint-bg border-t border-white/10 text-white py-18 lg:py-24"
    >
      <div className="mx-auto max-w-[600px] px-5 sm:px-8">
        {/* Centered single Request a Callback card */}
        <div
          id="expedited-form"
          className="bg-asher-card/95 rounded-2xl px-7 py-10 sm:px-11 sm:py-12 shadow-[0_24px_54px_rgba(3,10,20,0.55)] border border-white/8"
        >
          <h2 className="font-display text-3xl sm:text-[2.35rem] font-extrabold text-asher-gold tracking-tight leading-[1.12]">
            Request a
            <br />
            Callback
          </h2>
          <p className="mt-2 font-mono text-[11px] font-semibold tracking-widest text-slate-300/80 uppercase">
            {TENDER_PORTAL_CONTENT.formTitle} · {TENDER_PORTAL_CONTENT.responseLabel}
          </p>

          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2
                className="h-12 w-12 text-nile-green mx-auto"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-2xl font-bold text-asher-gold">
                Message Sent
              </h3>
              <p className="mt-2.5 text-sm text-slate-200 max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-white">{form.entityName}</span>.
                Your inquiry for{' '}
                <span className="font-semibold text-asher-gold">{form.discipline}</span> has been
                sent to <span className="text-white">{COMPANY_INFO.email}</span>. Our team will
                get back to you shortly.
              </p>
              <div className="mt-7 flex items-center justify-center">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 text-sm font-semibold text-asher-gold border border-asher-gold/60 hover:bg-asher-gold/10 rounded-md transition-colors cursor-pointer"
                >
                  New Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-7">
              <div>
                <label
                  htmlFor="entityName"
                  className="block text-[15px] font-normal text-asher-gold mb-1.5"
                >
                  Entity / Authority name *
                </label>
                <input
                  id="entityName"
                  type="text"
                  value={form.entityName}
                  onChange={(e) => {
                    setForm({ ...form, entityName: e.target.value });
                    if (errors.entityName) setErrors({ ...errors, entityName: undefined });
                  }}
                  className={`w-full bg-transparent border-0 border-b px-0 py-2.5 text-base text-white placeholder:text-slate-400/50 focus:outline-none focus:border-asher-gold transition-colors ${
                    errors.entityName ? 'border-rose-400' : 'border-slate-300/75'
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
                  className="block text-[15px] font-normal text-asher-gold mb-1.5"
                >
                  Email *
                </label>
                <input
                  id="executiveEmail"
                  type="email"
                  value={form.executiveEmail}
                  onChange={(e) => {
                    setForm({ ...form, executiveEmail: e.target.value });
                    if (errors.executiveEmail)
                      setErrors({ ...errors, executiveEmail: undefined });
                  }}
                  className={`w-full bg-transparent border-0 border-b px-0 py-2.5 text-base text-white placeholder:text-slate-400/50 focus:outline-none focus:border-asher-gold transition-colors ${
                    errors.executiveEmail ? 'border-rose-400' : 'border-slate-300/75'
                  }`}
                />
                {errors.executiveEmail && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.executiveEmail}</span>
                  </p>
                )}
              </div>

              {/* Exact Asher Power Phone row with gold globe + chevron */}
              <div>
                <label
                  htmlFor="callbackPhone"
                  className="block text-[15px] font-normal text-asher-gold mb-1.5"
                >
                  Phone
                </label>
                <div className="flex items-center gap-2.5 border-b border-slate-300/75 focus-within:border-asher-gold transition-colors">
                  <span className="inline-flex items-center gap-1 text-asher-gold pl-1 pb-1 shrink-0">
                    <Globe className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <input
                    id="callbackPhone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+251"
                    className="w-full bg-transparent border-0 px-1 py-2.5 text-base text-white placeholder:text-slate-400/45 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="discipline"
                  className="block text-[15px] font-normal text-asher-gold mb-1.5"
                >
                  Infrastructure discipline *
                </label>
                <select
                  id="discipline"
                  value={form.discipline}
                  onChange={(e) => setForm({ ...form, discipline: e.target.value })}
                  className="w-full bg-transparent border-0 border-b border-slate-300/75 px-0 py-2.5 text-sm sm:text-base text-white focus:outline-none focus:border-asher-gold transition-colors cursor-pointer"
                >
                  {TENDER_PORTAL_CONTENT.disciplines.map((opt) => (
                    <option key={opt} value={opt} className="bg-asher-navy-deep text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="projectScope"
                  className="block text-[15px] font-normal text-asher-gold mb-1.5"
                >
                  Write a message
                </label>
                <textarea
                  id="projectScope"
                  rows={3}
                  value={form.projectScope}
                  onChange={(e) => {
                    setForm({ ...form, projectScope: e.target.value });
                    if (errors.projectScope)
                      setErrors({ ...errors, projectScope: undefined });
                  }}
                  className={`w-full bg-transparent border-0 border-b px-0 py-2.5 text-base text-white placeholder:text-slate-400/50 focus:outline-none focus:border-asher-gold transition-colors resize-y ${
                    errors.projectScope ? 'border-rose-400' : 'border-slate-300/75'
                  }`}
                />
                {errors.projectScope && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.projectScope}</span>
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-md border border-rose-400/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Exact Asher Power centered clean gold text Submit button */}
              <div className="pt-2 flex justify-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-10 py-3 text-lg font-normal text-asher-gold hover:text-white underline-offset-8 hover:underline decoration-asher-gold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-asher-gold rounded-md"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    'Submit'
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Exact Asher Power unboxed centered gold Phone, Email & Location icons */}
        <div id="contact" className="mt-14 space-y-10 text-center">
          <div className="flex flex-col items-center">
            <Phone
              className="h-9 w-9 text-asher-gold fill-asher-gold"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div className="mt-3.5 space-y-1.5">
              {COMPANY_INFO.phones.map((item) => (
                <div key={item.number} className="text-base text-white font-light">
                  <a
                    href={item.href}
                    className="font-mono tabular-nums hover:text-asher-gold transition-colors"
                  >
                    {item.number}
                  </a>{' '}
                  <span className="text-[11px] font-sans tracking-wider text-slate-400 uppercase">
                    · {item.desk}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center">
            <Mail
              className="h-9 w-9 text-asher-gold"
              strokeWidth={2}
              aria-hidden="true"
            />
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="mt-3.5 text-lg text-white underline underline-offset-4 decoration-white/80 hover:text-asher-gold hover:decoration-asher-gold transition-colors break-all"
            >
              {COMPANY_INFO.email}
            </a>
            <p className="mt-1 text-xs text-slate-400">{COMPANY_INFO.emailSubtext}</p>
          </div>

          <div className="flex flex-col items-center">
            <MapPin
              className="h-10 w-10 text-asher-gold fill-asher-gold/20"
              strokeWidth={2}
              aria-hidden="true"
            />
            <p className="mt-3.5 text-base sm:text-lg text-white font-light leading-relaxed max-w-[30ch]">
              {COMPANY_INFO.headquarters}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
