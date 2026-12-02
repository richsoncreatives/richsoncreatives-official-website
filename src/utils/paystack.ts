const PAYSTACK_INLINE_SRC = 'https://js.paystack.co/v2/inline.js';

/**
 * Fallback live Paystack public key (publishable browser key only).
 * Override in Cloudflare Pages or local `.env` with `VITE_PAYSTACK_PUBLIC_KEY`
 * (or `PAYSTACK_PUBLIC_KEY`) to switch effortlessly to a `pk_test_...` key for testing.
 *
 * SECURITY NOTE: NEVER place any Paystack secret key (`sk_...`) or restricted key
 * (`rk_...`) in frontend source code, Vite env vars, or Git repositories.
 */
const FALLBACK_PAYSTACK_PUBLIC_KEY =
  'pk_live_a1e879f13b02b9f04c1be2559bad1f1820a25e0f';

export interface PaystackCustomField {
  display_name: string;
  variable_name: string;
  value: string;
}

export interface PaystackTransactionResult {
  reference: string;
  status?: string;
  trans?: string;
  transaction?: string;
  message?: string;
}

export interface PaystackCheckoutOptions {
  email: string;
  amountGhs: number;
  clientName: string;
  phone?: string;
  invoiceReference: string;
  paymentStage: string;
  selectedPackages?: string[];
  onSuccess: (transaction: PaystackTransactionResult) => void;
  onCancel?: () => void;
  onError?: (message: string) => void;
}

interface PaystackPopInstance {
  newTransaction: (config: {
    key: string;
    email: string;
    amount: number;
    currency: string;
    ref?: string;
    metadata: Record<string, unknown>;
    onSuccess: (transaction: PaystackTransactionResult) => void;
    onCancel?: () => void;
    onError?: (err: { message?: string }) => void;
  }) => void;
}

declare global {
  interface Window {
    PaystackPop?: new () => PaystackPopInstance;
  }
}

export function getPaystackPublicKey(): string {
  const env = import.meta.env as Record<string, string | undefined>;
  const configured = (
    env.VITE_PAYSTACK_PUBLIC_KEY ||
    env.PAYSTACK_PUBLIC_KEY ||
    ''
  ).trim();
  return configured || FALLBACK_PAYSTACK_PUBLIC_KEY;
}

export function isPaystackTestKey(): boolean {
  return getPaystackPublicKey().startsWith('pk_test_');
}

export function formatGhs(amount: number): string {
  return new Intl.NumberFormat('en-GH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

let scriptLoadPromise: Promise<void> | null = null;

function ensurePaystackScriptLoaded(): Promise<void> {
  if (typeof window !== 'undefined' && typeof window.PaystackPop === 'function') {
    return Promise.resolve();
  }

  if (scriptLoadPromise) {
    return scriptLoadPromise;
  }

  scriptLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${PAYSTACK_INLINE_SRC}"]`
    );

    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => {
          scriptLoadPromise = null;
          reject(new Error('Could not load Paystack checkout library.'));
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src = PAYSTACK_INLINE_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptLoadPromise = null;
      reject(new Error('Could not load Paystack checkout library.'));
    };
    document.head.appendChild(script);
  });

  return scriptLoadPromise;
}

/**
 * Opens the Paystack Inline v2 checkout popup overlay in GHS.
 * Converts the GHS amount to pesewas via `Math.round(amountGhs * 100)`.
 */
export async function launchPaystackCheckout(
  options: PaystackCheckoutOptions
): Promise<void> {
  const {
    email,
    amountGhs,
    clientName,
    phone,
    invoiceReference,
    paymentStage,
    selectedPackages,
    onSuccess,
    onCancel,
    onError,
  } = options;

  if (!Number.isFinite(amountGhs) || amountGhs <= 0) {
    onError?.('Please enter a valid payment amount in GHS greater than zero.');
    return;
  }

  const amountInPesewas = Math.round(amountGhs * 100);
  if (amountInPesewas < 100) {
    onError?.('Minimum payable amount is GHS 1.00.');
    return;
  }

  try {
    await ensurePaystackScriptLoaded();
  } catch (err) {
    onError?.(
      err instanceof Error
        ? err.message
        : 'Unable to load Paystack Inline checkout. Please check your connection.'
    );
    return;
  }

  if (!window.PaystackPop) {
    onError?.('Paystack checkout is unavailable right now. Please refresh and try again.');
    return;
  }

  const publicKey = getPaystackPublicKey();
  const trimmedPhone = (phone || '').trim();
  const customFields: PaystackCustomField[] = [
    {
      display_name: 'Client Name',
      variable_name: 'client_name',
      value: clientName.trim(),
    },
    ...(trimmedPhone
      ? [
          {
            display_name: 'Telephone / Phone Number',
            variable_name: 'phone_number',
            value: trimmedPhone,
          },
        ]
      : []),
    {
      display_name: 'Invoice / Project Reference',
      variable_name: 'invoice_reference',
      value: invoiceReference.trim() || 'Not Provided',
    },
    {
      display_name: 'Payment Stage',
      variable_name: 'payment_stage',
      value: paymentStage,
    },
  ];

  if (selectedPackages && selectedPackages.length > 0) {
    customFields.push({
      display_name: 'Selected Packages',
      variable_name: 'selected_packages',
      value: selectedPackages.join(' | '),
    });
  }

  const paystack = new window.PaystackPop();
  paystack.newTransaction({
    key: publicKey,
    email: email.trim(),
    amount: amountInPesewas,
    currency: 'GHS',
    metadata: {
      client_name: clientName.trim(),
      ...(trimmedPhone ? { phone: trimmedPhone } : {}),
      invoice_reference: invoiceReference.trim() || 'Not Provided',
      payment_stage: paymentStage,
      ...(selectedPackages && selectedPackages.length > 0
        ? { selected_packages: selectedPackages }
        : {}),
      custom_fields: customFields,
    },
    onSuccess: (transaction) => {
      /**
       * SERVER-SIDE VERIFICATION HOOK (Optional Cloudflare Worker / Backend):
       * If automated fulfillment, CRM updates, or webhook reconciliation is added later,
       * send `transaction.reference` to a backend endpoint (e.g., `POST /api/paystack/verify`)
       * where your server verifies the transaction against:
       *   GET https://api.paystack.co/transaction/verify/${encodeURIComponent(transaction.reference)}
       * using `Authorization: Bearer ${env.PAYSTACK_SECRET_KEY}` stored strictly as a
       * server-side Cloudflare Worker / Pages Function secret (never in frontend code).
       */
      onSuccess(transaction);
    },
    onCancel: () => {
      onCancel?.();
    },
    onError: (err) => {
      onError?.(err?.message || 'Payment could not be completed. Please try again.');
    },
  });
}
