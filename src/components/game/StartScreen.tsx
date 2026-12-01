'use client';

import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { useTranslation } from '../../i18n';
import { PixelCharacter, PixelHeart } from '../pixel/PixelSprites';
import { PixelBackdrop, PixelButton } from '../pixel/PixelUI';
import { SceneAtmosphere } from '../pixel/SceneAtmosphere';

interface StartScreenProps {
  onStartGame: () => void;
  onSkipStory: () => void;
  hasProgress: boolean;
  onContinue?: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  onStartGame,
  onSkipStory,
  hasProgress,
  onContinue,
}) => {
  const { t, l } = useTranslation();

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-16 pb-[max(1.5rem,env(safe-area-inset-bottom))] px-4">
      {/* Full-Screen Pixel-Art Sunset Lake Backdrop */}
      <PixelBackdrop
        src={weddingConfig.backgrounds.level0}
        alt={t.startScreen.backdropAlt}
        fallbackGradient="linear-gradient(180deg, #C8B6E2 0%, #F7B2C4 35%, #F6A97A 62%, #9DC09A 100%)"
      />

      {/* Soft cinematic scrim for WCAG AA text readability */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#231917]/55 via-[#231917]/15 to-[#231917]/65 pointer-events-none"
        aria-hidden="true"
      />

      {/* Multi-Layer Sunset Depth: Golden Halo, Moving Clouds, Stars, Fireflies & Swaying Wildflowers */}
      <SceneAtmosphere scene="level0" />

      {/* Center Content Container */}
      <div className="relative z-10 max-w-[960px] w-full mx-auto flex-1 flex flex-col items-center justify-between gap-5 sm:gap-6 py-3 sm:py-6">
        {/* Title Emblem */}
        <div className="text-center flex flex-col items-center gap-3 sm:gap-4 mt-1 sm:mt-4">
          <p className="font-story text-sm sm:text-base text-[#FFF8EE] italic drop-shadow-[0_2px_0_#231917]">
            {t.startScreen.subtitle}
          </p>

          <div className="relative px-5 py-4 sm:px-8 sm:py-5 bg-[#231917]/80 border-[3px] border-[#FFF8EE] shadow-[0_6px_0_0_rgba(35,25,23,0.85)]">
            <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 bg-[#F7B2C4]" aria-hidden="true" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#F7B2C4]" aria-hidden="true" />
            <span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 bg-[#F7B2C4]" aria-hidden="true" />
            <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 bg-[#F7B2C4]" aria-hidden="true" />

            <h1 className="font-pixel text-base sm:text-2xl md:text-3xl text-[#FFF8EE] tracking-wide leading-relaxed text-balance drop-shadow-[0_3px_0_#3D2B24]">
              {t.startScreen.title}
            </h1>
            <p className="mt-2.5 font-story text-sm sm:text-base text-[#F7B2C4]">
              {t.startScreen.startSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[#FFF8EE] drop-shadow-[0_2px_0_#231917]">
            <span className="font-pixel text-[10px] sm:text-xs tracking-wider">
              {weddingConfig.couple.displayNames.toUpperCase()}
            </span>
            <span aria-hidden="true" className="text-[#F7B2C4]">
              ·
            </span>
            <span className="font-story text-sm sm:text-base font-medium">
              {l(weddingConfig.dates.weddingDateDisplay)}
            </span>
          </div>
        </div>

        {/* Bride & Groom Standing Together in the Lakeside Foreground */}
        <div className="relative flex items-end justify-center gap-3 sm:gap-6 my-auto pt-6">
          <PixelCharacter
            role="bride"
            outfit="casual"
            pose="wave"
            facing="right"
            blushing
            emote="heart"
            size={84}
            className="sm:scale-115"
          />

          {/* Floating Heart Between Them */}
          <div className="self-center -mt-10 animate-pixel-float">
            <PixelHeart size={26} variant="pink" />
          </div>

          <PixelCharacter
            role="groom"
            outfit="casual"
            pose="idle"
            facing="left"
            blushing
            size={84}
            className="sm:scale-115"
          />
        </div>

        {/* Start Action Zone */}
        <div className="flex flex-col items-center gap-3 w-full max-w-lg">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
            <PixelButton
              variant="pink"
              size="lg"
              onClick={onStartGame}
              className="w-full sm:w-auto"
            >
              <span>{t.startScreen.startGame}</span>
              <PixelHeart size={16} variant="red" />
            </PixelButton>

            {hasProgress && onContinue && (
              <PixelButton
                variant="cream"
                size="md"
                onClick={onContinue}
                className="w-full sm:w-auto"
              >
                {t.startScreen.continueStory}
              </PixelButton>
            )}
          </div>

          <p className="font-pixel text-[9px] sm:text-[10px] text-[#FFF8EE] drop-shadow-[0_2px_0_#231917] animate-pixel-bob text-center">
            {t.startScreen.pressStart}
          </p>

          <button
            type="button"
            onClick={onSkipStory}
            className="mt-1 px-3 py-1.5 min-h-[40px] text-xs sm:text-sm font-story text-[#FFF8EE]/90 hover:text-[#F7B2C4] underline underline-offset-4 cursor-pointer drop-shadow-[0_2px_0_#231917] transition-colors"
          >
            {t.startScreen.skipToInvitation}
          </button>
        </div>
      </div>
    </section>
  );
};
