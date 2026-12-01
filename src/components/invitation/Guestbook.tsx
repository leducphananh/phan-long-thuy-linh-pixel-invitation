'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Clock, MessageCircle, RefreshCw, Send } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { useTranslation } from '../../i18n';
import {
  fetchGuestbook,
  GuestbookEntry,
  GuestbookRelationship,
  likeGuestbookWish,
  submitGuestbookWish,
  subscribeGuestbookRealtime,
} from '../../services/guestbookService';
import { PixelFlower, PixelHeart } from '../pixel/PixelSprites';
import { PixelButton } from '../pixel/PixelUI';

export const Guestbook: React.FC = () => {
  const { t, language } = useTranslation();
  const [wishes, setWishes] = useState<GuestbookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [relationship, setRelationship] = useState<GuestbookRelationship>('friend');
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});
  const [storageMode, setStorageMode] = useState<'supabase' | 'local'>('local');
  const [validationError, setValidationError] = useState<string | null>(null);

  const loadWishes = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchGuestbook();
      setWishes(res.data);
      setStorageMode(res.mode);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWishes();

    const unsubscribe = subscribeGuestbookRealtime(
      (newEntry) => {
        setWishes((prev) =>
          prev.some((item) => item.id === newEntry.id) ? prev : [newEntry, ...prev]
        );
      },
      (updatedEntry) => {
        setWishes((prev) =>
          prev.map((item) =>
            item.id === updatedEntry.id ? { ...item, ...updatedEntry } : item
          )
        );
      }
    );

    return () => {
      unsubscribe();
    };
  }, [loadWishes]);

  const handleSendWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setValidationError(t.guestbook.validation.nameRequired);
      soundEngine.playClick();
      return;
    }
    if (!message.trim()) {
      setValidationError(t.guestbook.validation.messageRequired);
      soundEngine.playClick();
      return;
    }

    setValidationError(null);
    setSubmitting(true);
    try {
      const res = await submitGuestbookWish({ name, message, relationship });
      if (res.success) {
        soundEngine.playHeart();
        setWishes((prev) =>
          prev.some((item) => item.id === res.entry.id) ? prev : [res.entry, ...prev]
        );
        setName('');
        setMessage('');
        setStorageMode(res.mode);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (id: string) => {
    if (likedMap[id]) return;
    soundEngine.playHeart();
    setLikedMap((prev) => ({ ...prev, [id]: true }));
    setWishes((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, likes_count: (item.likes_count || 0) + 1 } : item
      )
    );
    await likeGuestbookWish(id);
  };

  const formatRelativeTime = (isoString: string) => {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return t.guestbook.justNow;
    const diffMs = Date.now() - date.getTime();
    if (diffMs < 60 * 1000) return t.guestbook.justNow;
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    if (diffMinutes < 60) return `${diffMinutes} ${t.guestbook.minutesAgoSuffix}`;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHours < 24) return `${diffHours} ${t.guestbook.hoursAgoSuffix}`;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (diffDays === 1) return t.guestbook.yesterday;
    if (diffDays < 7) return `${diffDays} ${t.guestbook.daysAgoSuffix}`;
    return date.toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US');
  };

  const getRelationshipLabel = (rel: GuestbookRelationship) =>
    t.guestbook.relationships[rel] ?? t.guestbook.relationships.friend;

  return (
    <section
      id="guestbook"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F4E7D7] border-t-[3px] border-[#3D2B24]"
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <PixelFlower size={18} petalColor="#F7B2C4" />
            <PixelHeart size={18} variant="pink" />
            <PixelFlower size={18} petalColor="#9DC09A" />
          </div>
          <p className="font-pixel text-[9px] sm:text-[10px] text-[#C94469] tracking-widest mb-2">
            {t.guestbook.eyebrow}
          </p>
          <h2 className="font-pixel text-sm sm:text-lg md:text-xl text-[#3D2B24] tracking-wide text-balance">
            {t.guestbook.title}
          </h2>
          <p className="mt-3 font-story text-base text-[#5C4338] leading-relaxed">
            {t.guestbook.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
          {/* Left Column: Wish Submission Form */}
          <div className="lg:col-span-5">
            <div className="pixel-box p-5 sm:p-7">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b-2 border-[#D7BFA6]">
                <MessageCircle className="w-5 h-5 text-[#C94469] shrink-0" />
                <h3 className="font-pixel text-[11px] sm:text-xs text-[#3D2B24]">
                  {t.guestbook.formTitle}
                </h3>
              </div>

              <form onSubmit={handleSendWish} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="guestbook-name"
                    className="block font-pixel text-[9px] sm:text-[10px] text-[#3D2B24] mb-1.5"
                  >
                    {t.guestbook.nameLabel} <span className="text-[#C94469]">*</span>
                  </label>
                  <input
                    id="guestbook-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.guestbook.namePlaceholder}
                    className="w-full px-3.5 py-3 min-h-[44px] bg-white border-2 border-[#3D2B24] font-story text-base text-[#3D2B24] placeholder:text-[#9A8478] focus:outline-none focus:ring-2 focus:ring-[#D96B8A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="guestbook-relationship"
                    className="block font-pixel text-[9px] sm:text-[10px] text-[#3D2B24] mb-1.5"
                  >
                    {t.guestbook.relationshipLabel}
                  </label>
                  <select
                    id="guestbook-relationship"
                    value={relationship}
                    onChange={(e) =>
                      setRelationship(e.target.value as GuestbookRelationship)
                    }
                    className="w-full px-3.5 py-3 min-h-[44px] bg-white border-2 border-[#3D2B24] font-story text-base text-[#3D2B24] focus:outline-none focus:ring-2 focus:ring-[#D96B8A]"
                  >
                    <option value="friend">{t.guestbook.relationships.friend}</option>
                    <option value="colleague">{t.guestbook.relationships.colleague}</option>
                    <option value="family">{t.guestbook.relationships.family}</option>
                    <option value="relative">{t.guestbook.relationships.relative}</option>
                    <option value="other">{t.guestbook.relationships.other}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="guestbook-message"
                    className="block font-pixel text-[9px] sm:text-[10px] text-[#3D2B24] mb-1.5"
                  >
                    {t.guestbook.messageLabel} <span className="text-[#C94469]">*</span>
                  </label>
                  <textarea
                    id="guestbook-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.guestbook.messagePlaceholder}
                    className="w-full px-3.5 py-3 bg-white border-2 border-[#3D2B24] font-story text-base text-[#3D2B24] placeholder:text-[#9A8478] focus:outline-none focus:ring-2 focus:ring-[#D96B8A]"
                  />
                </div>

                {validationError && (
                  <p className="text-sm text-[#B8324F] font-medium" role="alert">
                    {validationError}
                  </p>
                )}

                <PixelButton
                  type="submit"
                  variant="pink"
                  size="md"
                  disabled={submitting}
                  className="w-full"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>
                    {submitting
                      ? t.guestbook.submittingButton
                      : t.guestbook.submitButton}
                  </span>
                </PixelButton>
              </form>

              <div className="mt-5 pt-4 border-t-2 border-[#D7BFA6] flex items-center justify-between gap-2 text-xs text-[#5C4338]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#C94469]">
                  <PixelHeart size={13} variant="pink" />
                  <span>{t.guestbook.thankYouFooter}</span>
                </span>
                <span className="font-pixel text-[9px] text-[#3D2B24] tabular-nums">
                  {wishes.length} {t.guestbook.wishesCountSuffix}
                </span>
              </div>

              <p className="mt-3 text-xs text-[#6E5246] font-story leading-relaxed">
                {storageMode === 'supabase'
                  ? t.guestbook.supabaseModeNotice
                  : t.guestbook.localModeNotice}
              </p>
            </div>
          </div>

          {/* Right Column: Scrollable Wishes Board */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-3 px-1">
              <h3 className="font-pixel text-[11px] sm:text-xs text-[#3D2B24]">
                {t.guestbook.listTitle} ({wishes.length})
              </h3>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  loadWishes();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] bg-[#FFF8EE] hover:bg-[#F7B2C4] border-2 border-[#3D2B24] font-pixel text-[9px] text-[#3D2B24] cursor-pointer transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t.guestbook.refreshButton}</span>
              </button>
            </div>

            {loading ? (
              <div className="pixel-box p-10 text-center font-story text-sm text-[#6E5246]">
                {t.guestbook.loadingText}
              </div>
            ) : wishes.length === 0 ? (
              <div className="pixel-box p-10 text-center space-y-2">
                <p className="font-story text-base font-semibold text-[#3D2B24]">
                  {t.guestbook.emptyTitle}
                </p>
                <p className="font-story text-sm text-[#6E5246]">
                  {t.guestbook.emptySubtitle}
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1">
                {wishes.map((item) => (
                  <article key={item.id} className="pixel-box p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-10 h-10 shrink-0 border-2 border-[#3D2B24] flex items-center justify-center font-pixel text-xs text-[#3D2B24]"
                          style={{ backgroundColor: item.avatar_color || '#F7B2C4' }}
                          aria-hidden="true"
                        >
                          {item.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-story text-base font-bold text-[#3D2B24] truncate">
                            {item.name}
                          </h4>
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#6E5246]">
                            <span className="font-semibold text-[#C94469]">
                              {getRelationshipLabel(item.relationship)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" aria-hidden="true" />
                              {formatRelativeTime(item.created_at)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleLike(item.id)}
                        aria-label={t.guestbook.likeTooltip}
                        title={t.guestbook.likeTooltip}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] border-2 border-[#3D2B24] font-pixel text-[9px] tabular-nums cursor-pointer transition-colors shrink-0 ${
                          likedMap[item.id]
                            ? 'bg-[#F7B2C4] text-[#3D2B24]'
                            : 'bg-[#FFF8EE] hover:bg-[#FCE4EC] text-[#3D2B24]'
                        }`}
                      >
                        <PixelHeart
                          size={13}
                          variant={likedMap[item.id] ? 'red' : 'pink'}
                        />
                        <span>{item.likes_count || 0}</span>
                      </button>
                    </div>

                    <p className="mt-3 font-story text-sm sm:text-base text-[#4A352C] leading-relaxed whitespace-pre-line sm:pl-[52px]">
                      {item.message}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
