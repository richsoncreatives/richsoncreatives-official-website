export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const WEB3FORMS_ACCESS_KEY = 'c742054e-7d0e-4048-b2d2-81a2c7f999cd';

export interface Web3FormsResult {
  success: boolean;
  message: string;
}

/**
 * Submits a FormData payload to Web3Forms via POST.
 * Preserves access_key, required name/email/message fields, and any custom scoping metadata.
 */
export async function submitToWeb3Forms(
  fields: Record<string, string>
): Promise<Web3FormsResult> {
  const formData = new FormData();
  formData.append('access_key', WEB3FORMS_ACCESS_KEY);

  Object.entries(fields).forEach(([key, value]) => {
    if (key === 'access_key') return;
    const trimmed = value.trim();
    if (trimmed !== '') {
      formData.append(key, trimmed);
    }
  });

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (!response.ok || !data?.success) {
      return {
        success: false,
        message:
          data?.message ||
          'We could not submit your form right now. Please try again or contact us directly.',
      };
    }

    return {
      success: true,
      message: data.message || 'Submitted successfully.',
    };
  } catch {
    return {
      success: false,
      message:
        'Network error while submitting your request. Please check your connection and try again.',
    };
  }
}
