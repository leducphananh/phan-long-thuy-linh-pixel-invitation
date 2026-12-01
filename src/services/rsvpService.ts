import { weddingConfig } from '../config/weddingConfig';
import { formatTemplate, getTranslations, Language } from '../i18n';

export type GuestSide = 'groom' | 'bride' | 'both';

export interface RsvpPayload {
  guestName: string;
  phone: string;
  attending: 'yes' | 'no';
  side: GuestSide;
  guestCount: number;
  message: string;
}

export interface RsvpValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof RsvpPayload, string>>;
}

export interface RsvpSubmissionResult {
  ok: boolean;
  savedToBackend: boolean;
  mode: 'google_sheet' | 'supabase' | 'local';
  submittedAt: string;
  payload: RsvpPayload;
}

export function validateRsvp(
  data: RsvpPayload,
  language: Language
): RsvpValidationResult {
  const t = getTranslations(language);
  const errors: Partial<Record<keyof RsvpPayload, string>> = {};

  const trimmedName = data.guestName.trim();
  if (!trimmedName) {
    errors.guestName = t.rsvp.validation.nameRequired;
  } else if (trimmedName.length < 2) {
    errors.guestName = t.rsvp.validation.nameTooShort;
  }

  if (data.phone.trim()) {
    const cleaned = data.phone.replace(/[\s\-()+.]/g, '');
    if (!/^\d{7,15}$/.test(cleaned)) {
      errors.phone = t.rsvp.validation.phoneInvalid;
    }
  }

  if (data.attending === 'yes') {
    if (
      !Number.isInteger(data.guestCount) ||
      data.guestCount < 1 ||
      data.guestCount > weddingConfig.rsvp.maxGuestsPerParty
    ) {
      errors.guestCount = formatTemplate(t.rsvp.validation.guestCountInvalid, {
        max: weddingConfig.rsvp.maxGuestsPerParty,
      });
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Submits RSVP to Next.js `/api/rsvp` route (Google Sheets Service Account + Supabase backup).
 * Falls back cleanly and reports `savedToBackend: false` if neither backend is configured.
 */
export async function submitRsvp(
  payload: RsvpPayload,
  language: Language
): Promise<RsvpSubmissionResult> {
  const t = getTranslations(language);
  const normalized: RsvpPayload = {
    guestName: payload.guestName.trim(),
    phone: payload.phone.trim(),
    attending: payload.attending,
    side: payload.side,
    guestCount: payload.attending === 'yes' ? payload.guestCount : 0,
    message: payload.message.trim(),
  };

  const submittedAt = new Date().toISOString();

  const response = await fetch('/api/rsvp', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: normalized.guestName,
      phone: normalized.phone,
      attending: normalized.attending === 'yes',
      side: normalized.side,
      guestsCount: normalized.guestCount,
      message: normalized.message,
    }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    success?: boolean;
    savedToBackend?: boolean;
    mode?: 'google_sheet' | 'supabase' | 'local';
    message?: string;
  };

  if (!response.ok || !data.success) {
    throw new Error(
      data.message ||
        formatTemplate(t.rsvp.service.httpErrorPrefix, { status: response.status })
    );
  }

  return {
    ok: true,
    savedToBackend: Boolean(data.savedToBackend),
    mode: data.mode || 'local',
    submittedAt,
    payload: normalized,
  };
}
