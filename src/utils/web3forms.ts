export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const WEB3FORMS_ACCESS_KEY = '9e53f577-038b-4f9c-81f1-f547a1de3fb2';

export interface Web3FormsResult {
  success: boolean;
  message: string;
}

/**
 * Submits a clean JSON payload to Web3Forms via POST using the official React pattern.
 * Keeps top-level fields strictly to standard Web3Forms keys (`access_key`, `subject`,
 * `from_name`, `name`, `email`, `message`) and formats any extra scoping fields cleanly
 * inside `message` so Cloudflare / Web3Forms anti-spam filters never flag custom fields.
 */
export async function submitToWeb3Forms(
  fields: Record<string, string>
): Promise<Web3FormsResult> {
  const name = (fields.name || '').trim();
  const email = (fields.email || '').trim();
  const baseMessage = (fields.message || '').trim();
  const subject = (fields.subject || 'New Richson Creatives Enquiry').trim();

  const extraLines: string[] = [];
  Object.entries(fields).forEach(([key, value]) => {
    if (
      key === 'access_key' ||
      key === 'name' ||
      key === 'email' ||
      key === 'message' ||
      key === 'subject' ||
      key === 'from_name' ||
      key === 'botcheck'
    ) {
      return;
    }
    const trimmed = value.trim();
    if (trimmed !== '') {
      const label = key
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (ch) => ch.toUpperCase());
      extraLines.push(`${label}: ${trimmed}`);
    }
  });

  const combinedMessage =
    extraLines.length > 0
      ? `${extraLines.join('\n')}\n\nProject Brief:\n${baseMessage}`
      : baseMessage;

  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    from_name: 'Richson Creatives Website',
    subject,
    name,
    email,
    message: combinedMessage,
  };

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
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
          'We could not submit your form right now. Please try again or email info@richsoncreatives.com directly.',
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
