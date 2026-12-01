'use client';

import React, { useState } from 'react';
import { PixelHeart } from './PixelSprites';

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'pink' | 'cream' | 'peach' | 'sage' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const PixelButton: React.FC<PixelButtonProps> = ({
  variant = 'pink',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const variantClasses = {
    pink: 'bg-[#F7B2C4] hover:bg-[#F49BB3] text-[#3D2B24]',
    cream: 'bg-[#FFF8EE] hover:bg-[#F5E6D3] text-[#3D2B24]',
    peach: 'bg-[#F6A97A] hover:bg-[#F29660] text-[#3D2B24]',
    sage: 'bg-[#9DC09A] hover:bg-[#8AB387] text-[#3D2B24]',
    dark: 'bg-[#3D2B24] hover:bg-[#523A31] text-[#FFF8EE]',
  }[variant];

  const sizeClasses = {
    sm: 'px-3.5 py-2 text-[10px] min-h-[40px]',
    md: 'px-5 py-3 text-[11px] sm:text-xs min-h-[44px]',
    lg: 'px-7 py-4 text-xs sm:text-sm min-h-[52px]',
  }[size];

  return (
    <button
      type="button"
      className={`pixel-btn font-pixel inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B8A] ${variantClasses} ${sizeClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

interface PixelBackdropProps {
  src: string;
  alt: string;
  fallbackGradient: string;
  className?: string;
}

/**
 * Pixel-art scene backdrop with Zero-Broken-Image fallback gradient
 * and crisp pixel rendering.
 */
export const PixelBackdrop: React.FC<PixelBackdropProps> = ({
  src,
  alt,
  fallbackGradient,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{ background: fallbackGradient }}
    >
      {!failed && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center pixelated select-none"
        />
      )}
    </div>
  );
};

export const FloatingLovePopup: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => (
  <div
    className={`pointer-events-none select-none z-40 animate-heart-rise inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFF8EE] border-2 border-[#3D2B24] shadow-[0_3px_0_0_#3D2B24] ${className}`}
    role="status"
    aria-live="polite"
  >
    <PixelHeart size={16} variant="pink" />
    <span className="font-pixel text-[10px] sm:text-xs text-[#C94469] whitespace-nowrap">
      {text}
    </span>
  </div>
);
