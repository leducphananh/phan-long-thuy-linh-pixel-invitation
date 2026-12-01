'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryMemory, weddingConfig } from '../../config/weddingConfig';
import { soundEngine } from '../../audio/soundEngine';
import { useTranslation } from '../../i18n';
import { PixelFlower, PixelHeart } from '../pixel/PixelSprites';

export const LoveGallery: React.FC = () => {
  const { t, l } = useTranslation();
  const memories = weddingConfig.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeMemory: GalleryMemory | null =
    activeIndex !== null ? memories[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % memories.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + memories.length) % memories.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, memories.length]);

  const openMemory = (index: number) => {
    soundEngine.playClick();
    setActiveIndex(index);
  };

  return (
    <section
      id="memories"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F4E7D7] border-t-[3px] border-[#3D2B24]"
    >
      <div className="max-w-[1140px] mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-3">
            <PixelFlower size={18} petalColor="#F7B2C4" />
            <PixelHeart size={18} variant="pink" />
            <PixelFlower size={18} petalColor="#C8B6E2" />
          </div>
          <h2 className="font-pixel text-sm sm:text-lg md:text-xl text-[#3D2B24] tracking-wide text-balance">
            {t.gallery.title}
          </h2>
          <p className="mt-3 font-story text-base text-[#5C4338]">
            {t.gallery.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {memories.map((item, idx) => {
            const title = l(item.title);
            const caption = l(item.caption);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => openMemory(idx)}
                className="group pixel-box p-3 text-left flex flex-col cursor-pointer transition-transform duration-150 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#C94469]"
              >
                <div
                  className="relative w-full aspect-[16/10] overflow-hidden border-2 border-[#3D2B24]"
                  style={{ background: item.fallbackGradient }}
                >
                  {!failedImages[item.id] ? (
                    <img
                      src={item.imageUrl}
                      alt={`${title} — ${caption}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4 text-center">
                      <span className="font-pixel text-[10px] text-[#FFF8EE]">
                        {title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-3.5 px-1 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6E5246]">
                      <span>{l(item.chapter)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{l(item.date)}</span>
                    </div>
                    <h3 className="mt-1 font-story text-lg font-bold text-[#3D2B24] group-hover:text-[#C94469] transition-colors">
                      {title}
                    </h3>
                    <p className="mt-1.5 font-story text-sm text-[#5C4338] line-clamp-2 leading-relaxed">
                      {caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeMemory && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231917]/88 px-4 py-6"
          role="dialog"
          aria-modal="true"
          aria-label={l(activeMemory.title)}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="pixel-box w-full max-w-3xl p-4 sm:p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b-2 border-[#D7BFA6]">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#6E5246]">
                <span className="font-pixel text-[9px] text-[#C94469]">
                  {l(activeMemory.chapter)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{l(activeMemory.date)}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={t.gallery.closeAria}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center bg-[#F2E4D0] hover:bg-[#E7D3BA] border-2 border-[#3D2B24] text-[#3D2B24] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className="mt-4 w-full aspect-video overflow-hidden border-[3px] border-[#3D2B24]"
              style={{ background: activeMemory.fallbackGradient }}
            >
              {!failedImages[activeMemory.id] && (
                <img
                  src={activeMemory.imageUrl}
                  alt={l(activeMemory.title)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-[#231917]"
                />
              )}
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="font-story text-xl font-bold text-[#3D2B24]">
                  {l(activeMemory.title)}
                </h3>
                <p className="mt-1 font-story text-sm sm:text-base text-[#5C4338] leading-relaxed">
                  {l(activeMemory.caption)}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveIndex((activeIndex - 1 + memories.length) % memories.length);
                  }}
                  aria-label={t.gallery.prevAria}
                  className="pixel-btn min-w-[44px] min-h-[44px] px-3 bg-[#FFF8EE] text-[#3D2B24] flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-pixel text-[9px] text-[#6E5246] px-2 tabular-nums">
                  {activeIndex + 1}/{memories.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveIndex((activeIndex + 1) % memories.length);
                  }}
                  aria-label={t.gallery.nextAria}
                  className="pixel-btn min-w-[44px] min-h-[44px] px-3 bg-[#FFF8EE] text-[#3D2B24] flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
