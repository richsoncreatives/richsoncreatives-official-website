import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  FileText,
  Globe,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SERVICE_DIVISIONS, STUDIO_CONTACT } from '../data/studioData';
import {
  submitToWeb3Forms,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
} from '../utils/web3forms';
import {
  formatGhs,
  isPaystackTestKey,
  launchPaystackCheckout,
  type PaystackTransactionResult,
} from '../utils/paystack';

interface StartProjectPageProps {
  initialMode?: 'request' | 'pay';
  preselectedService?: string;
}

const MILESTONE_OPTIONS = [
  '70% Deposit to Begin Work + 30% on Completion',
  '50% Deposit to Begin Work + 50% on Completion',
  '100% Full Upfront Payment',
  'Custom Milestone Schedule (for larger projects)',
] as const;

const PAYMENT_STAGES = [
  'Deposit / Part Payment to Start Work',
  'Balance Payment on Completion',
  'Full Payment',
] as const;

interface InvoicePaymentReceipt {
  transactionReference: string;
  invoiceReference: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  paymentStage: string;
  amountGhs: number;
}

function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  const digitCount = trimmed.replace(/\D/g, '').length;
  return digitCount >= 7 && digitCount <= 18 && /^[+\d\s().-]{7,25}$/.test(trimmed);
}

export function StartProjectPage({
  initialMode = 'request',
  preselectedService = '',
}: StartProjectPageProps) {
  const [mode, setMode] = useState<'request' | 'pay'>(initialMode);

  // Mode A: Request an Invoice (Web3Forms)
  const [reqName, setReqName] = useState('');
  const [reqEmail, setReqEmail] = useState('');
  const [reqPhone, setReqPhone] = useState('');
  const [reqCountry, setReqCountry] = useState('');
  const [reqService, setReqService] = useState(
    preselectedService || SERVICE_DIVISIONS[0].title
  );
  const [reqMilestone, setReqMilestone] = useState<string>(MILESTONE_OPTIONS[0]);
  const [reqMessage, setReqMessage] = useState('');
  const [reqSubmitting, setReqSubmitting] = useState(false);
  const [reqError, setReqError] = useState<string | null>(null);
  const [reqSuccess, setReqSuccess] = useState(false);

  // Mode B: Pay an Invoice (Paystack Inline)
  const [payEmail, setPayEmail] = useState('');
  const [payName, setPayName] = useState('');
  const [payPhone, setPayPhone] = useState('');
  const [payInvoiceRef, setPayInvoiceRef] = useState('');
  const [payStage, setPayStage] = useState<string>(PAYMENT_STAGES[0]);
  const [payAmountInput, setPayAmountInput] = useState('');
  const [payLoading, setPayLoading] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const [payNotice, setPayNotice] = useState<string | null>(null);
  const [payReceipt, setPayReceipt] = useState<InvoicePaymentReceipt | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (preselectedService) {
      setReqService(preselectedService);
    }
  }, [preselectedService]);

  const handleRequestInvoiceSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const name = reqName.trim();
    const email = reqEmail.trim();
    const phone = reqPhone.trim();
    const message = reqMessage.trim();

    if (!name) {
      setReqError('Please enter your client or organisation name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setReqError('Please enter a valid email address.');
      return;
    }
    if (!isValidPhoneNumber(phone)) {
      setReqError('Please enter a valid telephone or WhatsApp number (include country code if outside Ghana).');
      return;
    }
    if (message.length < 10) {
      setReqError('Please describe your project scope and goals (at least 10 characters).');
      return;
    }

    setReqError(null);
    setReqSubmitting(true);

    const result = await submitToWeb3Forms({
      subject: `Invoice Request — ${reqService} (${name})`,
      form_source: 'Start a Project — Request an Invoice',
      name,
      email,
      phone_number: phone,
      country_region: reqCountry.trim() || 'Not specified',
      service_category: reqService,
      preferred_milestone_structure: reqMilestone,
      message,
    });

    setReqSubmitting(false);

    if (!result.success) {
      setReqError(result.message);
      return;
    }

    setReqSuccess(true);
  };

  const handlePayInvoiceSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const email = payEmail.trim();
    const clientName = payName.trim();
    const clientPhone = payPhone.trim();
    const invoiceRef = payInvoiceRef.trim();
    const parsedAmount = Number.parseFloat(payAmountInput);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setPayError('Please enter a valid client email address for your Paystack receipt.');
      return;
    }
    if (!clientName) {
      setPayError('Please enter the client or organisation name.');
      return;
    }
    if (!isValidPhoneNumber(clientPhone)) {
      setPayError('Please enter a valid telephone or phone number.');
      return;
    }
    if (!invoiceRef) {
      setPayError('Please enter your Invoice or Project Reference (for example, INV-2026-001).');
      return;
    }
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setPayError('Please enter a valid payment amount in GHS greater than 0.');
      return;
    }

    setPayError(null);
    setPayNotice(null);
    setPayLoading(true);

    await launchPaystackCheckout({
      email,
      amountGhs: parsedAmount,
      clientName,
      phone: clientPhone,
      invoiceReference: invoiceRef,
      paymentStage: payStage,
      onSuccess: (transaction: PaystackTransactionResult) => {
        setPayLoading(false);
        setPayReceipt({
          transactionReference: transaction.reference || transaction.trans || 'Confirmed',
          invoiceReference: invoiceRef,
          clientName,
          clientEmail: email,
          clientPhone,
          paymentStage: payStage,
          amountGhs: parsedAmount,
        });
      },
      onCancel: () => {
        setPayLoading(false);
        setPayNotice('Checkout popup was closed before completing payment. You can resume anytime.');
      },
      onError: (errMsg) => {
        setPayLoading(false);
        setPayError(errMsg);
      },
    });
  };

  const parsedAmountPreview = Number.parseFloat(payAmountInput);
  const validPreviewAmount =
    Number.isFinite(parsedAmountPreview) && parsedAmountPreview > 0
      ? parsedAmountPreview
      : null;

  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Page Header */}
        <div className="max-w-3xl pb-10 border-b border-[#24242D]">
          <p className="text-xs font-medium text-[#D9A74A]">
            Start a Project · Local &amp; International Clients
          </p>
          <h1
            className="font-display font-bold text-[#F5F4F0] mt-3 leading-[1.02]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Request an itemised invoice or settle a project payment.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            New engagements begin with a scoped invoice proposal. Returning clients with an issued
            invoice or project reference can securely pay a deposit, completion balance, or full
            amount directly on this page.
          </p>
        </div>

        {/* Two-Mode Switcher */}
        <div className="mt-10 grid sm:grid-cols-2 gap-3 max-w-2xl" role="tablist" aria-label="Start a project workflow modes">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'request'}
            onClick={() => setMode('request')}
            className={`card-interactive text-left rounded-xl border p-5 ${
              mode === 'request'
                ? 'border-[#D9A74A] bg-[#D9A74A]/12 text-[#F5F4F0]'
                : 'border-[#24242D] bg-[#0F0F13]/85 text-[#A1A1AA] hover:text-[#F5F4F0]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#D9A74A]">Mode A · New Enquiries</span>
              <FileText className="w-4 h-4 text-[#D9A74A]" />
            </div>
            <div className="mt-1.5 text-lg font-semibold text-[#F5F4F0]">Request an Invoice</div>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              Share your project scope and milestone preference to receive a formal studio invoice.
            </p>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'pay'}
            onClick={() => setMode('pay')}
            className={`card-interactive text-left rounded-xl border p-5 ${
              mode === 'pay'
                ? 'border-[#D9A74A] bg-[#D9A74A]/12 text-[#F5F4F0]'
                : 'border-[#24242D] bg-[#0F0F13]/85 text-[#A1A1AA] hover:text-[#F5F4F0]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#D9A74A]">Mode B · Approved Invoices</span>
              <CreditCard className="w-4 h-4 text-[#D9A74A]" />
            </div>
            <div className="mt-1.5 text-lg font-semibold text-[#F5F4F0]">Pay an Invoice</div>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              Pay a deposit to begin work, a completion balance, or full amount in GHS via Paystack.
            </p>
          </button>
        </div>

        {/* Main Two-Column Grid */}
        <div className="mt-10 grid lg:grid-cols-[1.25fr_0.75fr] gap-8 items-start">
          {/* Active Mode Panel */}
          <div className="rounded-2xl border border-[#24242D] bg-[#0F0F13]/90 backdrop-blur-sm p-6 sm:p-9">
            {mode === 'request' ? (
              reqSuccess ? (
                <div className="space-y-6 py-4">
                  <div className="flex items-start gap-4 rounded-xl border border-[#D9A74A]/40 bg-[#D9A74A]/10 p-5">
                    <CheckCircle2 className="w-6 h-6 text-[#ECC26E] shrink-0 mt-0.5" />
                    <div>
                      <h2 className="text-xl font-semibold text-[#F5F4F0]">
                        Invoice Request Received
                      </h2>
                      <p className="mt-2 text-sm text-[#D4D4D8] leading-relaxed">
                        Thank you, <strong className="text-[#F5F4F0]">{reqName}</strong>. We have
                        received your project brief for{' '}
                        <strong className="text-[#F5F4F0]">{reqService}</strong>. Once our studio
                        reviews your scope and issues your formal invoice with an invoice/project
                        reference, you can return directly to{' '}
                        <strong className="text-[#ECC26E]">Pay an Invoice</strong> to settle your
                        deposit or completion balance online.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#24242D] bg-[#08080B] p-5 space-y-2 text-sm text-[#D4D4D8]">
                    <div>
                      <span className="text-[#A1A1AA]">Client / Organisation:</span> {reqName}
                    </div>
                    <div>
                      <span className="text-[#A1A1AA]">Email:</span> {reqEmail}
                    </div>
                    <div>
                      <span className="text-[#A1A1AA]">Telephone / Phone:</span>{' '}
                      <span className="font-mono-tabular">{reqPhone}</span>
                    </div>
                    {reqCountry && (
                      <div>
                        <span className="text-[#A1A1AA]">Country / Region:</span> {reqCountry}
                      </div>
                    )}
                    <div>
                      <span className="text-[#A1A1AA]">Milestone Preference:</span> {reqMilestone}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setMode('pay')}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] transition-colors"
                    >
                      <span>Go to Pay an Invoice</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReqSuccess(false);
                        setReqName('');
                        setReqEmail('');
                        setReqPhone('');
                        setReqCountry('');
                        setReqMessage('');
                      }}
                      className="px-5 py-3 rounded-lg border border-[#2C2C36] text-sm font-medium text-[#D4D4D8] hover:border-[#D9A74A] hover:text-[#F5F4F0] transition-colors"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  action={WEB3FORMS_ENDPOINT}
                  method="POST"
                  onSubmit={handleRequestInvoiceSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />

                  <div>
                    <p className="text-xs font-medium text-[#D9A74A]">Mode A · Request an Invoice</p>
                    <h2 className="font-display font-bold text-3xl text-[#F5F4F0] mt-1">
                      Tell us about your project
                    </h2>
                    <p className="mt-2 text-sm text-[#A1A1AA]">
                      We review every brief personally and reply with an itemised scope, timeline,
                      and official invoice reference.
                    </p>
                  </div>

                  {reqError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                    >
                      {reqError}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="sp-name"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Client / Organization Name *
                      </label>
                      <input
                        id="sp-name"
                        name="name"
                        type="text"
                        required
                        value={reqName}
                        onChange={(e) => setReqName(e.target.value)}
                        placeholder="Full name or organisation"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sp-email"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="sp-email"
                        name="email"
                        type="email"
                        required
                        value={reqEmail}
                        onChange={(e) => setReqEmail(e.target.value)}
                        placeholder="you@organisation.com"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="sp-phone"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Telephone / Phone Number *
                      </label>
                      <input
                        id="sp-phone"
                        name="phone_number"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={reqPhone}
                        onChange={(e) => setReqPhone(e.target.value)}
                        placeholder="e.g., +233 55 123 4567"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm font-mono-tabular text-[#F5F4F0] placeholder:font-sans placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sp-country"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Country / Region
                      </label>
                      <input
                        id="sp-country"
                        name="country_region"
                        type="text"
                        value={reqCountry}
                        onChange={(e) => setReqCountry(e.target.value)}
                        placeholder="e.g., Ghana, UK, USA, Nigeria"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">

                    <div>
                      <label
                        htmlFor="sp-service"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Service / Project Category
                      </label>
                      <select
                        id="sp-service"
                        name="service_category"
                        value={reqService}
                        onChange={(e) => setReqService(e.target.value)}
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] focus:border-[#D9A74A] focus:outline-none"
                      >
                        {SERVICE_DIVISIONS.map((service) => (
                          <option key={service.slug} value={service.title}>
                            {service.number} · {service.title}
                          </option>
                        ))}
                        <option value="Multiple Divisions / Integrated Package">
                          Multiple Divisions / Integrated Package
                        </option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="sp-milestone"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Preferred Milestone Structure
                      </label>
                      <select
                        id="sp-milestone"
                        name="preferred_milestone_structure"
                        value={reqMilestone}
                        onChange={(e) => setReqMilestone(e.target.value)}
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] focus:border-[#D9A74A] focus:outline-none"
                      >
                        {MILESTONE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sp-message"
                      className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                    >
                      Project Details / Scope *
                    </label>
                    <textarea
                      id="sp-message"
                      name="message"
                      rows={5}
                      required
                      value={reqMessage}
                      onChange={(e) => setReqMessage(e.target.value)}
                      placeholder="Describe your goals, deliverables needed, reference links, and target launch or print deadline..."
                      className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={reqSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] disabled:opacity-60 transition-colors"
                  >
                    {reqSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Invoice Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Request an Invoice</span>
                      </>
                    )}
                  </button>
                </form>
              )
            ) : payReceipt ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-4 rounded-xl border border-[#D9A74A]/45 bg-[#D9A74A]/10 p-5">
                  <CheckCircle2 className="w-6 h-6 text-[#ECC26E] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-xl font-semibold text-[#F5F4F0]">
                      Payment Confirmed via Paystack
                    </h2>
                    <p className="mt-2 text-sm text-[#D4D4D8] leading-relaxed">
                      Thank you, <strong className="text-[#F5F4F0]">{payReceipt.clientName}</strong>.
                      Your payment has been processed. Paystack automatically sends an official
                      payment receipt to{' '}
                      <strong className="text-[#ECC26E]">{payReceipt.clientEmail}</strong> (when
                      email receipts are enabled in Paystack).
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#24242D] bg-[#08080B] p-5 divide-y divide-[#1D1D24] text-sm">
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-[#A1A1AA]">Transaction Reference</span>
                    <span className="font-mono-tabular font-semibold text-[#ECC26E]">
                      {payReceipt.transactionReference}
                    </span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-[#A1A1AA]">Invoice / Project Reference</span>
                    <span className="font-mono-tabular font-medium text-[#F5F4F0]">
                      {payReceipt.invoiceReference}
                    </span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-[#A1A1AA]">Telephone / Phone</span>
                    <span className="font-mono-tabular text-[#F5F4F0]">
                      {payReceipt.clientPhone}
                    </span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-[#A1A1AA]">Payment Stage</span>
                    <span className="text-[#F5F4F0]">{payReceipt.paymentStage}</span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-[#A1A1AA]">Amount Paid</span>
                    <span className="font-mono-tabular text-base font-bold text-[#D9A74A]">
                      GHS {formatGhs(payReceipt.amountGhs)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setPayReceipt(null);
                    setPayAmountInput('');
                    setPayInvoiceRef('');
                  }}
                  className="px-5 py-3 rounded-lg border border-[#2C2C36] text-sm font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
                >
                  Make another invoice payment
                </button>
              </div>
            ) : (
              <form onSubmit={handlePayInvoiceSubmit} noValidate className="space-y-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#D9A74A]">
                      Mode B · Pay an Approved Invoice (GHS)
                    </p>
                    {isPaystackTestKey() && (
                      <span className="text-xs font-mono-tabular text-[#ECC26E]">
                        Test Mode Active
                      </span>
                    )}
                  </div>
                  <h2 className="font-display font-bold text-3xl text-[#F5F4F0] mt-1">
                    Settle a deposit, balance, or full invoice
                  </h2>
                  <p className="mt-2 text-sm text-[#A1A1AA]">
                    Enter your issued invoice reference and agreed GHS amount below to open secure
                    Paystack Inline checkout directly on this page.
                  </p>
                </div>

                {payError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                  >
                    {payError}
                  </div>
                )}

                {payNotice && (
                  <div className="rounded-lg border border-[#D9A74A]/35 bg-[#D9A74A]/10 px-4 py-3 text-sm text-[#ECC26E]">
                    {payNotice}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pay-email"
                      className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                    >
                      Client Email Address *
                    </label>
                    <input
                      id="pay-email"
                      type="email"
                      required
                      value={payEmail}
                      onChange={(e) => setPayEmail(e.target.value)}
                      placeholder="receipts@company.com"
                      className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                    />
                    <p className="mt-1 text-[11px] text-[#A1A1AA]">
                      Paystack uses this email to send your payment receipt.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="pay-name"
                      className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                    >
                      Client Name *
                    </label>
                    <input
                      id="pay-name"
                      type="text"
                      required
                      value={payName}
                      onChange={(e) => setPayName(e.target.value)}
                      placeholder="Full name or organisation"
                      className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pay-phone"
                      className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                    >
                      Telephone / Phone Number *
                    </label>
                    <input
                      id="pay-phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={payPhone}
                      onChange={(e) => setPayPhone(e.target.value)}
                      placeholder="e.g., +233 55 123 4567"
                      className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm font-mono-tabular text-[#F5F4F0] placeholder:font-sans placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pay-invoice-ref"
                      className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                    >
                      Invoice / Project Reference *
                    </label>
                    <input
                      id="pay-invoice-ref"
                      type="text"
                      required
                      value={payInvoiceRef}
                      onChange={(e) => setPayInvoiceRef(e.target.value)}
                      placeholder="e.g., INV-2026-001"
                      className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] font-mono-tabular placeholder:font-sans placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pay-stage"
                    className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                  >
                    Payment Stage
                  </label>
                  <select
                    id="pay-stage"
                    value={payStage}
                    onChange={(e) => setPayStage(e.target.value)}
                    className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] focus:border-[#D9A74A] focus:outline-none"
                  >
                    {PAYMENT_STAGES.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pay-amount"
                    className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                  >
                    Payment Amount (GHS — Ghana Cedis) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono-tabular font-semibold text-[#D9A74A]">
                      GHS
                    </span>
                    <input
                      id="pay-amount"
                      type="number"
                      min="1"
                      step="0.01"
                      required
                      value={payAmountInput}
                      onChange={(e) => setPayAmountInput(e.target.value)}
                      placeholder="0.00"
                      className="w-full rounded-lg border border-[#24242D] bg-[#08080B] pl-14 pr-4 py-3 text-base font-mono-tabular text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                    />
                  </div>
                  {validPreviewAmount !== null && (
                    <p className="mt-1.5 text-xs text-[#A1A1AA] font-mono-tabular">
                      Amount due now: GHS {formatGhs(validPreviewAmount)}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={payLoading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] disabled:opacity-60 transition-colors"
                >
                  {payLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Opening Paystack Checkout...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>
                        {validPreviewAmount !== null
                          ? `Pay GHS ${formatGhs(validPreviewAmount)} with Paystack`
                          : 'Proceed to Paystack Checkout'}
                      </span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Context & International Client Guidance Column */}
          <aside className="space-y-5">
            <div className="card-interactive rounded-2xl border border-[#24242D] bg-[#0F0F13]/85 p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-[#D9A74A]">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="text-sm font-semibold text-[#F5F4F0]">
                  How Our Billing Works
                </h3>
              </div>
              <ol className="space-y-3 text-sm text-[#A1A1AA] leading-relaxed">
                <li>
                  <strong className="text-[#F5F4F0]">1. Request an Invoice:</strong> Submit your
                  brief and preferred milestone split. We reply with an itemised proposal and
                  official reference.
                </li>
                <li>
                  <strong className="text-[#F5F4F0]">2. Pay Deposit to Start:</strong> Return to
                  “Pay an Invoice” and pay your agreed deposit in GHS using cards or Mobile Money
                  via Paystack.
                </li>
                <li>
                  <strong className="text-[#F5F4F0]">3. Completion &amp; Handover:</strong> Clear
                  the final balance upon approval to receive all production-ready files and live
                  launches.
                </li>
              </ol>
            </div>

            <div className="card-interactive rounded-2xl border border-[#24242D] bg-[#0F0F13]/85 p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-2.5 text-[#D9A74A]">
                <Globe className="w-5 h-5" />
                <h3 className="text-sm font-semibold text-[#F5F4F0]">
                  International &amp; Local Payments
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                All online invoices settle cleanly in <strong className="text-[#F5F4F0]">GHS</strong>{' '}
                via Paystack Checkout (supporting Visa, Mastercard, and Ghana Mobile Money). An
                automatic receipt is emailed to your address upon successful payment.
              </p>
            </div>

            <div className="card-interactive rounded-2xl border border-[#24242D] bg-[#0F0F13]/85 p-6 sm:p-7 space-y-3 text-sm text-[#A1A1AA]">
              <h3 className="text-xs font-semibold text-[#D9A74A] uppercase tracking-wider">
                Direct Studio Desk
              </h3>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9A74A] shrink-0 mt-0.5" />
                <span>
                  {STUDIO_CONTACT.location} · GPS {STUDIO_CONTACT.gps}
                </span>
              </div>
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#ECC26E] transition-colors font-mono-tabular"
              >
                <Phone className="w-4 h-4 text-[#D9A74A] shrink-0" />
                <span>{STUDIO_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={STUDIO_CONTACT.emailHref}
                className="flex items-center gap-2.5 hover:text-[#ECC26E] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D9A74A] shrink-0" />
                <span>{STUDIO_CONTACT.email}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
