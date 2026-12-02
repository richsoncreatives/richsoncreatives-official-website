import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MessageSquareText, Send, X } from 'lucide-react';
import { SERVICE_DIVISIONS, STUDIO_CONTACT } from '../data/studioData';

interface FloatingEnquiryProps {
  isOpen: boolean;
  preselectedService: string;
  onOpen: () => void;
  onClose: () => void;
}

interface EnquiryFormState {
  fullName: string;
  email: string;
  phone: string;
  organisation: string;
  service: string;
  message: string;
}

export function FloatingEnquiry({
  isOpen,
  preselectedService,
  onOpen,
  onClose,
}: FloatingEnquiryProps) {
  const [form, setForm] = useState<EnquiryFormState>({
    fullName: '',
    email: '',
    phone: '',
    organisation: '',
    service: preselectedService || SERVICE_DIVISIONS[0].title,
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please provide a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please share a brief overview of your project (at least 10 characters).');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setError(null);
    setForm({
      fullName: '',
      email: '',
      phone: '',
      organisation: '',
      service: preselectedService || SERVICE_DIVISIONS[0].title,
      message: '',
    });
  };

  const formattedSummary = [
    `Hello Richson Creatives,`,
    `Name: ${form.fullName}`,
    `Email: ${form.email}`,
    form.phone ? `Phone / WhatsApp: ${form.phone}` : null,
    form.organisation ? `Organisation: ${form.organisation}` : null,
    `Service Needed: ${form.service}`,
    `Project Brief: ${form.message}`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappDispatchUrl = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    formattedSummary
  )}`;
  const emailDispatchUrl = `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
    `Project Enquiry — ${form.service}`
  )}&body=${encodeURIComponent(formattedSummary)}`;

  return (
    <>
      {/* Persistent Floating Enquiry Icon Button — Bottom Right on All Pages */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open project enquiry form"
        title="Make an enquiry"
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 group flex items-center gap-2.5 h-13 px-4 sm:px-5 rounded-full bg-[#D9A74A] text-[#0A0906] shadow-[0_10px_35px_rgba(217,167,74,0.35)] hover:bg-[#ECC26E] hover:scale-[1.03] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F4F0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060608]"
      >
        <MessageSquareText className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
          Enquire
        </span>
      </button>

      {/* Floating Enquiry Contact Form Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          className="fixed inset-0 z-50 bg-[#060608]/80 backdrop-blur-md flex items-end sm:items-center justify-center sm:justify-end p-0 sm:p-6"
          onClick={onClose}
        >
          <div
            className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl border border-[#2A2A35] bg-[#0C0C10] shadow-2xl max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#0C0C10]/95 backdrop-blur-md px-6 py-5 border-b border-[#24242D] flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#D9A74A]">
                  Direct Studio Enquiry
                </p>
                <h2
                  id="enquiry-modal-title"
                  className="font-display font-bold text-2xl sm:text-3xl text-[#F5F4F0] mt-1 leading-none"
                >
                  Start a project with Richson Creatives
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry form"
                className="w-10 h-10 rounded-lg border border-[#24242D] flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F4F0] hover:border-[#D9A74A] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {submitted ? (
                <div className="py-4 space-y-5">
                  <div className="flex items-start gap-3.5 rounded-xl border border-[#D9A74A]/35 bg-[#D9A74A]/10 p-4">
                    <CheckCircle2 className="w-5 h-5 text-[#ECC26E] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-base font-semibold text-[#F5F4F0]">
                        Your enquiry brief is ready
                      </h3>
                      <p className="mt-1 text-sm text-[#D4D4D8] leading-relaxed">
                        Send your brief directly to our Accra studio via WhatsApp or Email for the
                        fastest response. Standard design deliverables turn around within 72 hours.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#24242D] bg-[#08080B] p-4 space-y-1.5 text-xs text-[#D4D4D8]">
                    <div>
                      <span className="text-[#A1A1AA]">Client:</span> {form.fullName}
                    </div>
                    <div>
                      <span className="text-[#A1A1AA]">Email:</span> {form.email}
                    </div>
                    {form.phone && (
                      <div>
                        <span className="text-[#A1A1AA]">Phone / WhatsApp:</span> {form.phone}
                      </div>
                    )}
                    <div>
                      <span className="text-[#A1A1AA]">Division:</span> {form.service}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <a
                      href={whatsappDispatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#D9A74A] text-[#0A0906] text-xs sm:text-sm font-semibold hover:bg-[#ECC26E] transition-colors"
                    >
                      <span>Send via WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={emailDispatchUrl}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#2C2C36] text-[#F5F4F0] text-xs sm:text-sm font-semibold hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full py-2.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F4F0] transition-colors"
                  >
                    Prepare another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    Tell us what you are building and your target timeline. We respond with a
                    written, itemised proposal before work begins.
                  </p>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+233 ..."
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-org"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Business / Organisation
                      </label>
                      <input
                        id="enquiry-org"
                        type="text"
                        value={form.organisation}
                        onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                        placeholder="Company or imprint"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                    >
                      Service Needed
                    </label>
                    <select
                      id="enquiry-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] focus:border-[#D9A74A] focus:outline-none"
                    >
                      {SERVICE_DIVISIONS.map((service) => (
                        <option key={service.slug} value={service.title}>
                          {service.number} · {service.title}
                        </option>
                      ))}
                      <option value="Multiple Services / Full Studio Package">
                        Multiple Services / Full Studio Package
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                    >
                      Project Brief &amp; Timeline *
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe what you need designed, published, or built, along with your target deadline..."
                      className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Continue with Enquiry</span>
                  </button>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                    <a
                      href={STUDIO_CONTACT.emailHref}
                      className="hover:text-[#ECC26E] transition-colors"
                    >
                      {STUDIO_CONTACT.email}
                    </a>
                    <a
                      href={STUDIO_CONTACT.phoneHref}
                      className="font-mono-tabular hover:text-[#ECC26E] transition-colors"
                    >
                      {STUDIO_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
