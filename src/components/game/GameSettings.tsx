'use client';

import React from 'react';
import { Lock, Music, RotateCcw, SkipForward, Volume2, VolumeX, X, Check } from 'lucide-react';
import { GAME_LEVELS, LevelId, TOTAL_COLLECTIBLE_HEARTS, ViewMode } from '../../game/useGameState';
import { useTranslation } from '../../i18n';
import { PixelHeart } from '../pixel/PixelSprites';
import { PixelButton } from '../pixel/PixelUI';

interface GameSettingsProps {
  open: boolean;
  onClose: () => void;
  currentLevel: LevelId;
  viewMode: ViewMode;
  unlockedLevel: LevelId;
  completedLevels: LevelId[];
  collectedHearts: string[];
  lovePoints: number;
  storySkipped: boolean;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onSelectLevel: (level: LevelId) => void;
  onSkipStory: () => void;
  onRestartStory: () => void;
}

export const GameSettings: React.FC<GameSettingsProps> = ({
  open,
  onClose,
  currentLevel,
  viewMode,
  unlockedLevel,
  completedLevels,
  collectedHearts,
  lovePoints,
  storySkipped,
  musicEnabled,
  sfxEnabled,
  onToggleMusic,
  onToggleSfx,
  onSelectLevel,
  onSkipStory,
  onRestartStory,
}) => {
  const { t, language } = useTranslation();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231917]/80 px-4 py-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t.menu.title}
      onClick={onClose}
    >
      <div
        className="pixel-box w-full max-w-lg p-5 sm:p-7 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b-2 border-[#D7BFA6]">
          <div className="flex items-center gap-2.5">
            <PixelHeart size={20} variant="pink" />
            <h2 className="font-pixel text-xs sm:text-sm text-[#3D2B24]">
              {t.menu.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.menu.closeAria}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center bg-[#F2E4D0] hover:bg-[#E7D3BA] border-2 border-[#3D2B24] text-[#3D2B24] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Love Progress Summary */}
        <div className="mt-4 p-3.5 bg-[#F2E4D0] border-2 border-[#3D2B24] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {Array.from({ length: TOTAL_COLLECTIBLE_HEARTS }).map((_, idx) => (
              <PixelHeart
                key={idx}
                size={18}
                variant={idx < collectedHearts.length ? 'pink' : 'empty'}
              />
            ))}
          </div>
          <div className="font-pixel text-[10px] text-[#3D2B24] tabular-nums">
            {collectedHearts.length}/{TOTAL_COLLECTIBLE_HEARTS} {t.menu.heartsSummary} ·{' '}
            {lovePoints} {t.menu.loveSummary}
          </div>
        </div>

        {/* Chapter / Level Map */}
        <div className="mt-5">
          <p className="font-pixel text-[9px] sm:text-[10px] text-[#6E5246] mb-2.5">
            {t.menu.chapterSelect}
          </p>
          <div className="flex flex-col gap-2">
            {GAME_LEVELS.map((lvl) => {
              const isUnlocked =
                lvl.id === 0 ||
                lvl.id <= unlockedLevel ||
                completedLevels.includes(lvl.id) ||
                storySkipped;
              const isCompleted = completedLevels.includes(lvl.id);
              const isCurrent = viewMode === 'GAME' && currentLevel === lvl.id;
              const code =
                language === 'vi'
                  ? `${t.hud.levelCodePrefix} ${lvl.id}`
                  : `${t.hud.levelCodePrefix}${lvl.id}`;

              return (
                <button
                  key={lvl.id}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => {
                    onSelectLevel(lvl.id);
                    onClose();
                  }}
                  className={`w-full px-3.5 py-2.5 min-h-[44px] border-2 border-[#3D2B24] flex items-center justify-between gap-3 text-left transition-colors ${
                    isCurrent
                      ? 'bg-[#F7B2C4] text-[#3D2B24]'
                      : isUnlocked
                        ? 'bg-[#FFF8EE] hover:bg-[#F5E6D3] text-[#3D2B24] cursor-pointer'
                        : 'bg-[#E6DCD1] text-[#8B776D] cursor-not-allowed opacity-75'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-pixel text-[9px] shrink-0">{code}</span>
                    <span className="font-story text-sm font-semibold truncate">
                      {t.levels.titles[lvl.id]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 text-xs">
                    {!isUnlocked ? (
                      <Lock className="w-3.5 h-3.5" />
                    ) : isCompleted ? (
                      <Check className="w-4 h-4 text-[#4C7A49]" />
                    ) : (
                      <span className="font-pixel text-[8px]">{t.menu.play}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Audio Controls */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onToggleMusic}
            className={`px-3 py-2.5 min-h-[44px] border-2 border-[#3D2B24] flex items-center justify-center gap-2 font-pixel text-[9px] sm:text-[10px] cursor-pointer ${
              musicEnabled ? 'bg-[#9DC09A] text-[#3D2B24]' : 'bg-[#F2E4D0] text-[#6E5246]'
            }`}
          >
            <Music className="w-4 h-4 shrink-0" />
            <span>
              {t.menu.musicLabel}: {musicEnabled ? t.menu.on : t.menu.off}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            className={`px-3 py-2.5 min-h-[44px] border-2 border-[#3D2B24] flex items-center justify-center gap-2 font-pixel text-[9px] sm:text-[10px] cursor-pointer ${
              sfxEnabled ? 'bg-[#9DC09A] text-[#3D2B24]' : 'bg-[#F2E4D0] text-[#6E5246]'
            }`}
          >
            {sfxEnabled ? (
              <Volume2 className="w-4 h-4 shrink-0" />
            ) : (
              <VolumeX className="w-4 h-4 shrink-0" />
            )}
            <span>
              {t.menu.sfxLabel}: {sfxEnabled ? t.menu.on : t.menu.off}
            </span>
          </button>
        </div>

        {/* Skip & Restart Actions */}
        <div className="mt-5 pt-4 border-t-2 border-[#D7BFA6] flex flex-col sm:flex-row items-center gap-3">
          <PixelButton
            variant="peach"
            size="sm"
            onClick={() => {
              onSkipStory();
              onClose();
            }}
            className="w-full sm:flex-1"
          >
            <SkipForward className="w-3.5 h-3.5 shrink-0" />
            <span>{t.menu.skipToInvitation}</span>
          </PixelButton>

          <PixelButton
            variant="cream"
            size="sm"
            onClick={() => {
              onRestartStory();
              onClose();
            }}
            className="w-full sm:w-auto"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>{t.menu.restartStory}</span>
          </PixelButton>
        </div>
      </div>
    </div>
  );
};
