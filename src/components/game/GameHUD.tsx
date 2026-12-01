'use client';

import React from 'react';
import { Menu, Music, Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { LevelId, TOTAL_COLLECTIBLE_HEARTS, ViewMode } from '../../game/useGameState';
import { formatTemplate, useTranslation } from '../../i18n';
import { PixelHeart } from '../pixel/PixelSprites';
import { LanguageSwitcher } from './LanguageSwitcher';

interface GameHUDProps {
  currentLevel: LevelId;
  viewMode: ViewMode;
  collectedHeartsCount: number;
  lovePoints: number;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onOpenMenu: () => void;
  onOpenInvitation?: () => void;
  canJumpToInvitation?: boolean;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  currentLevel,
  viewMode,
  collectedHeartsCount,
  lovePoints,
  musicEnabled,
  sfxEnabled,
  onToggleMusic,
  onToggleSfx,
  onOpenMenu,
  onOpenInvitation,
  canJumpToInvitation = false,
}) => {
  const { t, language } = useTranslation();

  const levelCode =
    language === 'vi'
      ? `${t.hud.levelCodePrefix} ${currentLevel}`
      : `${t.hud.levelCodePrefix}${currentLevel}`;

  const heartsTooltip = formatTemplate(t.hud.heartsTooltip, {
    collected: collectedHeartsCount,
    total: TOTAL_COLLECTIBLE_HEARTS,
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-30 px-2.5 sm:px-5 py-2.5 bg-[#231917]/90 backdrop-blur-xs border-b-2 border-[#FFF8EE]/20">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
        {/* Left: Current Chapter / Brand */}
        <button
          type="button"
          onClick={onOpenMenu}
          className="flex items-center gap-2 text-left min-w-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#F7B2C4]"
          aria-label={t.hud.chapterMenuAria}
        >
          <PixelHeart size={18} variant="pink" className="shrink-0" />
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-pixel text-[9px] sm:text-[10px] text-[#F7B2C4] whitespace-nowrap shrink-0">
              {viewMode === 'INVITATION' ? t.hud.invitationLabel : levelCode}
            </span>
            <span className="hidden sm:inline text-[#FFF8EE]/40" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline font-story text-sm text-[#FFF8EE] truncate group-hover:text-[#F7B2C4] transition-colors">
              {viewMode === 'INVITATION'
                ? weddingConfig.couple.displayNames
                : t.hud.levelShort[currentLevel]}
            </span>
          </div>
        </button>

        {/* Right: Love Meter, Audio Controls, Menu, and Language Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Love Progress */}
          <div
            className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 bg-[#3D2B24] border-2 border-[#FFF8EE]/35"
            title={heartsTooltip}
          >
            <PixelHeart size={13} variant="pink" />
            <span className="font-pixel text-[8px] sm:text-[9px] text-[#FFF8EE] tabular-nums whitespace-nowrap">
              {collectedHeartsCount}/{TOTAL_COLLECTIBLE_HEARTS}
            </span>
            <span className="hidden md:inline text-[#FFF8EE]/40" aria-hidden="true">
              ·
            </span>
            <span className="hidden md:inline font-pixel text-[9px] text-[#F7B2C4] tabular-nums whitespace-nowrap">
              {lovePoints} {t.hud.loveUnit}
            </span>
          </div>

          {/* Quick Jump to Invitation when unlocked */}
          {canJumpToInvitation && viewMode === 'GAME' && onOpenInvitation && (
            <button
              type="button"
              onClick={onOpenInvitation}
              className="hidden md:inline-flex items-center px-3 min-h-[38px] bg-[#F7B2C4] hover:bg-[#F49BB3] text-[#3D2B24] border-2 border-[#3D2B24] font-pixel text-[8px] sm:text-[9px] whitespace-nowrap cursor-pointer"
            >
              {t.hud.invitationLabel}
            </button>
          )}

          {/* Music Toggle */}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicEnabled ? t.hud.musicOn : t.hud.musicOff}
            title={musicEnabled ? t.hud.musicOn : t.hud.musicOff}
            className={`min-w-[36px] sm:min-w-[38px] min-h-[38px] px-2 flex items-center justify-center border-2 cursor-pointer transition-colors ${
              musicEnabled
                ? 'bg-[#9DC09A] border-[#3D2B24] text-[#3D2B24]'
                : 'bg-[#2B1E1B] border-[#FFF8EE]/35 text-[#FFF8EE]/70 hover:text-[#FFF8EE]'
            }`}
          >
            <Music className="w-4 h-4" />
          </button>

          {/* SFX Toggle */}
          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={sfxEnabled ? t.hud.sfxOn : t.hud.sfxOff}
            title={sfxEnabled ? t.hud.sfxOn : t.hud.sfxOff}
            className={`min-w-[36px] sm:min-w-[38px] min-h-[38px] px-2 flex items-center justify-center border-2 cursor-pointer transition-colors ${
              sfxEnabled
                ? 'bg-[#F6A97A] border-[#3D2B24] text-[#3D2B24]'
                : 'bg-[#2B1E1B] border-[#FFF8EE]/35 text-[#FFF8EE]/70 hover:text-[#FFF8EE]'
            }`}
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Menu Button */}
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label={t.hud.menuAria}
            className="min-w-[38px] min-h-[38px] px-2 sm:px-2.5 flex items-center justify-center gap-1.5 bg-[#FFF8EE] hover:bg-[#F2E4D0] border-2 border-[#3D2B24] text-[#3D2B24] cursor-pointer"
          >
            <Menu className="w-4 h-4" />
            <span className="hidden lg:inline font-pixel text-[8px]">{t.hud.menu}</span>
          </button>

          {/* Top-Right Pixel Language Switcher (VI / EN) */}
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
};
