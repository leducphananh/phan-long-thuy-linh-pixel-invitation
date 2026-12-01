'use client';

import React from 'react';
import { useTranslation } from '../../i18n';
import { PixelHeart, PixelStar } from '../pixel/PixelSprites';
import { PixelButton } from '../pixel/PixelUI';

interface LevelCompleteProps {
  visible: boolean;
  levelTitle: string;
  subtitle?: string;
  heartCollected: boolean;
  bonusBadge?: string;
  buttonLabel: string;
  onNext: () => void;
  onReplayLevel?: () => void;
}

const CONFETTI_BITS = [
  { left: '12%', delay: '0s', color: '#F7B2C4' },
  { left: '26%', delay: '0.6s', color: '#FFE885' },
  { left: '44%', delay: '0.2s', color: '#9DC09A' },
  { left: '63%', delay: '0.9s', color: '#C8B6E2' },
  { left: '79%', delay: '0.4s', color: '#F6A97A' },
  { left: '90%', delay: '1.1s', color: '#F7B2C4' },
];

export const LevelComplete: React.FC<LevelCompleteProps> = ({
  visible,
  levelTitle,
  subtitle,
  heartCollected,
  bonusBadge,
  buttonLabel,
  onNext,
  onReplayLevel,
}) => {
  const { t } = useTranslation();

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#231917]/78 px-4 py-6">
      <div className="pixel-box relative overflow-hidden w-full max-w-md p-6 sm:p-8 text-center flex flex-col items-center gap-4 animate-invitation-unfurl">
        {/* Subtle Pixel Confetti Celebration */}
        <div className="absolute inset-x-0 top-0 h-32 pointer-events-none overflow-hidden" aria-hidden="true">
          {CONFETTI_BITS.map((bit, idx) => (
            <span
              key={idx}
              className="absolute top-0 w-2 h-2 animate-pixel-confetti"
              style={{
                left: bit.left,
                backgroundColor: bit.color,
                animationDelay: bit.delay,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-center gap-3">
          <PixelStar size={18} color="#F5B841" className="animate-sparkle" />
          <PixelHeart size={40} variant="pink" className="animate-pixel-float" />
          <PixelStar size={18} color="#F5B841" className="animate-sparkle" />
        </div>

        <h3 className="relative z-10 font-pixel text-sm sm:text-base text-[#3D2B24] tracking-wide">
          {t.levelComplete.title}
        </h3>

        <p className="relative z-10 font-pixel text-[10px] sm:text-xs text-[#C94469]">
          {levelTitle}
        </p>

        {subtitle && (
          <p className="relative z-10 font-story text-sm sm:text-base text-[#5C4338] leading-relaxed">
            {subtitle}
          </p>
        )}

        <div className="relative z-10 w-full py-3 px-4 bg-[#F2E4D0] border-2 border-[#3D2B24] flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#3D2B24] font-medium">
            <PixelHeart size={16} variant={heartCollected ? 'pink' : 'empty'} className="shrink-0" />
            <span>
              {heartCollected
                ? t.levelComplete.heartCollected
                : t.levelComplete.heartWaiting}
            </span>
          </div>
          {bonusBadge && (
            <span className="font-pixel text-[10px] text-[#C94469] mt-1">
              {bonusBadge}
            </span>
          )}
        </div>

        <div className="relative z-10 mt-2 flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
          <PixelButton
            variant="pink"
            size="md"
            onClick={onNext}
            className="w-full sm:w-auto"
          >
            {buttonLabel}
          </PixelButton>
          {onReplayLevel && (
            <PixelButton
              variant="cream"
              size="sm"
              onClick={onReplayLevel}
              className="w-full sm:w-auto"
            >
              {t.levelComplete.stayHere}
            </PixelButton>
          )}
        </div>
      </div>
    </div>
  );
};
