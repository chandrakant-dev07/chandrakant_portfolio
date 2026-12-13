import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO, SERVICE_TITLES } from '../data/portfolioData';
import {
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
  validateInquiryForm,
  type InquiryFormData,
  type InquiryFormErrors,
} from '../utils/contactValidation';
import { EASE_SMOOTH, Reveal } from './MotionPrimitives';

interface ContactSectionProps {
  selectedService: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    businessName: '',
    service: selectedService || SERVICE_TITLES[0],
    projectDetails: '',
  });
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [submittedInquiry, setSubmittedInquiry] =
    useState<InquiryFormData | null>(null);

  useEffect(() => {
    if (selectedService && SERVICE_TITLES.includes(selectedService)) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
      setSubmittedInquiry(null);
    }
  }, [selectedService]);

  async function handleCopy(field: 'email' | 'phone', value: string) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = value;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    }
  }

  function handleFieldChange<K extends keyof InquiryFormData>(
    key: K,
    value: InquiryFormData[K]
  ) {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateInquiryForm(formData, SERVICE_TITLES);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedInquiry({
      name: formData.name.trim(),
      businessName: formData.businessName.trim(),
      service: formData.service.trim(),
      projectDetails: formData.projectDetails.trim(),
    });
  }

  function handleResetForm() {
    setSubmittedInquiry(null);
    setFormData({
      name: '',
      businessName: '',
      service: selectedService || SERVICE_TITLES[0],
      projectDetails: '',
    });
    setErrors({});
  }

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#162744]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#38BDF8] tracking-tight">
            Contact
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#E0F2FE] tracking-tight leading-tight [text-wrap:balance]">
            Ready to Automate Your Workflows or Launch Your Website?
          </h2>
          <p className="mt-3 text-base text-[#A8CCF5] leading-relaxed">
            Reach out directly via WhatsApp or email, or share your operational goals below for a clear implementation plan.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Cards + Prominent WhatsApp CTA */}
          <Reveal delay={0.06} className="lg:col-span-5 flex flex-col gap-5">
            {/* Email Card */}
            <div className="bg-[#0D1628] border border-[#1E3356] rounded-xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#79A6DA]">Email</p>
                <button
                  type="button"
                  onClick={() => handleCopy('email', CONTACT_INFO.email)}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border border-[#243C66] bg-[#081020] hover:bg-[#13223D] text-xs font-semibold text-[#BAE6FD] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                      <span className="text-[#34D399]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="mt-2.5 flex items-center gap-2 text-sm sm:text-[15px] font-semibold text-[#E0F2FE] hover:text-[#60A5FA] transition-colors break-words"
              >
                <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                <span className="min-w-0">{CONTACT_INFO.email}</span>
              </a>
            </div>

            {/* Phone / WhatsApp Card */}
            <div className="bg-[#0D1628] border border-[#1E3356] rounded-xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#79A6DA]">
                  Phone / WhatsApp
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', CONTACT_INFO.phoneDisplay)}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border border-[#243C66] bg-[#081020] hover:bg-[#13223D] text-xs font-semibold text-[#BAE6FD] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                      <span className="text-[#34D399]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={CONTACT_INFO.phoneHref}
                className="mt-2.5 inline-flex items-center gap-2 font-mono text-sm sm:text-[15px] font-semibold text-[#E0F2FE] hover:text-[#60A5FA] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#34D399] shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Prominent Green WhatsApp Button */}
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15, ease: EASE_SMOOTH }}
              href={CONTACT_INFO.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 min-h-[54px] rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B17] focus-visible:ring-[#10B981]"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Chat Directly on WhatsApp</span>
            </motion.a>
          </Reveal>

          {/* Right Column: Validated Dark Inquiry Form with Confirmation State */}
          <Reveal
            delay={0.12}
            className="lg:col-span-7 bg-[#0D1628] border border-[#1E3356] rounded-2xl p-6 sm:p-8"
          >
            {submittedInquiry ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                role="status"
                aria-live="polite"
                className="py-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6 text-[#34D399]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-[#E0F2FE] tracking-tight">
                  Inquiry Received — Thank You, {submittedInquiry.name}!
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#A8CCF5] leading-relaxed">
                  Your project brief for{' '}
                  <strong className="font-semibold text-[#E0F2FE]">
                    {submittedInquiry.businessName}
                  </strong>{' '}
                  is ready. For the fastest reply, send this summary straight to WhatsApp or I will follow up shortly.
                </p>

                <dl className="mt-6 pt-5 border-t border-[#182B4C] space-y-3 text-sm">
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-[#79A6DA] sm:w-40 shrink-0">
                      Service Selected
                    </dt>
                    <dd className="font-semibold text-[#E0F2FE]">
                      {submittedInquiry.service}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-[#79A6DA] sm:w-40 shrink-0">
                      Project Details
                    </dt>
                    <dd className="text-[#A8CCF5]">
                      {submittedInquiry.projectDetails}
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppInquiryUrl(
                      CONTACT_INFO.whatsappDigits,
                      submittedInquiry
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send Summary on WhatsApp</span>
                  </a>

                  <a
                    href={buildMailtoInquiryUrl(
                      CONTACT_INFO.email,
                      submittedInquiry
                    )}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-[#F0F9FF] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center justify-center px-5 py-3 min-h-[46px] rounded-lg border border-[#243C66] bg-[#081020] hover:bg-[#13223D] text-sm font-semibold text-[#BAE6FD] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-semibold text-[#BAE6FD] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="e.g., Rahul Deshmukh"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border bg-[#081020] text-sm text-[#E0F2FE] placeholder:text-[#5F84B3] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 focus:border-[#38BDF8] transition-colors ${
                        errors.name ? 'border-rose-400' : 'border-[#223A61]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-business"
                      className="block text-sm font-semibold text-[#BAE6FD] mb-1.5"
                    >
                      Business Name
                    </label>
                    <input
                      id="inquiry-business"
                      name="businessName"
                      type="text"
                      value={formData.businessName}
                      onChange={(e) =>
                        handleFieldChange('businessName', e.target.value)
                      }
                      placeholder="e.g., Sahyadri Wholesale Mart"
                      aria-invalid={Boolean(errors.businessName)}
                      aria-describedby={
                        errors.businessName ? 'error-business' : undefined
                      }
                      className={`w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border bg-[#081020] text-sm text-[#E0F2FE] placeholder:text-[#5F84B3] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 focus:border-[#38BDF8] transition-colors ${
                        errors.businessName
                          ? 'border-rose-400'
                          : 'border-[#223A61]'
                      }`}
                    />
                    {errors.businessName && (
                      <p
                        id="error-business"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-400"
                      >
                        {errors.businessName}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-sm font-semibold text-[#BAE6FD] mb-1.5"
                  >
                    Service Interested In
                  </label>
                  <select
                    id="inquiry-service"
                    name="service"
                    value={formData.service}
                    onChange={(e) => handleFieldChange('service', e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? 'error-service' : undefined
                    }
                    className={`w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border bg-[#081020] text-sm text-[#E0F2FE] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 focus:border-[#38BDF8] transition-colors ${
                      errors.service ? 'border-rose-400' : 'border-[#223A61]'
                    }`}
                  >
                    {SERVICE_TITLES.map((title) => (
                      <option
                        key={title}
                        value={title}
                        className="bg-[#081020] text-[#E0F2FE]"
                      >
                        {title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p
                      id="error-service"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-details"
                    className="block text-sm font-semibold text-[#BAE6FD] mb-1.5"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="inquiry-details"
                    name="projectDetails"
                    rows={4}
                    value={formData.projectDetails}
                    onChange={(e) =>
                      handleFieldChange('projectDetails', e.target.value)
                    }
                    placeholder="Share your approximate SKU count, current spreadsheets/tools, or website goals..."
                    aria-invalid={Boolean(errors.projectDetails)}
                    aria-describedby={
                      errors.projectDetails ? 'error-details' : undefined
                    }
                    className={`w-full px-3.5 py-2.5 rounded-lg border bg-[#081020] text-sm text-[#E0F2FE] placeholder:text-[#5F84B3] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 focus:border-[#38BDF8] transition-colors resize-y ${
                      errors.projectDetails
                        ? 'border-rose-400'
                        : 'border-[#223A61]'
                    }`}
                  />
                  {errors.projectDetails && (
                    <p
                      id="error-details"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {errors.projectDetails}
                    </p>
                  )}
                </div>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15, ease: EASE_SMOOTH }}
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-[#F0F9FF] text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1628] focus-visible:ring-[#38BDF8]"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send Project Inquiry</span>
                </motion.button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
