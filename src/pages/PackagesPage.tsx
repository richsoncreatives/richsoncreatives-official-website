import { useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  CreditCard,
  FileText,
  Layers,
  Loader2,
  Lock,
  Plus,
  Send,
  Trash2,
} from 'lucide-react';
import {
  ALL_PACKAGES,
  PACKAGE_ENGINES,
  type EngineId,
  type PackageTier,
} from '../data/packagesData';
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

interface DepositReceipt {
  transactionReference: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  invoiceReference: string;
  totalAgreedGhs: number;
  depositPaidGhs: number;
  remainingBalanceGhs: number;
  packages: string[];
}

function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  const digitCount = trimmed.replace(/\D/g, '').length;
  return digitCount >= 7 && digitCount <= 18 && /^[+\d\s().-]{7,25}$/.test(trimmed);
}

export function PackagesPage() {
  const [activeEngineFilter, setActiveEngineFilter] = useState<'all' | EngineId>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [actionMode, setActionMode] = useState<'invoice' | 'deposit'>('invoice');

  // Action A: Request an Invoice (Web3Forms)
  const [invName, setInvName] = useState('');
  const [invEmail, setInvEmail] = useState('');
  const [invPhone, setInvPhone] = useState('');
  const [invRefNote, setInvRefNote] = useState('');
  const [invMessage, setInvMessage] = useState('');
  const [invSubmitting, setInvSubmitting] = useState(false);
  const [invError, setInvError] = useState<string | null>(null);
  const [invSuccess, setInvSuccess] = useState(false);

  // Action B: Make 70% Payment Before Work Starts (Paystack Inline)
  const [depName, setDepName] = useState('');
  const [depEmail, setDepEmail] = useState('');
  const [depPhone, setDepPhone] = useState('');
  const [depInvoiceRef, setDepInvoiceRef] = useState('');
  const [agreedTotalInput, setAgreedTotalInput] = useState('');
  const [depLoading, setDepLoading] = useState(false);
  const [depError, setDepError] = useState<string | null>(null);
  const [depNotice, setDepNotice] = useState<string | null>(null);
  const [depReceipt, setDepReceipt] = useState<DepositReceipt | null>(null);

  const selectedPackages = useMemo<PackageTier[]>(
    () => ALL_PACKAGES.filter((pkg) => selectedIds.includes(pkg.id)),
    [selectedIds]
  );

  const visibleEngines =
    activeEngineFilter === 'all'
      ? PACKAGE_ENGINES
      : PACKAGE_ENGINES.filter((engine) => engine.id === activeEngineFilter);

  const togglePackage = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setInvSuccess(false);
  };

  const removePackage = (id: string) => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const clearSelection = () => {
    setSelectedIds([]);
  };

  const formattedPackageLabels = selectedPackages.map(
    (pkg) => `${pkg.engineNumber} ${pkg.engineName} — ${pkg.name}`
  );

  const agreedTotalGhs = Number.parseFloat(agreedTotalInput);
  const hasValidTotal = Number.isFinite(agreedTotalGhs) && agreedTotalGhs > 0;
  const depositGhs = hasValidTotal ? Math.round(agreedTotalGhs * 0.7 * 100) / 100 : 0;
  const balanceGhs = hasValidTotal
    ? Math.round((agreedTotalGhs - depositGhs) * 100) / 100
    : 0;

  const handleRequestInvoice = async (e: FormEvent) => {
    e.preventDefault();
    const name = invName.trim();
    const email = invEmail.trim();
    const phone = invPhone.trim();
    const message = invMessage.trim();

    if (selectedPackages.length === 0) {
      setInvError('Please select at least one package from any of the four engines above.');
      return;
    }
    if (!name) {
      setInvError('Please enter your full name or organisation.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setInvError('Please enter a valid email address.');
      return;
    }
    if (!isValidPhoneNumber(phone)) {
      setInvError('Please enter a valid telephone or WhatsApp number (include country code if outside Ghana).');
      return;
    }
    if (message.length < 10) {
      setInvError('Please share your project brief, scope, or timeline (at least 10 characters).');
      return;
    }

    setInvError(null);
    setInvSubmitting(true);

    const result = await submitToWeb3Forms({
      subject: `Package Invoice Request — ${name} (${selectedPackages.length} selected)`,
      form_source: 'Packages Page — Request an Invoice',
      name,
      email,
      phone_number: phone,
      selected_packages: formattedPackageLabels.join('\n'),
      invoice_reference_or_notes: invRefNote.trim() || 'None provided',
      message,
    });

    setInvSubmitting(false);

    if (!result.success) {
      setInvError(result.message);
      return;
    }

    setInvSuccess(true);
  };

  const handlePay70Deposit = async (e: FormEvent) => {
    e.preventDefault();
    const clientName = depName.trim();
    const email = depEmail.trim();
    const clientPhone = depPhone.trim();
    const invoiceRef = depInvoiceRef.trim() || 'Package 70% Upfront Deposit';

    if (selectedPackages.length === 0) {
      setDepError('Please select at least one package above before initiating your 70% deposit.');
      return;
    }
    if (!clientName) {
      setDepError('Please enter your full name or organisation.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setDepError('Please enter a valid email address so Paystack can send your receipt.');
      return;
    }
    if (!isValidPhoneNumber(clientPhone)) {
      setDepError('Please enter a valid telephone or phone number.');
      return;
    }
    if (!hasValidTotal || depositGhs < 1) {
      setDepError('Please enter your agreed project total in GHS (minimum deposit GHS 1.00).');
      return;
    }

    setDepError(null);
    setDepNotice(null);
    setDepLoading(true);

    await launchPaystackCheckout({
      email,
      amountGhs: depositGhs,
      clientName,
      phone: clientPhone,
      invoiceReference: invoiceRef,
      paymentStage: '70% Upfront Deposit',
      selectedPackages: formattedPackageLabels,
      onSuccess: (transaction: PaystackTransactionResult) => {
        setDepLoading(false);
        setDepReceipt({
          transactionReference: transaction.reference || transaction.trans || 'Confirmed',
          clientName,
          clientEmail: email,
          clientPhone,
          invoiceReference: invoiceRef,
          totalAgreedGhs: agreedTotalGhs,
          depositPaidGhs: depositGhs,
          remainingBalanceGhs: balanceGhs,
          packages: formattedPackageLabels,
        });
      },
      onCancel: () => {
        setDepLoading(false);
        setDepNotice('Checkout popup was closed before completing payment. You can retry anytime.');
      },
      onError: (errMsg) => {
        setDepLoading(false);
        setDepError(errMsg);
      },
    });
  };

  return (
    <div className="relative z-10 pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Page Header */}
        <div className="max-w-3xl pb-10 border-b border-[#24242D]">
          <p className="text-xs font-medium text-[#D9A74A]">
            Studio Packages · Custom Scoped Proposals
          </p>
          <h1
            className="font-display font-bold text-[#F5F4F0] mt-3 leading-[1.02]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Select packages across our four creative and technical engines.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            Combine one or more packages tailored to your brand, publication, digital platform, or
            campaigns. Every project is quoted transparently to scope — request an itemised invoice
            or initiate your 70% upfront deposit once your project total is confirmed.
          </p>
        </div>

        {/* Engine Filter Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter packages by creative engine"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0F0F13]/90 border border-[#24242D] rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeEngineFilter === 'all'}
              onClick={() => setActiveEngineFilter('all')}
              className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                activeEngineFilter === 'all'
                  ? 'bg-[#D9A74A] text-[#0A0906]'
                  : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
              }`}
            >
              All 4 Engines
            </button>
            {PACKAGE_ENGINES.map((engine) => (
              <button
                key={engine.id}
                type="button"
                role="tab"
                aria-selected={activeEngineFilter === engine.id}
                onClick={() => setActiveEngineFilter(engine.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  activeEngineFilter === engine.id
                    ? 'bg-[#D9A74A] text-[#0A0906]'
                    : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
                }`}
              >
                {engine.number} · {engine.subtitle}
              </button>
            ))}
          </div>

          <a
            href="#package-checkout-desk"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#D9A74A] hover:text-[#ECC26E] transition-colors whitespace-nowrap"
          >
            <Layers className="w-4 h-4" />
            <span className="font-mono-tabular">
              {selectedPackages.length}{' '}
              {selectedPackages.length === 1 ? 'package' : 'packages'} selected
            </span>
          </a>
        </div>

        {/* All Four Core Engine Sections */}
        <div className="mt-12 space-y-16">
          {visibleEngines.map((engine) => (
            <section
              key={engine.id}
              aria-labelledby={`engine-heading-${engine.id}`}
              className="space-y-7"
            >
              <div className="pb-5 border-b border-[#24242D] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#D9A74A]">
                    {engine.number} · {engine.subtitle}
                  </p>
                  <h2
                    id={`engine-heading-${engine.id}`}
                    className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-1.5 leading-tight"
                  >
                    {engine.title}
                  </h2>
                </div>
                <p className="text-sm text-[#A1A1AA] max-w-xl leading-relaxed">
                  {engine.overview}
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-6 items-stretch">
                {engine.packages.map((pkg) => {
                  const isSelected = selectedIds.includes(pkg.id);
                  return (
                    <article
                      key={pkg.id}
                      className={`rounded-xl border p-6 sm:p-7 flex flex-col justify-between transition-colors ${
                        isSelected
                          ? 'border-[#D9A74A] bg-[#14130F]/95'
                          : 'border-[#24242D] bg-[#0F0F13]/85 hover:border-[#3A3A47]'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-medium text-[#D9A74A]">{pkg.tierLabel}</p>
                            <h3 className="text-xl font-semibold text-[#F5F4F0] mt-1.5 leading-snug">
                              {pkg.name}
                            </h3>
                          </div>
                          <span
                            aria-hidden="true"
                            className={`w-7 h-7 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'border-[#D9A74A] bg-[#D9A74A] text-[#0A0906]'
                                : 'border-[#2C2C36] text-[#A1A1AA]'
                            }`}
                          >
                            {isSelected ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Plus className="w-4 h-4" />
                            )}
                          </span>
                        </div>

                        <p className="mt-3 text-sm text-[#D4D4D8] leading-relaxed">
                          {pkg.positioning}
                        </p>

                        {/* Deliverables */}
                        <div className="mt-5 pt-5 border-t border-[#1E1E26]">
                          <h4 className="text-[11px] font-semibold text-[#A1A1AA] uppercase tracking-wider">
                            Scope &amp; Deliverables
                          </h4>
                          <ul className="mt-3 space-y-2.5">
                            {pkg.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-[#E4E4E7] leading-snug"
                              >
                                <Check className="w-4 h-4 text-[#D9A74A] shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Process Depth & Client Outcome */}
                        <div className="mt-5 pt-5 border-t border-[#1E1E26] space-y-3 text-xs leading-relaxed">
                          <div>
                            <span className="font-semibold text-[#F5F4F0]">Process Depth: </span>
                            <span className="text-[#A1A1AA]">{pkg.processDepth}</span>
                          </div>
                          <div>
                            <span className="font-semibold text-[#ECC26E]">Client Outcome: </span>
                            <span className="text-[#D4D4D8]">{pkg.clientOutcome}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-5 border-t border-[#1E1E26]">
                        <button
                          type="button"
                          onClick={() => togglePackage(pkg.id)}
                          aria-pressed={isSelected}
                          className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                            isSelected
                              ? 'bg-[#D9A74A] text-[#0A0906] hover:bg-[#ECC26E]'
                              : 'border border-[#2C2C36] text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E]'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Selected for Project</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" />
                              <span>Select Package</span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Live Selection Summary + Two-Action Checkout / Invoice Request Desk */}
        <section
          id="package-checkout-desk"
          aria-label="Selected packages invoice request and 70 percent deposit checkout"
          className="mt-20 pt-14 border-t border-[#24242D]"
        >
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-medium text-[#D9A74A]">
              Next Step · Connected to Your Selection
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F4F0] mt-2">
              Request an invoice or pay your 70% upfront deposit.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Every package you selected above flows directly into your invoice request or your
              Paystack deposit metadata — no re-typing required.
            </p>
          </div>

          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 items-start">
            {/* Live Selected Packages Summary (Zero Prices) */}
            <aside className="rounded-2xl border border-[#24242D] bg-[#0F0F13]/90 p-6 sm:p-7 lg:sticky lg:top-24">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#1E1E26]">
                <div>
                  <h3 className="text-base font-semibold text-[#F5F4F0]">
                    Selected Packages Summary
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-0.5 font-mono-tabular">
                    {selectedPackages.length}{' '}
                    {selectedPackages.length === 1 ? 'package' : 'packages'} chosen across our
                    engines
                  </p>
                </div>
                {selectedPackages.length > 0 && (
                  <button
                    type="button"
                    onClick={clearSelection}
                    className="text-xs font-medium text-[#A1A1AA] hover:text-[#ECC26E] transition-colors"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {selectedPackages.length === 0 ? (
                <div className="py-8 text-center">
                  <Layers className="w-8 h-8 text-[#D9A74A]/50 mx-auto" />
                  <p className="mt-3 text-sm font-medium text-[#F5F4F0]">
                    No packages selected yet
                  </p>
                  <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">
                    Click “Select Package” on one or more tiers above across any of the four
                    engines to build your studio brief.
                  </p>
                </div>
              ) : (
                <ul className="mt-4 divide-y divide-[#1E1E26]">
                  {selectedPackages.map((pkg) => (
                    <li
                      key={pkg.id}
                      className="py-3.5 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[#D9A74A]">
                          {pkg.engineNumber} · {pkg.engineSubtitle}
                        </p>
                        <p className="text-sm font-semibold text-[#F5F4F0] mt-0.5">
                          {pkg.name}
                        </p>
                        <p className="text-xs text-[#A1A1AA] mt-0.5">{pkg.tierLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removePackage(pkg.id)}
                        aria-label={`Remove ${pkg.name}`}
                        className="w-8 h-8 rounded-lg border border-[#24242D] flex items-center justify-center text-[#A1A1AA] hover:text-red-300 hover:border-red-400/50 transition-colors shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-5 pt-4 border-t border-[#1E1E26] text-xs text-[#A1A1AA] leading-relaxed">
                All Richson Creatives engagements are scoped to your deliverables and timeline.
                Production begins upon clearance of the agreed 70% upfront deposit, with the 30%
                balance due on approved handover.
              </div>
            </aside>

            {/* Action Panel: Request an Invoice OR Make 70% Deposit */}
            <div className="rounded-2xl border border-[#24242D] bg-[#0F0F13]/90 p-6 sm:p-8">
              {/* Two-Action Mode Switcher */}
              <div
                role="tablist"
                aria-label="Choose package action"
                className="grid sm:grid-cols-2 gap-3 mb-7"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={actionMode === 'invoice'}
                  onClick={() => setActionMode('invoice')}
                  className={`text-left rounded-xl border p-4 transition-colors ${
                    actionMode === 'invoice'
                      ? 'border-[#D9A74A] bg-[#D9A74A]/12 text-[#F5F4F0]'
                      : 'border-[#24242D] bg-[#0A0A0E] text-[#A1A1AA] hover:border-[#3A3A47]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#D9A74A]">Action A</span>
                    <FileText className="w-4 h-4 text-[#D9A74A]" />
                  </div>
                  <div className="mt-1 text-base font-semibold text-[#F5F4F0]">
                    Request an Invoice
                  </div>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Send selected packages &amp; brief for a formal quote.
                  </p>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={actionMode === 'deposit'}
                  onClick={() => setActionMode('deposit')}
                  className={`text-left rounded-xl border p-4 transition-colors ${
                    actionMode === 'deposit'
                      ? 'border-[#D9A74A] bg-[#D9A74A]/12 text-[#F5F4F0]'
                      : 'border-[#24242D] bg-[#0A0A0E] text-[#A1A1AA] hover:border-[#3A3A47]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#D9A74A]">Action B</span>
                    <CreditCard className="w-4 h-4 text-[#D9A74A]" />
                  </div>
                  <div className="mt-1 text-base font-semibold text-[#F5F4F0]">
                    Pay 70% Deposit to Start
                  </div>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Enter agreed GHS total &amp; pay 70% upfront via Paystack.
                  </p>
                </button>
              </div>

              {actionMode === 'invoice' ? (
                invSuccess ? (
                  <div className="space-y-5 py-3">
                    <div className="flex items-start gap-3.5 rounded-xl border border-[#D9A74A]/45 bg-[#D9A74A]/10 p-5">
                      <CheckCircle2 className="w-6 h-6 text-[#ECC26E] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-lg font-semibold text-[#F5F4F0]">
                          Package Invoice Request Submitted
                        </h3>
                        <p className="mt-1.5 text-sm text-[#D4D4D8] leading-relaxed">
                          Thank you, <strong className="text-[#F5F4F0]">{invName}</strong>. Our
                          studio will prepare and email an itemised invoice based on your selected
                          packages and project brief. Once you receive your agreed total, you can
                          return here to pay your 70% deposit to begin work.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#24242D] bg-[#08080B] p-4 space-y-2 text-xs text-[#D4D4D8]">
                      <div>
                        <span className="text-[#A1A1AA]">Telephone / Phone:</span>{' '}
                        <span className="font-mono-tabular text-[#F5F4F0]">{invPhone}</span>
                      </div>
                      <div className="font-semibold text-[#D9A74A] pt-1">Included Packages:</div>
                      <ul className="space-y-1">
                        {formattedPackageLabels.map((label) => (
                          <li key={label}>— {label}</li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setInvSuccess(false);
                        setInvName('');
                        setInvEmail('');
                        setInvPhone('');
                        setInvRefNote('');
                        setInvMessage('');
                      }}
                      className="px-5 py-2.5 rounded-lg border border-[#2C2C36] text-xs font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
                    >
                      Submit another invoice request
                    </button>
                  </div>
                ) : (
                  <form
                    action={WEB3FORMS_ENDPOINT}
                    method="POST"
                    onSubmit={handleRequestInvoice}
                    noValidate
                    className="space-y-4"
                  >
                    <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                    <input
                      type="hidden"
                      name="selected_packages"
                      value={formattedPackageLabels.join(' | ')}
                    />

                    {invError && (
                      <div
                        role="alert"
                        className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-200"
                      >
                        {invError}
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="pkg-inv-name"
                          className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                        >
                          Full Name / Organisation *
                        </label>
                        <input
                          id="pkg-inv-name"
                          name="name"
                          type="text"
                          required
                          value={invName}
                          onChange={(e) => setInvName(e.target.value)}
                          placeholder="Your name or business"
                          className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="pkg-inv-email"
                          className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="pkg-inv-email"
                          name="email"
                          type="email"
                          required
                          value={invEmail}
                          onChange={(e) => setInvEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="pkg-inv-phone"
                          className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                        >
                          Telephone / Phone Number *
                        </label>
                        <input
                          id="pkg-inv-phone"
                          name="phone_number"
                          type="tel"
                          autoComplete="tel"
                          required
                          value={invPhone}
                          onChange={(e) => setInvPhone(e.target.value)}
                          placeholder="e.g., +233 55 123 4567"
                          className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm font-mono-tabular text-[#F5F4F0] placeholder:font-sans placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="pkg-inv-ref"
                          className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                        >
                          Optional Invoice Reference / Country / Notes
                        </label>
                        <input
                          id="pkg-inv-ref"
                          name="invoice_reference_or_notes"
                          type="text"
                          value={invRefNote}
                          onChange={(e) => setInvRefNote(e.target.value)}
                          placeholder="e.g., Existing quote ref or country"
                          className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="pkg-inv-message"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Project Brief, Scope &amp; Timeline *
                      </label>
                      <textarea
                        id="pkg-inv-message"
                        name="message"
                        rows={4}
                        required
                        value={invMessage}
                        onChange={(e) => setInvMessage(e.target.value)}
                        placeholder="Share key details about your brand, manuscript, website, or campaign goals and your target timeline..."
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={invSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] disabled:opacity-60 transition-colors"
                    >
                      {invSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Request...</span>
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
              ) : depReceipt ? (
                <div className="space-y-5 py-3">
                  <div className="flex items-start gap-3.5 rounded-xl border border-[#D9A74A]/45 bg-[#D9A74A]/10 p-5">
                    <CheckCircle2 className="w-6 h-6 text-[#ECC26E] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-lg font-semibold text-[#F5F4F0]">
                        70% Upfront Deposit Confirmed
                      </h3>
                      <p className="mt-1.5 text-sm text-[#D4D4D8] leading-relaxed">
                        Thank you, <strong className="text-[#F5F4F0]">{depReceipt.clientName}</strong>.
                        Your 70% upfront deposit has been processed via Paystack. Paystack sends an
                        email receipt directly to{' '}
                        <strong className="text-[#ECC26E]">{depReceipt.clientEmail}</strong>. The
                        remaining 30% balance becomes due upon final approval and file handover.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#24242D] bg-[#08080B] p-5 divide-y divide-[#1D1D24] text-sm">
                    <div className="py-2 flex items-center justify-between gap-4">
                      <span className="text-[#A1A1AA]">Transaction Reference</span>
                      <span className="font-mono-tabular font-semibold text-[#ECC26E]">
                        {depReceipt.transactionReference}
                      </span>
                    </div>
                    <div className="py-2 flex items-center justify-between gap-4">
                      <span className="text-[#A1A1AA]">Invoice / Quote Reference</span>
                      <span className="font-mono-tabular text-[#F5F4F0]">
                        {depReceipt.invoiceReference}
                      </span>
                    </div>
                    <div className="py-2 flex items-center justify-between gap-4">
                      <span className="text-[#A1A1AA]">Telephone / Phone</span>
                      <span className="font-mono-tabular text-[#F5F4F0]">
                        {depReceipt.clientPhone}
                      </span>
                    </div>
                    <div className="py-2 flex items-center justify-between gap-4">
                      <span className="text-[#A1A1AA]">70% Upfront Deposit Paid</span>
                      <span className="font-mono-tabular font-bold text-[#D9A74A]">
                        GHS {formatGhs(depReceipt.depositPaidGhs)}
                      </span>
                    </div>
                    <div className="py-2 flex items-center justify-between gap-4">
                      <span className="text-[#A1A1AA]">Remaining 30% Balance (on Completion)</span>
                      <span className="font-mono-tabular text-[#D4D4D8]">
                        GHS {formatGhs(depReceipt.remainingBalanceGhs)}
                      </span>
                    </div>
                    <div className="pt-3 text-xs text-[#D4D4D8]">
                      <div className="text-[#A1A1AA] mb-1">Selected Packages:</div>
                      <ul className="space-y-1">
                        {depReceipt.packages.map((item) => (
                          <li key={item}>— {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setDepReceipt(null);
                      setAgreedTotalInput('');
                    }}
                    className="px-5 py-2.5 rounded-lg border border-[#2C2C36] text-xs font-semibold text-[#F5F4F0] hover:border-[#D9A74A] hover:text-[#ECC26E] transition-colors"
                  >
                    Start another deposit payment
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePay70Deposit} noValidate className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-[#A1A1AA]">
                      Enter your agreed project total in GHS to calculate and pay the{' '}
                      <strong className="text-[#F5F4F0]">70% upfront deposit</strong> before work
                      starts.
                    </p>
                    {isPaystackTestKey() && (
                      <span className="text-xs font-mono-tabular text-[#ECC26E]">
                        Test Mode Active
                      </span>
                    )}
                  </div>

                  {depError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-200"
                    >
                      {depError}
                    </div>
                  )}

                  {depNotice && (
                    <div className="rounded-lg border border-[#D9A74A]/35 bg-[#D9A74A]/10 px-4 py-3 text-xs sm:text-sm text-[#ECC26E]">
                      {depNotice}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="dep-name"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Client Name / Organisation *
                      </label>
                      <input
                        id="dep-name"
                        type="text"
                        required
                        value={depName}
                        onChange={(e) => setDepName(e.target.value)}
                        placeholder="Full name or organisation"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="dep-email"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Client Email Address *
                      </label>
                      <input
                        id="dep-email"
                        type="email"
                        required
                        value={depEmail}
                        onChange={(e) => setDepEmail(e.target.value)}
                        placeholder="receipts@company.com"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="dep-phone"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Telephone / Phone Number *
                      </label>
                      <input
                        id="dep-phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={depPhone}
                        onChange={(e) => setDepPhone(e.target.value)}
                        placeholder="e.g., +233 55 123 4567"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm font-mono-tabular text-[#F5F4F0] placeholder:font-sans placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="dep-ref"
                        className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                      >
                        Invoice / Quote Reference (Optional)
                      </label>
                      <input
                        id="dep-ref"
                        type="text"
                        value={depInvoiceRef}
                        onChange={(e) => setDepInvoiceRef(e.target.value)}
                        placeholder="e.g., INV-2026-014"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] px-3.5 py-2.5 text-sm font-mono-tabular text-[#F5F4F0] placeholder:font-sans placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="dep-total"
                      className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
                    >
                      Agreed Project Total (GHS) *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono-tabular font-semibold text-[#D9A74A]">
                        GHS
                      </span>
                      <input
                        id="dep-total"
                        type="number"
                        min="2"
                        step="0.01"
                        required
                        value={agreedTotalInput}
                        onChange={(e) => setAgreedTotalInput(e.target.value)}
                        placeholder="0.00"
                        className="w-full rounded-lg border border-[#24242D] bg-[#08080B] pl-14 pr-3.5 py-2.5 text-sm font-mono-tabular text-[#F5F4F0] placeholder:text-[#71717A] focus:border-[#D9A74A] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Live 70% / 30% Split Breakdown */}
                  <div className="rounded-xl border border-[#24242D] bg-[#08080B] p-4 sm:p-5 grid sm:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-[#A1A1AA]">
                        70% Upfront Deposit (Pay Now)
                      </div>
                      <div className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#D9A74A] font-mono-tabular">
                        GHS {formatGhs(depositGhs)}
                      </div>
                    </div>
                    <div className="sm:border-l sm:border-[#1E1E26] sm:pl-4">
                      <div className="text-xs text-[#A1A1AA]">
                        30% Balance (Due on Completion)
                      </div>
                      <div className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#D4D4D8] font-mono-tabular">
                        GHS {formatGhs(balanceGhs)}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={depLoading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D9A74A] text-[#0A0906] text-sm font-semibold hover:bg-[#ECC26E] disabled:opacity-60 transition-colors"
                  >
                    {depLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Opening Paystack Checkout...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>
                          {hasValidTotal
                            ? `Pay 70% Deposit (GHS ${formatGhs(depositGhs)})`
                            : 'Pay 70% Deposit via Paystack'}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
