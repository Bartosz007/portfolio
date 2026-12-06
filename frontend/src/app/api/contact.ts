import { API_BASE_URL } from './baseUrl';

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  website: string;
};

export class ContactApiError extends Error {
  readonly code: string;
  readonly retryAfterSeconds?: number;

  constructor(
    code: string,
    retryAfterSeconds?: number,
  ) {
    super(code);
    this.name = 'ContactApiError';
    this.code = code;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export const submitContact = async (payload: ContactPayload) => {
  const response = await fetch(`${API_BASE_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    if (response.status === 429) {
      const retryAfterHeader = Number(response.headers.get('Retry-After'));
      const body = await response.json().catch(() => null) as { code?: string; retryAfterSeconds?: number } | null;
      throw new ContactApiError(
        body?.code ?? 'CONTACT_RATE_LIMITED',
        body?.retryAfterSeconds ?? (Number.isFinite(retryAfterHeader) && retryAfterHeader > 0 ? retryAfterHeader : 180),
      );
    }

    throw new Error('Contact form submission failed');
  }
};
