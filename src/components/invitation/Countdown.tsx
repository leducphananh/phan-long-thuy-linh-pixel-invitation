'use client';

import React, { useEffect, useState } from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { useTranslation } from '../../i18n';
import { PixelStar } from '../pixel/PixelSprites';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, reached: false };
}

export const Countdown: React.FC = () => {
  const { t, l } = useTranslation();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    reached: false,
  });

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(weddingConfig.dates.weddingDateISO));
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingConfig.dates.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const blocks = [
    { label: t.countdown.days, value: String(timeLeft.days).padStart(2, '0'), accent: 'bg-[#F7B2C4]' },
    { label: t.countdown.hours, value: String(timeLeft.hours).padStart(2, '0'), accent: 'bg-[#F6A97A]' },
    { label: t.countdown.minutes, value: String(timeLeft.minutes).padStart(2, '0'), accent: 'bg-[#C8B6E2]' },
    { label: t.countdown.seconds, value: String(timeLeft.seconds).padStart(2, '0'), accent: 'bg-[#9DC09A]' },
  ];

  return (
    <section
      id="countdown"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#2B1E1B] border-t-[3px] border-[#3D2B24] text-[#FFF8EE]"
    >
      <div className="max-w-[960px] mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <PixelStar size={14} color="#FFE885" className="animate-sparkle" />
          <PixelStar size={18} color="#F7B2C4" className="animate-sparkle" />
          <PixelStar size={14} color="#FFE885" className="animate-sparkle" />
        </div>

        <h2 className="font-pixel text-xs sm:text-base md:text-lg text-[#FFF8EE] tracking-wide leading-relaxed text-balance">
          {t.countdown.title}
        </h2>

        <p className="mt-3 font-story text-sm sm:text-base text-[#E6D5C3]">
          {l(weddingConfig.dates.weddingDateDisplay)} · {l(weddingConfig.venueSummary.venue)}
        </p>

        {timeLeft.reached ? (
          <div className="mt-8 pixel-box inline-block px-8 py-5 text-[#3D2B24]">
            <p className="font-pixel text-xs sm:text-sm text-[#C94469]">
              {t.countdown.todayIsTheDay}
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto">
            {blocks.map((block) => (
              <div
                key={block.label}
                className="bg-[#FFF8EE] border-[3px] border-[#3D2B24] shadow-[0_6px_0_0_#160F0D] overflow-hidden flex flex-col"
              >
                <div className={`${block.accent} py-1.5 border-b-2 border-[#3D2B24]`}>
                  <span className="font-pixel text-[8px] sm:text-[10px] text-[#3D2B24] tracking-wider">
                    {block.label}
                  </span>
                </div>
                <div className="py-5 sm:py-6 px-2 flex items-center justify-center">
                  <span className="font-pixel text-2xl sm:text-3xl md:text-4xl text-[#3D2B24] tabular-nums">
                    {block.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
