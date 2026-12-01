'use client';

import React from 'react';
import { LevelId } from '../../game/useGameState';
import { useTranslation } from '../../i18n';
import { PixelHeart, PixelStar } from '../pixel/PixelSprites';

interface LevelTransitionProps {
  visible: boolean;
  levelNumber: LevelId;
  dateLabel: string;
}

export const LevelTransition: React.FC<LevelTransitionProps> = ({
  visible,
  levelNumber,
  dateLabel,
}) => {
  const { t } = useTranslation();

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1412] px-6 animate-curtain-enter"
      role="status"
      aria-live="assertive"
    >
      {/* Subtle Retro Scanline / Pixel Frame Accent */}
      <div className="absolute inset-4 sm:inset-8 border-2 border-[#FFF8EE]/20 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-md w-full text-center flex flex-col items-center gap-4 animate-title-slide-up">
        <div className="flex items-center gap-3">
          <PixelStar size={14} color="#F7B2C4" className="animate-sparkle" />
          <PixelHeart size={30} variant="pink" className="animate-pixel-float" />
          <PixelStar size={14} color="#F6A97A" className="animate-sparkle" />
        </div>

        <p className="font-pixel text-[10px] sm:text-xs text-[#F7B2C4] tracking-widest">
          {t.levels.levelPrefix} {levelNumber}
        </p>

        {/* Pixel Ornamental Divider */}
        <div className="flex items-center gap-2 w-40 justify-center" aria-hidden="true">
          <span className="h-[2px] flex-1 bg-[#FFF8EE]/40" />
          <span className="w-2 h-2 bg-[#FFE885]" />
          <span className="h-[2px] flex-1 bg-[#FFF8EE]/40" />
        </div>

        <h2 className="font-pixel text-base sm:text-xl text-[#FFF8EE] leading-relaxed text-balance drop-shadow-[0_3px_0_#3D2B24]">
          {t.levels.titles[levelNumber]}
        </h2>

        <p className="font-story text-sm sm:text-base text-[#E6D5C3] italic">
          {dateLabel}
        </p>
      </div>
    </div>
  );
};
