'use client';

import React from 'react';
import { ExternalLink, MapPin, Calendar, Clock } from 'lucide-react';
import { EventLocation, weddingConfig } from '../../config/weddingConfig';
import { useTranslation } from '../../i18n';
import {
  PixelCharacter,
  PixelCornerOrnament,
  PixelFlower,
  PixelHeart,
} from '../pixel/PixelSprites';
import { PixelButton } from '../pixel/PixelUI';

interface WeddingInvitationProps {
  onReplayStory: () => void;
}

const EventCard: React.FC<{ event: EventLocation; accent: 'pink' | 'sage' }> = ({
  event,
  accent,
}) => {
  const { t, l } = useTranslation();
  const headerBg = accent === 'pink' ? 'bg-[#F7B2C4]' : 'bg-[#9DC09A]';

  return (
    <article className="pixel-box relative flex flex-col justify-between p-5 sm:p-7 h-full">
      <div>
        <div
          className={`inline-flex items-center gap-2 px-3 py-1.5 border-2 border-[#3D2B24] ${headerBg}`}
        >
          <PixelFlower
            size={16}
            petalColor={accent === 'pink' ? '#FFF8EE' : '#F7B2C4'}
          />
          <h3 className="font-pixel text-[10px] sm:text-xs text-[#3D2B24] tracking-wide">
            {l(event.title)}
          </h3>
        </div>

        <h4 className="mt-4 font-story text-xl sm:text-2xl font-bold text-[#3D2B24]">
          {l(event.venue)}
        </h4>

        <dl className="mt-4 space-y-2.5 text-sm sm:text-base text-[#4A352C]">
          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 mt-1 shrink-0 text-[#C94469]" aria-hidden="true" />
            <div>
              <dt className="sr-only">{t.invitation.srDate}</dt>
              <dd className="font-medium">{l(event.date)}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 mt-1 shrink-0 text-[#C94469]" aria-hidden="true" />
            <div>
              <dt className="sr-only">{t.invitation.srTime}</dt>
              <dd className="tabular-nums">{l(event.time)}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#C94469]" aria-hidden="true" />
            <div>
              <dt className="sr-only">{t.invitation.srAddress}</dt>
              <dd>{event.address}</dd>
            </div>
          </div>
        </dl>

        {event.note && (
          <p className="mt-4 pt-3 border-t border-[#D7BFA6] font-story text-sm italic text-[#6E5246]">
            {l(event.note)}
          </p>
        )}
      </div>

      <div className="mt-6">
        <a
          href={event.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pixel-btn font-pixel inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-[10px] sm:text-[11px] bg-[#FFF8EE] hover:bg-[#F5E6D3] text-[#3D2B24] whitespace-nowrap w-full sm:w-auto"
        >
          <span>{t.invitation.viewMap}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

export const WeddingInvitation: React.FC<WeddingInvitationProps> = ({
  onReplayStory,
}) => {
  const { t, l } = useTranslation();

  return (
    <section
      id="invitation"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-6 bg-[#FFF8EE]"
    >
      <div className="max-w-[1040px] mx-auto">
        {/* Main Pixel-Framed Formal Invitation Card */}
        <div className="pixel-frame relative bg-[#FFF8EE] px-6 py-10 sm:px-12 sm:py-14 text-center">
          <PixelCornerOrnament position="tl" className="absolute top-3 left-3" />
          <PixelCornerOrnament position="tr" className="absolute top-3 right-3" />
          <PixelCornerOrnament position="bl" className="absolute bottom-3 left-3" />
          <PixelCornerOrnament position="br" className="absolute bottom-3 right-3" />

          {/* Mini Pixel Couple Crest */}
          <div className="flex items-end justify-center gap-2 sm:gap-3 mb-5">
            <PixelCharacter
              role="groom"
              outfit="wedding"
              pose="idle"
              facing="right"
              size={58}
            />
            <div className="self-center -mt-6">
              <PixelHeart size={22} variant="pink" />
            </div>
            <PixelCharacter
              role="bride"
              outfit="wedding"
              pose="idle"
              facing="left"
              holdingBouquet
              size={58}
            />
          </div>

          <p className="font-pixel text-[10px] sm:text-xs text-[#C94469] tracking-widest">
            {t.invitation.eyebrow}
          </p>

          <p className="mt-5 max-w-2xl mx-auto font-story text-base sm:text-lg leading-relaxed text-[#5C4338] italic">
            {t.invitation.proseLine1}
            <br />
            {t.invitation.proseLine2}
            <br />
            {t.invitation.proseLine3}
          </p>

          {/* Two Families Introduction: Nhà Trai & Nhà Gái */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto text-center">
            <div className="p-4 sm:p-5 bg-[#F4E7D7]/60 border-2 border-[#3D2B24]">
              <p className="font-pixel text-[9px] sm:text-[10px] text-[#C94469] tracking-widest">
                {t.invitation.groomFamily}
              </p>
              <p className="mt-2 font-story text-sm sm:text-base text-[#3D2B24]">
                {t.invitation.fatherLabel} <strong>{weddingConfig.couple.groomFather}</strong>
              </p>
              <p className="font-story text-sm sm:text-base text-[#3D2B24]">
                {t.invitation.motherLabel} <strong>{weddingConfig.couple.groomMother}</strong>
              </p>
              <p className="mt-1.5 font-story text-xs text-[#6E5246]">
                {weddingConfig.couple.groomAddress}
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-[#F4E7D7]/60 border-2 border-[#3D2B24]">
              <p className="font-pixel text-[9px] sm:text-[10px] text-[#C94469] tracking-widest">
                {t.invitation.brideFamily}
              </p>
              <p className="mt-2 font-story text-sm sm:text-base text-[#3D2B24]">
                {t.invitation.fatherLabel} <strong>{weddingConfig.couple.brideFather}</strong>
              </p>
              <p className="font-story text-sm sm:text-base text-[#3D2B24]">
                {t.invitation.motherLabel} <strong>{weddingConfig.couple.brideMother}</strong>
              </p>
              <p className="mt-1.5 font-story text-xs text-[#6E5246]">
                {weddingConfig.couple.brideAddress}
              </p>
            </div>
          </div>

          {/* Groom & Bride Names */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
            <div className="text-center">
              <span className="font-pixel text-[8px] text-[#6E5246] block mb-1">
                {t.invitation.groomRole.toUpperCase()}
              </span>
              <h1 className="font-pixel text-base sm:text-xl md:text-2xl text-[#3D2B24] tracking-wide text-balance">
                {weddingConfig.couple.groomName}
              </h1>
            </div>

            <span className="inline-flex items-center justify-center pt-2" aria-hidden="true">
              <PixelHeart size={20} variant="pink" />
            </span>

            <div className="text-center">
              <span className="font-pixel text-[8px] text-[#6E5246] block mb-1">
                {t.invitation.brideRole.toUpperCase()}
              </span>
              <span className="font-pixel text-base sm:text-xl md:text-2xl text-[#3D2B24] tracking-wide text-balance block">
                {weddingConfig.couple.brideName}
              </span>
            </div>
          </div>

          {/* Primary Wedding Date & Venue Strip */}
          <div className="mt-8 pt-6 border-t-2 border-b-2 border-[#E2CDB5] py-5 max-w-2xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-story text-base sm:text-lg font-semibold text-[#3D2B24]">
              <span>{l(weddingConfig.dates.weddingDateDisplay)}</span>
              <span className="text-[#D96B8A]" aria-hidden="true">
                ·
              </span>
              <span className="text-sm sm:text-base font-normal text-[#5C4338]">
                {l(weddingConfig.dates.lunarDateDisplay)}
              </span>
            </div>
            <p className="mt-2 font-story text-sm sm:text-base text-[#5C4338]">
              {l(weddingConfig.dates.weddingTimeDisplay)}
            </p>
            <p className="mt-1.5 font-story text-base font-medium text-[#3D2B24]">
              {l(weddingConfig.venueSummary.venue)}
            </p>
          </div>

          {/* Quick Jump Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#rsvp"
              className="pixel-btn font-pixel inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] text-[10px] sm:text-xs bg-[#F7B2C4] hover:bg-[#F49BB3] text-[#3D2B24] whitespace-nowrap"
            >
              <span>{t.invitation.rsvpNow}</span>
              <PixelHeart size={14} variant="red" />
            </a>

            <PixelButton variant="cream" size="sm" onClick={onReplayStory}>
              {t.invitation.replayStory}
            </PixelButton>
          </div>
        </div>

        {/* Two Event Cards: Tiệc Nhà Trai & Tiệc Nhà Gái */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <EventCard event={weddingConfig.ceremony} accent="pink" />
          <EventCard event={weddingConfig.reception} accent="sage" />
        </div>
      </div>
    </section>
  );
};
