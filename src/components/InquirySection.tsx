import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLUB_INFO,
  MEMBERSHIP_TIERS,
  TRAINING_PROGRAMS,
} from '../config/clubConfig';

interface InquirySectionProps {
  preselectedProgram: string;
  preselectedTier: string;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  program: string;
  tier: string;
  preferredSlot: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
}

const TIME_SLOTS = [
  'Early Morning (05:00 – 08:30)',
  'Midday (09:00 – 16:00)',
  'Evening Peak (16:30 – 20:00)',
  'Late Night (20:00 – 22:30)',
];

export function InquirySection({
  preselectedProgram,
  preselectedTier,
}: InquirySectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    program: preselectedProgram || TRAINING_PROGRAMS[0].title,
    tier: preselectedTier || 'Pro',
    preferredSlot: TIME_SLOTS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedProgram) {
      setValues((prev) => ({ ...prev, program: preselectedProgram }));
      setSubmittedMessage(null);
    }
  }, [preselectedProgram]);

  useEffect(() => {
    if (preselectedTier) {
      setValues((prev) => ({ ...prev, tier: preselectedTier }));
      setSubmittedMessage(null);
    }
  }, [preselectedTier]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const digits = data.phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Enter a valid 10-to-15 digit phone or WhatsApp number.';
    }
    if (data.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email.trim())) {
        nextErrors.email = 'Please enter a valid email address or leave it blank.';
      }
    }
    return nextErrors;
  };

  const buildMessageText = (data: FormValues): string => {
    const lines = [
      `Hi ${CLUB_INFO.name}! I'd like to book a trial session / inquire about membership.`,
      ``,
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
    ];
    if (data.email.trim()) lines.push(`Email: ${data.email.trim()}`);
    lines.push(`Program Interest: ${data.program}`);
    lines.push(`Membership Tier: ${data.tier}`);
    lines.push(`Preferred Slot: ${data.preferredSlot}`);
    if (data.notes.trim()) lines.push(`Notes: ${data.notes.trim()}`);
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedMessage(null);
      return;
    }

    const message = buildMessageText(values);
    setSubmittedMessage(message);
    setCopied(false);

    // Open WhatsApp directly using a standard anchor element click
    const url = buildWhatsAppUrl(message);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = submittedMessage ? buildWhatsAppUrl(submittedMessage) : '';

  return (
    <section
      id="inquiry"
      className="border-t border-white/10 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.12em] text-[#C6FF00]">
              Trial Booking & Inquiry
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-tight text-[#F5F5F2] sm:text-5xl">
              Book Your Floor Trial
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A3A39E]">
              Complete the form and your details are validated right in your browser, then packaged into a pre-filled WhatsApp message directly to our front desk.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
              <div>
                <span className="block text-xs text-[#A3A39E]">No Backend · Instant Handoff</span>
                <p className="mt-1 text-[#E4E4DF]">
                  Your data stays strictly on your device until you press send inside WhatsApp.
                </p>
              </div>
              <div>
                <span className="block text-xs text-[#A3A39E]">Direct Desk Number</span>
                <a
                  href={`tel:${CLUB_INFO.whatsappNumber}`}
                  className="mt-1 inline-block font-mono text-[#F5F5F2] transition-colors hover:text-[#C6FF00]"
                >
                  {CLUB_INFO.phoneDisplay}
                </a>
              </div>
              <div>
                <span className="block text-xs text-[#A3A39E]">Trial Hours</span>
                <p className="mt-1 font-mono text-[#F5F5F2] tabular-nums">
                  {CLUB_INFO.hoursSummary} daily
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-white/10 bg-[#191919] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-[#E4E4DF]"
                  >
                    Full Name <span className="text-[#C6FF00]">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="e.g. Rohan Sharma"
                    className={`mt-2 min-h-[46px] w-full rounded-sm border bg-[#111111] px-3.5 text-sm text-[#F5F5F2] placeholder:text-[#6B6B66] transition-colors ${
                      errors.fullName
                        ? 'border-red-400'
                        : 'border-white/15 focus:border-[#C6FF00]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-medium text-[#E4E4DF]"
                  >
                    Phone / WhatsApp Number <span className="text-[#C6FF00]">*</span>
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="0010020304"
                    className={`mt-2 min-h-[46px] w-full rounded-sm border bg-[#111111] px-3.5 font-mono text-sm text-[#F5F5F2] placeholder:text-[#6B6B66] transition-colors ${
                      errors.phone
                        ? 'border-red-400'
                        : 'border-white/15 focus:border-[#C6FF00]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium text-[#E4E4DF]"
                  >
                    Email Address <span className="text-[#A3A39E]">(Optional)</span>
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className={`mt-2 min-h-[46px] w-full rounded-sm border bg-[#111111] px-3.5 text-sm text-[#F5F5F2] placeholder:text-[#6B6B66] transition-colors ${
                      errors.email
                        ? 'border-red-400'
                        : 'border-white/15 focus:border-[#C6FF00]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Program */}
                <div>
                  <label
                    htmlFor="inquiry-program"
                    className="block text-xs font-medium text-[#E4E4DF]"
                  >
                    Primary Program Interest
                  </label>
                  <select
                    id="inquiry-program"
                    value={values.program}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, program: e.target.value }))
                    }
                    className="mt-2 min-h-[46px] w-full rounded-sm border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F2] focus:border-[#C6FF00]"
                  >
                    {TRAINING_PROGRAMS.map((program) => (
                      <option key={program.id} value={program.title}>
                        {program.number}. {program.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Membership Tier */}
                <div>
                  <label
                    htmlFor="inquiry-tier"
                    className="block text-xs font-medium text-[#E4E4DF]"
                  >
                    Membership Tier
                  </label>
                  <select
                    id="inquiry-tier"
                    value={values.tier}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, tier: e.target.value }))
                    }
                    className="mt-2 min-h-[46px] w-full rounded-sm border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F2] focus:border-[#C6FF00]"
                  >
                    {MEMBERSHIP_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.name}>
                        {tier.name} (Sample {CLUB_INFO.currencySymbol}
                        {tier.monthlyPrice.toLocaleString('en-IN')}/mo)
                      </option>
                    ))}
                    <option value="Undecided — Advise Me">
                      Undecided — Advise Me
                    </option>
                  </select>
                </div>

                {/* Preferred Slot */}
                <div>
                  <label
                    htmlFor="inquiry-slot"
                    className="block text-xs font-medium text-[#E4E4DF]"
                  >
                    Preferred Time Slot
                  </label>
                  <select
                    id="inquiry-slot"
                    value={values.preferredSlot}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, preferredSlot: e.target.value }))
                    }
                    className="mt-2 min-h-[46px] w-full rounded-sm border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F2] focus:border-[#C6FF00]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div className="mt-5">
                <label
                  htmlFor="inquiry-notes"
                  className="block text-xs font-medium text-[#E4E4DF]"
                >
                  Goals or Questions <span className="text-[#A3A39E]">(Optional)</span>
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={3}
                  value={values.notes}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  placeholder="Share training experience, preferred start date, or injury notes..."
                  className="mt-2 w-full rounded-sm border border-white/15 bg-[#111111] px-3.5 py-3 text-sm text-[#F5F5F2] placeholder:text-[#6B6B66] focus:border-[#C6FF00]"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm bg-[#C6FF00] px-6 py-3.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#d4ff33]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.25} />
                <span>Send Inquiry on WhatsApp</span>
              </button>

              {/* Inline Confirmation & Fallback Link */}
              {submittedMessage && (
                <div
                  className="mt-6 rounded-sm border border-[#C6FF00]/50 bg-[#111111] p-5"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#C6FF00]">
                    <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                    <span>WhatsApp message ready</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#A3A39E]">
                    If WhatsApp did not open automatically, click the button below or copy your formatted message.
                  </p>

                  <pre className="mt-3 max-h-40 overflow-y-auto whitespace-pre-wrap rounded-sm border border-white/10 bg-[#191919] p-3 font-mono text-xs text-[#E4E4DF]">
                    {submittedMessage}
                  </pre>

                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#C6FF00] px-4 py-2.5 text-xs font-bold text-[#111111] transition-colors hover:bg-[#d4ff33]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>Open WhatsApp Chat</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#F5F5F2] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#C6FF00]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
