'use client';

import React, { useEffect, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { weddingConfig } from '../../config/weddingConfig';
import { useTranslation } from '../../i18n';
import {
  GuestSide,
  RsvpPayload,
  RsvpSubmissionResult,
  submitRsvp,
  validateRsvp,
} from '../../services/rsvpService';
import { PixelCharacter, PixelHeart, PixelStar } from '../pixel/PixelSprites';
import { PixelButton } from '../pixel/PixelUI';

const INITIAL_FORM: RsvpPayload = {
  guestName: '',
  phone: '',
  attending: 'yes',
  side: 'both',
  guestCount: 1,
  message: '',
};

export const RSVPForm: React.FC = () => {
  const { t, l, language } = useTranslation();
  const [form, setForm] = useState<RsvpPayload>(INITIAL_FORM);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof RsvpPayload, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<RsvpSubmissionResult | null>(null);

  // Re-translate active validation messages immediately if user switches language
  useEffect(() => {
    if (!hasAttemptedSubmit) return;
    const validation = validateRsvp(form, language);
    setErrors(validation.errors);
  }, [language, hasAttemptedSubmit, form]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);
    setSubmitError(null);

    const validation = validateRsvp(form, language);
    if (!validation.valid) {
      setErrors(validation.errors);
      soundEngine.playClick();
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await submitRsvp(form, language);
      setResult(response);
      soundEngine.playCelebration();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : t.rsvp.genericError);
    } finally {
      setSubmitting(false);
    }
  };

  const getSideLabel = (side: GuestSide) => {
    if (side === 'groom') return t.rsvp.sideGroom;
    if (side === 'bride') return t.rsvp.sideBride;
    return t.rsvp.sideBoth;
  };

  return (
    <section
      id="rsvp"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FFF8EE] border-t-[3px] border-[#3D2B24]"
    >
      <div className="max-w-[740px] mx-auto">
        <div className="text-center mb-10">
          <p className="font-pixel text-[9px] sm:text-[10px] text-[#C94469] tracking-widest mb-3">
            {t.rsvp.replyByPrefix} {l(weddingConfig.rsvp.rsvpDeadline).toUpperCase()}
          </p>
          <h2 className="font-pixel text-sm sm:text-lg md:text-xl text-[#3D2B24] tracking-wide text-balance">
            {t.rsvp.title}
          </h2>
          <p className="mt-3 font-story text-base text-[#5C4338]">
            {t.rsvp.subtitle}
          </p>
        </div>

        {result ? (
          /* ================= PIXEL CELEBRATION CONFIRMATION SCREEN ================= */
          <div className="pixel-box p-6 sm:p-10 text-center flex flex-col items-center gap-5">
            <div className="flex items-center justify-center gap-4">
              <PixelStar size={18} color="#F5B841" className="animate-sparkle" />
              <PixelHeart size={42} variant="pink" className="animate-pixel-float" />
              <PixelStar size={18} color="#F5B841" className="animate-sparkle" />
            </div>

            <div className="flex items-end justify-center gap-3">
              <PixelCharacter role="groom" outfit="wedding" pose="wave" size={64} />
              <PixelCharacter role="bride" outfit="wedding" pose="wave" facing="left" size={64} />
            </div>

            <h3 className="font-pixel text-base sm:text-xl text-[#C94469] tracking-wide">
              {result.payload.attending === 'yes'
                ? t.rsvp.questAccepted
                : t.rsvp.wishesReceived}
            </h3>

            <p className="font-story text-base sm:text-lg text-[#3D2B24] max-w-md">
              {t.rsvp.thankYouPrefix}{' '}
              <span className="font-bold">{result.payload.guestName}</span>.
            </p>

            {/* Summary Box */}
            <div className="w-full max-w-md p-4 bg-[#F2E4D0] border-2 border-[#3D2B24] text-left font-story text-sm text-[#3D2B24] space-y-1.5">
              <p>
                <span className="font-semibold">{t.rsvp.summaryAttendance}</span>{' '}
                {result.payload.attending === 'yes'
                  ? `${t.rsvp.summaryAttendingCount} (${result.payload.guestCount} ${
                      result.payload.guestCount === 1
                        ? t.rsvp.summaryGuestSingular
                        : t.rsvp.summaryGuestPlural
                    })`
                  : t.rsvp.summaryUnable}
              </p>
              {result.payload.attending === 'yes' && (
                <p>
                  <span className="font-semibold">{t.rsvp.summarySide}</span>{' '}
                  {getSideLabel(result.payload.side)}
                </p>
              )}
              {result.payload.phone && (
                <p>
                  <span className="font-semibold">{t.rsvp.summaryPhone}</span>{' '}
                  {result.payload.phone}
                </p>
              )}
              {result.payload.message && (
                <p>
                  <span className="font-semibold">{t.rsvp.summaryNote}</span> “
                  {result.payload.message}”
                </p>
              )}
            </div>

            {/* Honest Backend Storage Disclosure (dynamically localized) */}
            <div
              className={`w-full max-w-md p-3.5 border-2 text-xs sm:text-sm font-story leading-relaxed ${
                result.savedToBackend
                  ? 'bg-[#E5F2E4] border-[#4C7A49] text-[#284726]'
                  : 'bg-[#FFF3DC] border-[#B37A2B] text-[#5C3D12]'
              }`}
              role="status"
            >
              {result.savedToBackend
                ? t.rsvp.service.savedMessage
                : t.rsvp.service.previewMessage}
            </div>

            <PixelButton
              variant="cream"
              size="sm"
              onClick={() => {
                soundEngine.playClick();
                setResult(null);
              }}
            >
              {t.rsvp.editResponse}
            </PixelButton>
          </div>
        ) : (
          /* ================= PIXEL RPG RSVP FORM ================= */
          <form onSubmit={handleSubmit} noValidate className="pixel-box p-6 sm:p-9 space-y-6">
            {/* Guest Name */}
            <div>
              <label
                htmlFor="rsvp-name"
                className="block font-pixel text-[10px] sm:text-[11px] text-[#3D2B24] mb-2"
              >
                {t.rsvp.guestNameLabel} <span className="text-[#C94469]">*</span>
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={form.guestName}
                onChange={(e) => setForm({ ...form, guestName: e.target.value })}
                placeholder={t.rsvp.guestNamePlaceholder}
                className="w-full px-4 py-3 min-h-[46px] bg-white border-2 border-[#3D2B24] font-story text-base text-[#3D2B24] placeholder:text-[#9A8478] focus:outline-none focus:ring-2 focus:ring-[#D96B8A]"
              />
              {errors.guestName && (
                <p className="mt-1.5 text-sm text-[#B8324F] font-medium" role="alert">
                  {errors.guestName}
                </p>
              )}
            </div>

            {/* Phone Number (Optional) */}
            <div>
              <label
                htmlFor="rsvp-phone"
                className="block font-pixel text-[10px] sm:text-[11px] text-[#3D2B24] mb-2"
              >
                {t.rsvp.phoneLabel}{' '}
                <span className="font-story text-xs font-normal text-[#6E5246]">
                  {t.rsvp.optional}
                </span>
              </label>
              <input
                id="rsvp-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder={t.rsvp.phonePlaceholder}
                className="w-full px-4 py-3 min-h-[46px] bg-white border-2 border-[#3D2B24] font-story text-base text-[#3D2B24] placeholder:text-[#9A8478] focus:outline-none focus:ring-2 focus:ring-[#D96B8A]"
              />
              {errors.phone && (
                <p className="mt-1.5 text-sm text-[#B8324F] font-medium" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Attendance Choice */}
            <fieldset>
              <legend className="font-pixel text-[10px] sm:text-[11px] text-[#3D2B24] mb-2.5">
                {t.rsvp.attendanceLegend}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setForm({ ...form, attending: 'yes', guestCount: Math.max(1, form.guestCount) });
                  }}
                  aria-pressed={form.attending === 'yes'}
                  className={`px-4 py-3.5 min-h-[48px] border-2 border-[#3D2B24] font-pixel text-[10px] sm:text-[11px] cursor-pointer transition-colors ${
                    form.attending === 'yes'
                      ? 'bg-[#9DC09A] text-[#3D2B24] shadow-[0_3px_0_0_#3D2B24]'
                      : 'bg-white text-[#6E5246] hover:bg-[#F5E6D3]'
                  }`}
                >
                  {t.rsvp.attendYes}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setForm({ ...form, attending: 'no' });
                  }}
                  aria-pressed={form.attending === 'no'}
                  className={`px-4 py-3.5 min-h-[48px] border-2 border-[#3D2B24] font-pixel text-[10px] sm:text-[11px] cursor-pointer transition-colors ${
                    form.attending === 'no'
                      ? 'bg-[#F7B2C4] text-[#3D2B24] shadow-[0_3px_0_0_#3D2B24]'
                      : 'bg-white text-[#6E5246] hover:bg-[#F5E6D3]'
                  }`}
                >
                  {t.rsvp.attendNo}
                </button>
              </div>
            </fieldset>

            {/* Side Selector & Number of Guests (when attending) */}
            {form.attending === 'yes' && (
              <div className="space-y-6">
                <fieldset>
                  <legend className="font-pixel text-[10px] sm:text-[11px] text-[#3D2B24] mb-2.5">
                    {t.rsvp.sideLegend}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: 'groom', label: t.rsvp.sideGroom },
                        { id: 'bride', label: t.rsvp.sideBride },
                        { id: 'both', label: t.rsvp.sideBoth },
                      ] as const
                    ).map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setForm({ ...form, side: option.id });
                        }}
                        aria-pressed={form.side === option.id}
                        className={`px-3 py-3 min-h-[46px] border-2 border-[#3D2B24] font-story text-sm font-semibold cursor-pointer transition-colors ${
                          form.side === option.id
                            ? 'bg-[#F7B2C4] text-[#3D2B24] shadow-[0_3px_0_0_#3D2B24]'
                            : 'bg-white text-[#6E5246] hover:bg-[#F5E6D3]'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label className="block font-pixel text-[10px] sm:text-[11px] text-[#3D2B24] mb-2">
                    {t.rsvp.guestCountLabel}
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    {Array.from(
                      { length: weddingConfig.rsvp.maxGuestsPerParty },
                      (_, i) => i + 1
                    ).map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setForm({ ...form, guestCount: count });
                        }}
                        aria-pressed={form.guestCount === count}
                        className={`min-w-[46px] min-h-[46px] border-2 border-[#3D2B24] font-pixel text-xs tabular-nums cursor-pointer transition-colors ${
                          form.guestCount === count
                            ? 'bg-[#F6A97A] text-[#3D2B24] shadow-[0_3px_0_0_#3D2B24]'
                            : 'bg-white text-[#6E5246] hover:bg-[#F5E6D3]'
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                  {errors.guestCount && (
                    <p className="mt-1.5 text-sm text-[#B8324F] font-medium" role="alert">
                      {errors.guestCount}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Message to the Couple */}
            <div>
              <label
                htmlFor="rsvp-message"
                className="block font-pixel text-[10px] sm:text-[11px] text-[#3D2B24] mb-2"
              >
                {t.rsvp.messageLabel}{' '}
                <span className="font-story text-xs font-normal text-[#6E5246]">
                  {t.rsvp.optional}
                </span>
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={t.rsvp.messagePlaceholder}
                className="w-full px-4 py-3 bg-white border-2 border-[#3D2B24] font-story text-base text-[#3D2B24] placeholder:text-[#9A8478] focus:outline-none focus:ring-2 focus:ring-[#D96B8A]"
              />
            </div>

            {submitError && (
              <p
                className="p-3 bg-[#FDE8EC] border-2 border-[#B8324F] text-sm text-[#8F203A] font-medium"
                role="alert"
              >
                {submitError}
              </p>
            )}

            <div className="pt-2">
              <PixelButton
                type="submit"
                variant="pink"
                size="lg"
                disabled={submitting}
                className="w-full"
              >
                <span>{submitting ? t.rsvp.sendingButton : t.rsvp.submitButton}</span>
                <PixelHeart size={16} variant="red" />
              </PixelButton>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
