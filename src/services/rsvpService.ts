import { weddingConfig } from '../config/weddingConfig';
import { formatTemplate, getTranslations, Language } from '../i18n';

export interface RsvpPayload {
  guestName: string;
  phone: string;
  attending: 'yes' | 'no';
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
 * Separate RSVP submission service designed to connect directly to Supabase.
 * - If Supabase credentials are configured in weddingConfig.rsvp, sends a real REST POST.
 * - If not yet configured, returns a validated preview confirmation without claiming
 *   that data was saved to a remote database.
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
    guestCount: payload.attending === 'yes' ? payload.guestCount : 0,
    message: payload.message.trim(),
  };

  const submittedAt = new Date().toISOString();
  const { supabaseUrl, supabaseAnonKey, tableName } = weddingConfig.rsvp;

  if (supabaseUrl && supabaseAnonKey) {
    const endpoint = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/${tableName}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        guest_name: normalized.guestName,
        phone: normalized.phone || null,
        attending: normalized.attending === 'yes',
        guest_count: normalized.guestCount,
        message: normalized.message || null,
        submitted_at: submittedAt,
      }),
    });

    if (!response.ok) {
      throw new Error(
        formatTemplate(t.rsvp.service.httpErrorPrefix, { status: response.status })
      );
    }

    return {
      ok: true,
      savedToBackend: true,
      submittedAt,
      payload: normalized,
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 420));

  return {
    ok: true,
    savedToBackend: false,
    submittedAt,
    payload: normalized,
  };
}
