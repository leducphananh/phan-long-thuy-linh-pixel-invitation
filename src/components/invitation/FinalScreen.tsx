'use client';

import React from 'react';
import { RotateCcw } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { useTranslation } from '../../i18n';
import { PixelCharacter, PixelHeart, PixelStar } from '../pixel/PixelSprites';
import { PixelBackdrop, PixelButton } from '../pixel/PixelUI';
import { SceneAtmosphere } from '../pixel/SceneAtmosphere';

interface FinalScreenProps {
  onReplayAdventure: () => void;
}

export const FinalScreen: React.FC<FinalScreenProps> = ({ onReplayAdventure }) => {
  const { t, l } = useTranslation();

  return (
    <footer className="relative min-h-[540px] sm:min-h-[620px] w-full overflow-hidden border-t-[4px] border-[#3D2B24] flex flex-col justify-between py-14 sm:py-20 px-4">
      <PixelBackdrop
        src={weddingConfig.backgrounds.finalScene}
        alt={t.finalScreen.bgAlt}
        fallbackGradient="linear-gradient(180deg, #C8B6E2 0%, #F7B2C4 38%, #F6A97A 68%, #6E5246 100%)"
      />

      <div
        className="absolute inset-0 bg-gradient-to-b from-[#231917]/65 via-[#231917]/25 to-[#231917]/78 pointer-events-none"
        aria-hidden="true"
      />

      <SceneAtmosphere scene="final" />

      <div className="relative z-10 max-w-2xl mx-auto text-center px-2">
        <div className="flex items-center justify-center gap-3 mb-4">
          <PixelStar size={14} color="#FFF4B8" className="animate-sparkle" />
          <PixelHeart size={24} variant="pink" className="animate-pixel-float" />
          <PixelStar size={14} color="#FFF4B8" className="animate-sparkle" />
        </div>

        <h2 className="font-pixel text-sm sm:text-xl md:text-2xl text-[#FFF8EE] leading-relaxed tracking-wide drop-shadow-[0_3px_0_#231917] text-balance">
          {t.finalScreen.headline}
        </h2>

        <p className="mt-4 font-story text-base sm:text-lg text-[#FFF8EE] italic drop-shadow-[0_2px_0_#231917]">
          {t.finalScreen.thankYou}
        </p>
      </div>

      <div className="relative z-10 my-8 flex items-end justify-center">
        <div className="animate-horizon-walk flex items-end justify-center gap-0.5">
          <PixelCharacter
            role="bride"
            outfit="wedding"
            pose="back"
            size={76}
          />
          <div className="self-center -mt-8 -mx-1">
            <PixelHeart size={18} variant="pink" />
          </div>
          <PixelCharacter
            role="groom"
            outfit="wedding"
            pose="back"
            size={76}
          />
        </div>
      </div>

      <div className="relative z-10 max-w-lg mx-auto text-center flex flex-col items-center gap-4">
        <div className="px-6 py-3 bg-[#231917]/80 border-2 border-[#FFF8EE]/80">
          <p className="font-pixel text-xs sm:text-sm text-[#F7B2C4] tracking-wider">
            {weddingConfig.couple.displayNames.toUpperCase()}
          </p>
          <p className="mt-1.5 font-story text-sm text-[#FFF8EE]">
            {l(weddingConfig.dates.weddingDateDisplay)}
          </p>
        </div>

        <PixelButton variant="cream" size="sm" onClick={onReplayAdventure}>
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          <span>{t.finalScreen.replayAdventure}</span>
        </PixelButton>
      </div>
    </footer>
  );
};
