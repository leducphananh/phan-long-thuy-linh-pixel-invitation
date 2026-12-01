'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { Language, useTranslation } from '../../i18n';

interface LanguageOption {
  code: Language;
  flag: string;
  shortLabel: string;
  fullLabel: string;
}

const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'vi', flag: '🇻🇳', shortLabel: 'VI', fullLabel: 'Tiếng Việt' },
  { code: 'en', flag: '🇬🇧', shortLabel: 'EN', fullLabel: 'English' },
];

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const active =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleSelect = (code: Language) => {
    soundEngine.playClick();
    setLanguage(code);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          setOpen((prev) => !prev);
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.language.switchAria}
        className={`min-h-[38px] px-2.5 flex items-center justify-center gap-1.5 border-2 font-pixel text-[9px] sm:text-[10px] whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#F7B2C4] ${
          open
            ? 'bg-[#F7B2C4] border-[#3D2B24] text-[#3D2B24]'
            : 'bg-[#FFF8EE] hover:bg-[#F2E4D0] border-[#3D2B24] text-[#3D2B24]'
        }`}
      >
        <span aria-hidden="true" className="text-sm leading-none">
          {active.flag}
        </span>
        <span>{active.shortLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.language.label}
          className="absolute right-0 mt-2 w-44 bg-[#FFF8EE] border-[3px] border-[#3D2B24] shadow-[0_6px_0_0_rgba(35,25,23,0.75)] py-1 z-50"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const isSelected = opt.code === language;
            return (
              <li key={opt.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(opt.code)}
                  className={`w-full px-3 py-2.5 min-h-[42px] flex items-center justify-between gap-2 text-left cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#F7B2C4] text-[#3D2B24] font-semibold'
                      : 'text-[#3D2B24] hover:bg-[#F2E4D0]'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span aria-hidden="true" className="text-base leading-none">
                      {opt.flag}
                    </span>
                    <span className="font-story text-sm truncate">
                      {opt.fullLabel}
                    </span>
                  </span>
                  <span className="flex items-center gap-1 shrink-0">
                    <span className="font-pixel text-[8px] text-[#6E5246]">
                      {opt.shortLabel}
                    </span>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-[#3D2B24]" aria-hidden="true" />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
