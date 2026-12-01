'use client';

import React, { useState } from 'react';
import { Check, Copy, Eye, EyeOff } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { weddingConfig } from '../../config/weddingConfig';
import { useTranslation } from '../../i18n';
import { PixelFlower, PixelQrPlaceholder } from '../pixel/PixelSprites';
import { PixelButton } from '../pixel/PixelUI';

export const GiftSection: React.FC = () => {
  const { t, l } = useTranslation();
  const [revealed, setRevealed] = useState(false);
  const [activeTab, setActiveTab] = useState<'groom' | 'bride'>('groom');
  const [copiedField, setCopiedField] = useState<'account' | 'syntax' | null>(null);
  const [qrFailed, setQrFailed] = useState<Record<string, boolean>>({});

  const activeAccount =
    activeTab === 'groom' ? weddingConfig.gift.groom : weddingConfig.gift.bride;

  const handleToggleReveal = () => {
    soundEngine.playClick();
    setRevealed((prev) => !prev);
  };

  const handleCopy = async (text: string, field: 'account' | 'syntax') => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="gift"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FFF8EE] border-t-[3px] border-[#3D2B24]"
    >
      <div className="max-w-[820px] mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <PixelFlower size={18} petalColor="#F6A97A" />
          <PixelFlower size={22} petalColor="#F7B2C4" />
          <PixelFlower size={18} petalColor="#9DC09A" />
        </div>

        <h2 className="font-pixel text-sm sm:text-lg md:text-xl text-[#3D2B24] tracking-wide text-balance">
          {t.gift.title}
        </h2>

        <p className="mt-4 max-w-xl mx-auto font-story text-base text-[#5C4338] leading-relaxed">
          {l(weddingConfig.gift.thankYouMessage)}
        </p>

        <div className="mt-7">
          <PixelButton variant="peach" size="md" onClick={handleToggleReveal}>
            {revealed ? (
              <>
                <EyeOff className="w-4 h-4 shrink-0" />
                <span>{t.gift.hideButton}</span>
              </>
            ) : (
              <>
                <Eye className="w-4 h-4 shrink-0" />
                <span>{t.gift.revealButton}</span>
              </>
            )}
          </PixelButton>
        </div>

        {revealed && (
          <div className="mt-8 pixel-box p-5 sm:p-8 text-left">
            {/* Groom / Bride Switcher Tabs */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {(['groom', 'bride'] as const).map((tab) => {
                const info =
                  tab === 'groom' ? weddingConfig.gift.groom : weddingConfig.gift.bride;
                const isSelected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveTab(tab);
                      setCopiedField(null);
                    }}
                    aria-pressed={isSelected}
                    className={`px-3 py-3 min-h-[46px] border-2 border-[#3D2B24] font-pixel text-[9px] sm:text-[10px] cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#F7B2C4] text-[#3D2B24] shadow-[0_3px_0_0_#3D2B24]'
                        : 'bg-[#FFF8EE] text-[#6E5246] hover:bg-[#F2E4D0]'
                    }`}
                  >
                    {l(info.roleLabel)} ({info.personName})
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-3">
                <p className="font-pixel text-[9px] sm:text-[10px] text-[#C94469] tracking-wider">
                  {t.gift.bankDetailsTitle}
                </p>

                <div className="space-y-2 font-story text-sm sm:text-base text-[#3D2B24]">
                  <p>
                    <span className="font-semibold">{t.gift.bankLabel}</span>{' '}
                    {activeAccount.bankName}
                  </p>
                  <p>
                    <span className="font-semibold">{t.gift.accountHolderLabel}</span>{' '}
                    {activeAccount.accountHolder}
                  </p>
                </div>

                {/* Account Number + Copy */}
                <div>
                  <span className="font-story text-xs text-[#6E5246] block mb-1">
                    {t.gift.accountNumberLabel}
                  </span>
                  <div className="flex items-center justify-between gap-3 p-3 bg-[#F2E4D0] border-2 border-[#3D2B24]">
                    <span className="font-pixel text-[11px] sm:text-xs text-[#3D2B24] tabular-nums">
                      {activeAccount.accountNumber}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(activeAccount.accountNumber, 'account')}
                      className="px-3 py-1.5 min-h-[36px] bg-[#FFF8EE] hover:bg-[#F7B2C4] border-2 border-[#3D2B24] font-pixel text-[8px] sm:text-[9px] text-[#3D2B24] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      {copiedField === 'account' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.gift.copiedButton}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.gift.copyButton}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Suggested Transfer Syntax + Copy */}
                <div>
                  <span className="font-story text-xs text-[#6E5246] block mb-1">
                    {t.gift.transferSyntaxLabel}
                  </span>
                  <div className="flex items-center justify-between gap-2 p-2.5 bg-white border-2 border-[#3D2B24]">
                    <span className="font-story text-xs sm:text-sm text-[#3D2B24] truncate">
                      {weddingConfig.gift.transferSyntax}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(weddingConfig.gift.transferSyntax, 'syntax')}
                      aria-label={t.gift.copyButton}
                      className="px-2.5 py-1 min-h-[32px] bg-[#F2E4D0] hover:bg-[#F7B2C4] border-2 border-[#3D2B24] font-pixel text-[8px] text-[#3D2B24] inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      {copiedField === 'syntax' ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <p className="font-story text-xs sm:text-sm italic text-[#6E5246]">
                  {l(weddingConfig.gift.note)}
                </p>
              </div>

              {/* Real VietQR Image in Pixel Frame (with PixelQrPlaceholder fallback) */}
              <div className="flex justify-center">
                {!qrFailed[activeTab] && activeAccount.qrCodeUrl ? (
                  <div className="inline-flex flex-col items-center gap-3 p-4 bg-[#FFF8EE] border-[3px] border-[#3D2B24] shadow-[0_4px_0_0_rgba(61,43,36,0.25)] max-w-[236px] w-full">
                    <div className="p-2 bg-white border-2 border-[#3D2B24] w-full aspect-square flex items-center justify-center overflow-hidden">
                      <img
                        src={activeAccount.qrCodeUrl}
                        alt={`${t.gift.qrAriaPrefix} ${activeAccount.accountHolder}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setQrFailed((prev) => ({ ...prev, [activeTab]: true }))
                        }
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="font-pixel text-[8px] sm:text-[9px] text-[#3D2B24] text-center tracking-wide">
                      {l(activeAccount.qrLabel)}
                    </span>
                    <span className="text-xs text-[#6E5246] text-center">
                      {t.gift.qrHelper}
                    </span>
                  </div>
                ) : (
                  <PixelQrPlaceholder label={l(activeAccount.qrLabel)} />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
