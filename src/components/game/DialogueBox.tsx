'use client';

import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { useTranslation } from '../../i18n';
import { PixelCharacter, PixelHeart } from '../pixel/PixelSprites';

export interface DialogueLine {
  speaker: string;
  speakerRole?: 'bride' | 'groom' | 'narrator' | 'memory';
  text: string;
}

interface DialogueBoxProps {
  lines: DialogueLine[];
  currentIndex: number;
  onAdvance: () => void;
  onSkip?: () => void;
  skipLabel?: string;
  outfit?: 'casual' | 'wedding';
  promptText?: string;
}

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  lines,
  currentIndex,
  onAdvance,
  onSkip,
  skipLabel,
  outfit = 'casual',
  promptText,
}) => {
  const { t } = useTranslation();
  const line = lines[currentIndex];
  const [displayedChars, setDisplayedChars] = useState(0);
  const prevIndexRef = useRef<number>(currentIndex);
  const prevSpeakerRoleRef = useRef<string | undefined>(line?.speakerRole);

  // Reset typewriter when advancing to a new line; if only language changed on the same line, show updated text immediately
  useEffect(() => {
    if (!line) return;
    const isNewStep =
      prevIndexRef.current !== currentIndex ||
      prevSpeakerRoleRef.current !== line.speakerRole;

    if (isNewStep) {
      prevIndexRef.current = currentIndex;
      prevSpeakerRoleRef.current = line.speakerRole;
      setDisplayedChars(0);
    } else {
      setDisplayedChars((prev) => (prev > 0 ? line.text.length : 0));
    }
  }, [currentIndex, line?.speakerRole, line?.text]);

  useEffect(() => {
    if (!line) return;
    if (displayedChars >= line.text.length) return;

    const timer = window.setTimeout(() => {
      setDisplayedChars((prev) => {
        const next = prev + 1;
        if (next % 4 === 0 && line.text[next - 1] !== ' ') {
          soundEngine.playBlip();
        }
        return next;
      });
    }, 24);

    return () => window.clearTimeout(timer);
  }, [displayedChars, line]);

  const isTypingDone = line ? displayedChars >= line.text.length : true;

  const handleBoxClick = () => {
    if (!line) return;
    if (!isTypingDone) {
      setDisplayedChars(line.text.length);
      return;
    }
    soundEngine.playClick();
    onAdvance();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
        e.preventDefault();
        if (!line) return;
        if (!isTypingDone) {
          setDisplayedChars(line.text.length);
        } else {
          soundEngine.playClick();
          onAdvance();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isTypingDone, line, onAdvance]);

  if (!line) return null;

  const resolvedSkipLabel = skipLabel ?? t.dialogue.skip;
  const resolvedPromptText = promptText ?? t.dialogue.tapToContinue;

  const speakerAccent =
    line.speakerRole === 'bride'
      ? 'bg-[#C94469] text-[#FFF8EE] border-[#3D2B24]'
      : line.speakerRole === 'groom'
        ? 'bg-[#3C6487] text-[#FFF8EE] border-[#3D2B24]'
        : line.speakerRole === 'memory'
          ? 'bg-[#B3663B] text-[#FFF8EE] border-[#3D2B24]'
          : 'bg-[#3D2B24] text-[#FFF8EE] border-[#3D2B24]';

  const portraitTint =
    line.speakerRole === 'bride' ? 'bg-[#FCE4EC]' : 'bg-[#E6F1FA]';

  return (
    <div className="w-full max-w-[840px] mx-auto px-3 sm:px-6 pb-[max(1rem,env(safe-area-inset-bottom))] select-none">
      {/* Top Speaker Plate + Pixel Progression Dots + Skip */}
      <div className="flex items-end justify-between gap-2 sm:gap-3 mb-[-3px] px-1.5 sm:px-2">
        <div
          className={`inline-flex items-center gap-2 px-3 py-1.5 border-2 shadow-[0_-2px_0_0_rgba(35,25,23,0.45)] max-w-[62%] ${speakerAccent}`}
        >
          <PixelHeart size={12} variant="pink" className="shrink-0" />
          <span className="font-pixel text-[9px] sm:text-[10px] tracking-wide truncate">
            {line.speaker}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 pb-1.5 shrink-0">
          {/* Crisp Pixel Progression Indicator */}
          {lines.length > 1 && (
            <div
              className="hidden xs:flex sm:flex items-center gap-1.5 px-2 py-1 bg-[#231917]/75 border border-[#FFF8EE]/35"
              aria-hidden="true"
            >
              {lines.map((_, idx) => (
                <span
                  key={idx}
                  className={`block w-2 h-2 transition-colors ${
                    idx < currentIndex
                      ? 'bg-[#9DC09A]'
                      : idx === currentIndex
                        ? 'bg-[#F7B2C4] scale-110'
                        : 'bg-[#FFF8EE]/30'
                  }`}
                />
              ))}
            </div>
          )}

          <span className="font-pixel text-[9px] text-[#FFF8EE] drop-shadow-[0_2px_0_#231917] tabular-nums">
            {currentIndex + 1}/{lines.length}
          </span>

          {onSkip && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playClick();
                onSkip();
              }}
              className="px-2.5 py-1 bg-[#2B1E1B]/92 hover:bg-[#3D2B24] text-[#FFF8EE] border-2 border-[#FFF8EE]/75 font-pixel text-[9px] cursor-pointer whitespace-nowrap min-h-[34px] transition-colors focus-visible:outline-2 focus-visible:outline-[#F7B2C4]"
            >
              {resolvedSkipLabel} →
            </button>
          )}
        </div>
      </div>

      {/* Main Retro RPG Dialogue Frame with Corner Pixel Studs */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleBoxClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleBoxClick();
          }
        }}
        className="pixel-dialogue relative w-full p-4 sm:p-5 cursor-pointer text-left flex items-center gap-3.5 sm:gap-4 min-h-[118px] sm:min-h-[130px] focus-visible:outline-2 focus-visible:outline-[#F7B2C4]"
      >
        {/* Pixel Corner Studs */}
        <span className="pointer-events-none absolute top-1.5 left-1.5 w-1.5 h-1.5 bg-[#C9A88A]" aria-hidden="true" />
        <span className="pointer-events-none absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#C9A88A]" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-1.5 h-1.5 bg-[#C9A88A]" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-1.5 h-1.5 bg-[#C9A88A]" aria-hidden="true" />

        {/* Expressive Mini Portrait Frame */}
        {(line.speakerRole === 'bride' || line.speakerRole === 'groom') && (
          <div
            className={`hidden sm:flex shrink-0 w-16 h-16 ${portraitTint} border-2 border-[#3D2B24] shadow-[inset_0_0_0_2px_rgba(255,255,255,0.7)] items-center justify-center overflow-hidden pt-3`}
          >
            <PixelCharacter
              role={line.speakerRole}
              outfit={outfit}
              pose="idle"
              blushing
              size={44}
            />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="font-story text-[15px] sm:text-lg leading-[1.68] text-[#3D2B24] font-medium break-words">
            {line.text.slice(0, displayedChars)}
            {!isTypingDone && (
              <span className="inline-block w-2 h-4 ml-1 bg-[#D96B8A] align-middle animate-cursor" />
            )}
          </p>
          <div className="mt-2.5 flex items-center justify-end gap-2">
            <span className="font-pixel text-[8px] sm:text-[9px] text-[#6E5246] tracking-wide text-right">
              {isTypingDone ? resolvedPromptText : t.dialogue.tapToReveal}
            </span>
            {isTypingDone && (
              <span
                className="inline-block font-pixel text-[10px] text-[#C94469] animate-pixel-bob shrink-0"
                aria-hidden="true"
              >
                ▼
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
