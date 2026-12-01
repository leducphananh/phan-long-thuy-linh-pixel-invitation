'use client';

import React, { useState } from 'react';
import { useTranslation } from '../../i18n';
import { PixelHeart, PixelStar } from '../pixel/PixelSprites';
import { FloatingLovePopup } from '../pixel/PixelUI';

interface CollectibleHeartProps {
  heartId: string;
  collected: boolean;
  onCollect: (heartId: string) => void;
  variant?: 'pink' | 'gold';
  bonusText?: string;
  label?: string;
  className?: string;
}

export const CollectibleHeart: React.FC<CollectibleHeartProps> = ({
  heartId,
  collected,
  onCollect,
  variant = 'pink',
  bonusText,
  label,
  className = '',
}) => {
  const { t } = useTranslation();
  const [justCollected, setJustCollected] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (collected) return;
    setJustCollected(true);
    onCollect(heartId);
    window.setTimeout(() => setJustCollected(false), 1500);
  };

  if (collected && !justCollected) {
    return null;
  }

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {justCollected && (
        <FloatingLovePopup
          text={bonusText ?? t.collectible.lovePlus10}
          className="absolute -top-10 left-1/2 -translate-x-1/2"
        />
      )}

      {!collected && (
        <button
          type="button"
          onClick={handleClick}
          aria-label={label ?? t.collectible.defaultAria}
          title={t.collectible.titleTooltip}
          className="group relative flex flex-col items-center justify-center min-w-[48px] min-h-[48px] p-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFF8EE]"
        >
          <span className="absolute -top-1 -right-1 animate-sparkle pointer-events-none">
            <PixelStar size={12} color="#FFF4B8" />
          </span>
          <span className="animate-pixel-float transition-transform duration-150 group-hover:scale-125 drop-shadow-[0_4px_0_rgba(35,25,23,0.45)]">
            <PixelHeart size={32} variant={variant} />
          </span>
          <span className="mt-1 px-2 py-0.5 bg-[#2B1E1B]/85 border border-[#FFF8EE]/70 font-pixel text-[7px] sm:text-[8px] text-[#FFF8EE] whitespace-nowrap">
            {t.collectible.tapLabel}
          </span>
        </button>
      )}
    </div>
  );
};
