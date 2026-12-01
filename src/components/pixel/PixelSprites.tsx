'use client';

import React, { useEffect, useState } from 'react';
import { useTranslation } from '../../i18n';

export type CharacterRole = 'bride' | 'groom';
export type CharacterOutfit = 'casual' | 'wedding';
export type CharacterPose = 'idle' | 'walk' | 'wave' | 'kneel' | 'back';
export type CharacterEmote = 'heart' | 'sparkle' | 'exclamation';

interface PixelCharacterProps {
  role: CharacterRole;
  outfit?: CharacterOutfit;
  pose?: CharacterPose;
  facing?: 'left' | 'right';
  blushing?: boolean;
  holdingRing?: boolean;
  holdingBouquet?: boolean;
  emote?: CharacterEmote | null;
  size?: number;
  className?: string;
  label?: string;
}

/**
 * Consistent 20x28 pixel-art character sprites (Thuỳ Linh & Phan Long).
 * Every pixel uses shapeRendering="crispEdges" so proportions, hair,
 * face, and outfits stay 100% consistent across all 5 levels.
 */
export const PixelCharacter: React.FC<PixelCharacterProps> = ({
  role,
  outfit = 'casual',
  pose = 'idle',
  facing = 'right',
  blushing = false,
  holdingRing = false,
  holdingBouquet = false,
  emote = null,
  size = 112,
  className = '',
  label,
}) => {
  const { t } = useTranslation();
  const [blink, setBlink] = useState(false);
  const [stepFrame, setStepFrame] = useState(0);

  // Periodic natural blinking animation
  useEffect(() => {
    const interval = window.setInterval(() => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 160);
    }, role === 'bride' ? 3400 : 4100);
    return () => window.clearInterval(interval);
  }, [role]);

  // Walking / waving 2-frame toggle
  useEffect(() => {
    if (pose !== 'walk' && pose !== 'wave' && pose !== 'back') {
      setStepFrame(0);
      return;
    }
    const interval = window.setInterval(() => {
      setStepFrame((prev) => (prev === 0 ? 1 : 0));
    }, 260);
    return () => window.clearInterval(interval);
  }, [pose]);

  const flipStyle: React.CSSProperties =
    facing === 'left' ? { transform: 'scaleX(-1)' } : {};

  const outline = '#3D2B24';
  const skin = '#FFE0C7';
  const skinShadow = '#F0C0A0';
  const blushColor = '#F38BA8';

  const isBride = role === 'bride';
  const isWedding = outfit === 'wedding';
  const isKneel = pose === 'kneel';
  const isWave = pose === 'wave';
  const isWalk = pose === 'walk';
  const isBack = pose === 'back';

  const yOffset = isKneel ? 3 : isWalk && stepFrame === 1 ? -1 : 0;

  return (
    <div
      className={`relative inline-flex flex-col items-center select-none ${className}`}
      aria-label={label || (isBride ? t.sprites.brideAria : t.sprites.groomAria)}
    >
      {/* Retro RPG Pixel Emote Bubble */}
      {emote && (
        <div
          className="absolute -top-8 left-1/2 -translate-x-1/2 z-20 animate-emote-pop pointer-events-none"
          aria-hidden="true"
        >
          <div className="relative px-2 py-1 bg-[#FFF8EE] border-2 border-[#3D2B24] shadow-[0_2px_0_0_rgba(35,25,23,0.45)] flex items-center justify-center">
            {emote === 'heart' && <PixelHeart size={13} variant="pink" />}
            {emote === 'sparkle' && <PixelStar size={13} color="#F5B841" />}
            {emote === 'exclamation' && (
              <span className="font-pixel text-[10px] leading-none text-[#C94469]">!</span>
            )}
            <span className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-2 h-2 bg-[#FFF8EE] border-r-2 border-b-2 border-[#3D2B24] rotate-45" />
          </div>
        </div>
      )}

      <svg
        width={size}
        height={Math.round(size * 1.4)}
        viewBox="0 0 20 28"
        shapeRendering="crispEdges"
        style={flipStyle}
        className={`overflow-visible drop-shadow-[0_4px_0_rgba(35,25,23,0.38)] ${
          pose === 'idle' ? 'animate-pixel-breathe' : ''
        }`}
      >
        {/* Ground shadow */}
        <rect x="4" y="26" width="12" height="2" fill="rgba(35,25,23,0.28)" />
        <rect x="6" y="25" width="8" height="1" fill="rgba(35,25,23,0.22)" />

        <g transform={`translate(0, ${yOffset})`}>
          {isBride ? (
            /* ================= BRIDE: CLARA ================= */
            <>
              {/* Wedding Veil Back Layer */}
              {isWedding && (
                <>
                  <rect x="3" y="4" width="14" height="14" fill="#FFF8EE" fillOpacity="0.88" />
                  <rect x="2" y="8" width="1" height="11" fill="#F2E4D0" fillOpacity="0.9" />
                  <rect x="17" y="8" width="1" height="11" fill="#F2E4D0" fillOpacity="0.9" />
                </>
              )}

              {/* Chestnut Hair Outline & Volume */}
              <rect x="5" y="1" width="10" height="1" fill={outline} />
              <rect x="4" y="2" width="12" height="2" fill="#6E4432" />
              <rect x="3" y="4" width="14" height="8" fill="#6E4432" />
              {/* Hair Highlights */}
              <rect x="6" y="2" width="3" height="1" fill="#9A644B" />
              <rect x="11" y="2" width="2" height="1" fill="#9A644B" />
              <rect x="4" y="5" width="1" height="6" fill="#523124" />
              <rect x="15" y="5" width="1" height="6" fill="#523124" />

              {/* Signature Pink Blossom Hair Bow / Bridal Flower Crown */}
              {isWedding ? (
                <>
                  <rect x="5" y="2" width="2" height="2" fill="#F7B2C4" />
                  <rect x="8" y="1" width="4" height="2" fill="#FFF8EE" />
                  <rect x="13" y="2" width="2" height="2" fill="#F7B2C4" />
                  <rect x="7" y="2" width="1" height="1" fill="#9DC09A" />
                  <rect x="12" y="2" width="1" height="1" fill="#9DC09A" />
                </>
              ) : (
                <>
                  <rect x="12" y="2" width="3" height="2" fill="#F7B2C4" />
                  <rect x="13" y="2" width="1" height="1" fill="#D96B8A" />
                  <rect x="15" y="3" width="1" height="1" fill="#F7B2C4" />
                </>
              )}

              {/* Face (unless facing away in final sunset walk) */}
              {!isBack ? (
                <>
                  <rect x="5" y="5" width="10" height="6" fill={skin} />
                  <rect x="6" y="11" width="8" height="1" fill={skinShadow} />
                  {/* Bangs */}
                  <rect x="5" y="4" width="4" height="2" fill="#6E4432" />
                  <rect x="11" y="4" width="4" height="2" fill="#6E4432" />
                  <rect x="9" y="4" width="2" height="1" fill="#6E4432" />

                  {/* Eyes */}
                  {blink ? (
                    <>
                      <rect x="6" y="8" width="2" height="1" fill={outline} />
                      <rect x="12" y="8" width="2" height="1" fill={outline} />
                    </>
                  ) : (
                    <>
                      <rect x="6" y="7" width="2" height="2" fill={outline} />
                      <rect x="6" y="7" width="1" height="1" fill="#FFFFFF" />
                      <rect x="12" y="7" width="2" height="2" fill={outline} />
                      <rect x="12" y="7" width="1" height="1" fill="#FFFFFF" />
                    </>
                  )}

                  {/* Rosy Cheeks */}
                  <rect
                    x="5"
                    y="9"
                    width="2"
                    height="1"
                    fill={blushing ? '#EC6E94' : blushColor}
                    fillOpacity={blushing ? 0.95 : 0.6}
                  />
                  <rect
                    x="13"
                    y="9"
                    width="2"
                    height="1"
                    fill={blushing ? '#EC6E94' : blushColor}
                    fillOpacity={blushing ? 0.95 : 0.6}
                  />

                  {/* Warm Smile */}
                  <rect x="9" y="10" width="2" height="1" fill="#C47868" />
                </>
              ) : (
                /* Back of long wavy hair */
                <>
                  <rect x="4" y="4" width="12" height="10" fill="#6E4432" />
                  <rect x="5" y="6" width="10" height="2" fill="#85543E" />
                  <rect x="6" y="10" width="8" height="3" fill="#523124" />
                </>
              )}

              {/* Neck */}
              <rect x="9" y="12" width="2" height="1" fill={skinShadow} />

              {/* Torso & Dress */}
              {isWedding ? (
                /* Ivory Lace Wedding Gown */
                <>
                  <rect x="6" y="13" width="8" height="5" fill="#FFF8EE" />
                  <rect x="5" y="13" width="1" height="5" fill={outline} />
                  <rect x="14" y="13" width="1" height="5" fill={outline} />
                  <rect x="7" y="15" width="6" height="1" fill="#F7B2C4" />
                  {/* Flowing Skirt with delicate 16-bit lace trim */}
                  <rect x="4" y="18" width="12" height="6" fill="#FFF8EE" />
                  <rect x="5" y="19" width="10" height="1" fill="#FFFFFF" />
                  <rect x="5" y="21" width="10" height="1" fill="#F2E4D0" />
                  <rect x="4" y="23" width="2" height="1" fill="#F7B2C4" fillOpacity="0.65" />
                  <rect x="9" y="23" width="2" height="1" fill="#F7B2C4" fillOpacity="0.65" />
                  <rect x="14" y="23" width="2" height="1" fill="#F7B2C4" fillOpacity="0.65" />
                  <rect x="3" y="19" width="1" height="5" fill={outline} />
                  <rect x="16" y="19" width="1" height="5" fill={outline} />
                  <rect x="4" y="24" width="12" height="1" fill={outline} />
                </>
              ) : (
                /* Casual Cream Cardigan & Pastel Pink Sundress */
                <>
                  <rect x="6" y="13" width="8" height="5" fill="#F7B2C4" />
                  {/* Cream Cardigan lapels & pearl button detail */}
                  <rect x="6" y="13" width="2" height="5" fill="#FFF8EE" />
                  <rect x="12" y="13" width="2" height="5" fill="#FFF8EE" />
                  <rect x="9" y="14" width="2" height="1" fill="#FFF8EE" />
                  <rect x="7" y="16" width="1" height="1" fill="#D7BFA6" />
                  <rect x="5" y="13" width="1" height="5" fill={outline} />
                  <rect x="14" y="13" width="1" height="5" fill={outline} />
                  {/* Skirt */}
                  <rect x="5" y="18" width="10" height="4" fill="#F7B2C4" />
                  <rect x="5" y="21" width="10" height="1" fill="#D96B8A" />
                  <rect x="4" y="18" width="1" height="4" fill={outline} />
                  <rect x="15" y="18" width="1" height="4" fill={outline} />
                  <rect x="5" y="22" width="10" height="1" fill={outline} />
                </>
              )}

              {/* Arms */}
              {isWave ? (
                <>
                  <rect x="4" y="14" width="2" height="4" fill={isWedding ? '#FFF8EE' : '#FFF8EE'} />
                  <rect x="4" y="18" width="2" height="1" fill={skin} />
                  {/* Raised waving arm */}
                  <rect
                    x="14"
                    y={stepFrame === 0 ? 10 : 11}
                    width="2"
                    height="4"
                    fill={isWedding ? '#FFF8EE' : '#FFF8EE'}
                  />
                  <rect
                    x="15"
                    y={stepFrame === 0 ? 9 : 10}
                    width="2"
                    height="2"
                    fill={skin}
                  />
                </>
              ) : (
                <>
                  <rect x="4" y="14" width="2" height="4" fill="#FFF8EE" />
                  <rect x="4" y="18" width="2" height="1" fill={skin} />
                  <rect x="14" y="14" width="2" height="4" fill="#FFF8EE" />
                  <rect x="14" y="18" width="2" height="1" fill={skin} />
                </>
              )}

              {/* Bridal Bouquet */}
              {holdingBouquet && !isBack && (
                <>
                  <rect x="8" y="16" width="4" height="3" fill="#9DC09A" />
                  <rect x="8" y="15" width="2" height="2" fill="#F7B2C4" />
                  <rect x="10" y="15" width="2" height="2" fill="#FFF8EE" />
                  <rect x="9" y="16" width="2" height="1" fill="#F6A97A" />
                </>
              )}

              {/* Legs & Shoes */}
              {!isWedding && (
                <>
                  <rect
                    x="7"
                    y={isWalk && stepFrame === 1 ? 22 : 23}
                    width="2"
                    height="2"
                    fill={skin}
                  />
                  <rect
                    x="11"
                    y={isWalk && stepFrame === 0 ? 22 : 23}
                    width="2"
                    height="2"
                    fill={skin}
                  />
                  <rect
                    x="6"
                    y={isWalk && stepFrame === 1 ? 24 : 25}
                    width="3"
                    height="1"
                    fill="#6E4432"
                  />
                  <rect
                    x="11"
                    y={isWalk && stepFrame === 0 ? 24 : 25}
                    width="3"
                    height="1"
                    fill="#6E4432"
                  />
                </>
              )}
              {isWedding && (
                <>
                  <rect x="7" y="25" width="2" height="1" fill="#F7B2C4" />
                  <rect x="11" y="25" width="2" height="1" fill="#F7B2C4" />
                </>
              )}
            </>
          ) : (
            /* ================= GROOM: JULIAN ================= */
            <>
              {/* Espresso Tousled Hair */}
              <rect x="5" y="1" width="10" height="1" fill={outline} />
              <rect x="4" y="2" width="12" height="3" fill="#3D2B24" />
              <rect x="4" y="5" width="2" height="4" fill="#3D2B24" />
              <rect x="14" y="5" width="2" height="4" fill="#3D2B24" />
              {/* Hair Highlight */}
              <rect x="6" y="2" width="4" height="1" fill="#6E5246" />
              <rect x="12" y="3" width="2" height="1" fill="#594036" />

              {!isBack ? (
                <>
                  {/* Face */}
                  <rect x="5" y="5" width="10" height="6" fill={skin} />
                  <rect x="6" y="11" width="8" height="1" fill={skinShadow} />
                  {/* Forehead bangs */}
                  <rect x="5" y="4" width="3" height="2" fill="#3D2B24" />
                  <rect x="10" y="4" width="5" height="2" fill="#3D2B24" />

                  {/* Eyes */}
                  {blink ? (
                    <>
                      <rect x="6" y="8" width="2" height="1" fill={outline} />
                      <rect x="12" y="8" width="2" height="1" fill={outline} />
                    </>
                  ) : (
                    <>
                      <rect x="6" y="7" width="2" height="2" fill={outline} />
                      <rect x="6" y="7" width="1" height="1" fill="#FFFFFF" />
                      <rect x="12" y="7" width="2" height="2" fill={outline} />
                      <rect x="12" y="7" width="1" height="1" fill="#FFFFFF" />
                    </>
                  )}

                  {/* Rosy Cheeks */}
                  {blushing && (
                    <>
                      <rect x="5" y="9" width="2" height="1" fill="#EC6E94" fillOpacity="0.85" />
                      <rect x="13" y="9" width="2" height="1" fill="#EC6E94" fillOpacity="0.85" />
                    </>
                  )}

                  {/* Gentle Smile */}
                  <rect x="9" y="10" width="2" height="1" fill="#B56E5E" />
                </>
              ) : (
                <rect x="4" y="3" width="12" height="8" fill="#3D2B24" />
              )}

              {/* Neck */}
              <rect x="9" y="12" width="2" height="1" fill={skinShadow} />

              {/* Torso */}
              {isWedding ? (
                /* Charcoal-Navy Wedding Tuxedo */
                <>
                  <rect x="5" y="13" width="10" height="7" fill="#2F364A" />
                  <rect x="8" y="13" width="4" height="5" fill="#FFF8EE" />
                  {/* Bow tie */}
                  <rect x="8" y="13" width="4" height="1" fill="#3D2B24" />
                  <rect x="9" y="14" width="2" height="1" fill="#F7B2C4" />
                  {/* Peach rose boutonniere */}
                  <rect x="12" y="15" width="2" height="1" fill="#F6A97A" />
                  <rect x="12" y="16" width="1" height="1" fill="#9DC09A" />
                  <rect x="4" y="13" width="1" height="7" fill={outline} />
                  <rect x="15" y="13" width="1" height="7" fill={outline} />
                </>
              ) : (
                /* Casual Sky-Blue Collared Shirt & Warm Cream Vest */
                <>
                  <rect x="5" y="13" width="10" height="7" fill="#F2E4D0" />
                  <rect x="8" y="13" width="4" height="3" fill="#9ECAE8" />
                  <rect x="5" y="19" width="10" height="1" fill="#6E5246" />
                  <rect x="4" y="13" width="1" height="7" fill={outline} />
                  <rect x="15" y="13" width="1" height="7" fill={outline} />
                </>
              )}

              {/* Arms */}
              {isWave ? (
                <>
                  <rect
                    x="3"
                    y={stepFrame === 0 ? 10 : 11}
                    width="2"
                    height="4"
                    fill={isWedding ? '#2F364A' : '#9ECAE8'}
                  />
                  <rect
                    x="2"
                    y={stepFrame === 0 ? 9 : 10}
                    width="2"
                    height="2"
                    fill={skin}
                  />
                  <rect
                    x="15"
                    y="14"
                    width="2"
                    height="4"
                    fill={isWedding ? '#2F364A' : '#9ECAE8'}
                  />
                  <rect x="15" y="18" width="2" height="1" fill={skin} />
                </>
              ) : holdingRing ? (
                <>
                  <rect
                    x="4"
                    y="14"
                    width="1"
                    height="4"
                    fill={isWedding ? '#2F364A' : '#9ECAE8'}
                  />
                  {/* Extended arm holding open velvet ring box */}
                  <rect
                    x="14"
                    y="14"
                    width="4"
                    height="2"
                    fill={isWedding ? '#2F364A' : '#9ECAE8'}
                  />
                  <rect x="17" y="14" width="2" height="2" fill={skin} />
                  {/* Open Ring Box */}
                  <rect x="18" y="12" width="3" height="3" fill="#B83B5E" />
                  <rect x="19" y="11" width="1" height="1" fill="#FFE885" />
                  <rect x="19" y="10" width="1" height="1" fill="#FFFFFF" />
                </>
              ) : (
                <>
                  <rect
                    x="3"
                    y="14"
                    width="2"
                    height="4"
                    fill={isWedding ? '#2F364A' : '#9ECAE8'}
                  />
                  <rect x="3" y="18" width="2" height="1" fill={skin} />
                  <rect
                    x="15"
                    y="14"
                    width="2"
                    height="4"
                    fill={isWedding ? '#2F364A' : '#9ECAE8'}
                  />
                  <rect x="15" y="18" width="2" height="1" fill={skin} />
                </>
              )}

              {/* Trousers & Shoes */}
              {isKneel ? (
                <>
                  {/* Kneeling proposal pose */}
                  <rect
                    x="6"
                    y="20"
                    width="4"
                    height="3"
                    fill={isWedding ? '#232838' : '#6E5246'}
                  />
                  <rect
                    x="10"
                    y="20"
                    width="5"
                    height="2"
                    fill={isWedding ? '#232838' : '#6E5246'}
                  />
                  <rect
                    x="13"
                    y="21"
                    width="2"
                    height="2"
                    fill={isWedding ? '#232838' : '#6E5246'}
                  />
                  <rect x="5" y="22" width="3" height="1" fill={outline} />
                  <rect x="13" y="23" width="3" height="1" fill={outline} />
                </>
              ) : (
                <>
                  <rect
                    x="6"
                    y="20"
                    width="3"
                    height={isWalk && stepFrame === 1 ? 4 : 5}
                    fill={isWedding ? '#232838' : '#6E5246'}
                  />
                  <rect
                    x="11"
                    y="20"
                    width="3"
                    height={isWalk && stepFrame === 0 ? 4 : 5}
                    fill={isWedding ? '#232838' : '#6E5246'}
                  />
                  <rect
                    x="5"
                    y={isWalk && stepFrame === 1 ? 24 : 25}
                    width="4"
                    height="1"
                    fill={outline}
                  />
                  <rect
                    x="11"
                    y={isWalk && stepFrame === 0 ? 24 : 25}
                    width="4"
                    height="1"
                    fill={outline}
                  />
                </>
              )}
            </>
          )}
        </g>
      </svg>
    </div>
  );
};

/* =================== PIXEL ICONS & DECORATIONS =================== */

export const PixelHeart: React.FC<{
  size?: number;
  variant?: 'pink' | 'empty' | 'gold' | 'red';
  className?: string;
}> = ({ size = 24, variant = 'pink', className = '' }) => {
  const fillMap = {
    pink: { main: '#F26A8D', light: '#FBB1C6', dark: '#C94469' },
    red: { main: '#E64860', light: '#FF9EAA', dark: '#A62B43' },
    gold: { main: '#F5B841', light: '#FFF0A5', dark: '#C4811D' },
    empty: { main: '#D7C5B8', light: '#EFE3D8', dark: '#A89485' },
  }[variant];

  return (
    <svg
      width={size}
      height={Math.round(size * 0.92)}
      viewBox="0 0 13 12"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Outline */}
      <rect x="2" y="0" width="3" height="1" fill="#3D2B24" />
      <rect x="8" y="0" width="3" height="1" fill="#3D2B24" />
      <rect x="1" y="1" width="1" height="1" fill="#3D2B24" />
      <rect x="5" y="1" width="1" height="1" fill="#3D2B24" />
      <rect x="7" y="1" width="1" height="1" fill="#3D2B24" />
      <rect x="11" y="1" width="1" height="1" fill="#3D2B24" />
      <rect x="0" y="2" width="1" height="4" fill="#3D2B24" />
      <rect x="6" y="2" width="1" height="1" fill="#3D2B24" />
      <rect x="12" y="2" width="1" height="4" fill="#3D2B24" />
      <rect x="1" y="6" width="1" height="1" fill="#3D2B24" />
      <rect x="11" y="6" width="1" height="1" fill="#3D2B24" />
      <rect x="2" y="7" width="1" height="1" fill="#3D2B24" />
      <rect x="10" y="7" width="1" height="1" fill="#3D2B24" />
      <rect x="3" y="8" width="1" height="1" fill="#3D2B24" />
      <rect x="9" y="8" width="1" height="1" fill="#3D2B24" />
      <rect x="4" y="9" width="1" height="1" fill="#3D2B24" />
      <rect x="8" y="9" width="1" height="1" fill="#3D2B24" />
      <rect x="5" y="10" width="3" height="1" fill="#3D2B24" />
      <rect x="6" y="11" width="1" height="1" fill="#3D2B24" />

      {/* Main Fill */}
      <rect x="2" y="1" width="3" height="1" fill={fillMap.main} />
      <rect x="8" y="1" width="3" height="1" fill={fillMap.main} />
      <rect x="1" y="2" width="5" height="4" fill={fillMap.main} />
      <rect x="7" y="2" width="5" height="4" fill={fillMap.main} />
      <rect x="6" y="3" width="1" height="3" fill={fillMap.main} />
      <rect x="2" y="6" width="9" height="1" fill={fillMap.main} />
      <rect x="3" y="7" width="7" height="1" fill={fillMap.main} />
      <rect x="4" y="8" width="5" height="1" fill={fillMap.main} />
      <rect x="5" y="9" width="3" height="1" fill={fillMap.main} />

      {/* Specular pixel highlight & shade */}
      <rect x="2" y="2" width="2" height="1" fill={fillMap.light} />
      <rect x="2" y="3" width="1" height="1" fill={fillMap.light} />
      <rect x="9" y="6" width="2" height="1" fill={fillMap.dark} />
      <rect x="8" y="7" width="2" height="1" fill={fillMap.dark} />
      <rect x="7" y="8" width="2" height="1" fill={fillMap.dark} />
    </svg>
  );
};

export const PixelRingBox: React.FC<{ size?: number; className?: string }> = ({
  size = 56,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Sparkles */}
    <rect x="7" y="0" width="2" height="1" fill="#FFF4B8" />
    <rect x="3" y="2" width="1" height="1" fill="#FFFFFF" />
    <rect x="12" y="2" width="1" height="1" fill="#FFFFFF" />
    {/* Diamond */}
    <rect x="6" y="3" width="4" height="1" fill="#9ECAE8" />
    <rect x="5" y="4" width="6" height="2" fill="#E6F7FF" />
    <rect x="7" y="4" width="2" height="1" fill="#FFFFFF" />
    {/* Gold Band */}
    <rect x="5" y="6" width="1" height="3" fill="#F5B841" />
    <rect x="10" y="6" width="1" height="3" fill="#F5B841" />
    <rect x="6" y="8" width="4" height="1" fill="#F5B841" />
    {/* Velvet Box */}
    <rect x="2" y="8" width="12" height="6" fill="#9E2A4B" />
    <rect x="3" y="9" width="10" height="1" fill="#D96B8A" />
    <rect x="2" y="13" width="12" height="1" fill="#5A182B" />
    <rect x="7" y="10" width="2" height="1" fill="#FFE885" />
    {/* Outline */}
    <rect x="1" y="8" width="1" height="6" fill="#3D2B24" />
    <rect x="14" y="8" width="1" height="6" fill="#3D2B24" />
    <rect x="2" y="14" width="12" height="1" fill="#3D2B24" />
  </svg>
);

export const PixelFlower: React.FC<{
  size?: number;
  petalColor?: string;
  centerColor?: string;
  className?: string;
}> = ({
  size = 24,
  petalColor = '#F7B2C4',
  centerColor = '#FFE28A',
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 11 11"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="4" y="1" width="3" height="2" fill={petalColor} />
    <rect x="4" y="8" width="3" height="2" fill={petalColor} />
    <rect x="1" y="4" width="2" height="3" fill={petalColor} />
    <rect x="8" y="4" width="2" height="3" fill={petalColor} />
    <rect x="3" y="3" width="5" height="5" fill={petalColor} />
    <rect x="4" y="4" width="3" height="3" fill={centerColor} />
    <rect x="5" y="5" width="1" height="1" fill="#F6A97A" />
  </svg>
);

export const PixelStar: React.FC<{
  size?: number;
  color?: string;
  className?: string;
}> = ({ size = 16, color = '#FFF4B8', className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 9 9"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="4" y="0" width="1" height="9" fill={color} />
    <rect x="0" y="4" width="9" height="1" fill={color} />
    <rect x="3" y="3" width="3" height="3" fill={color} />
    <rect x="4" y="4" width="1" height="1" fill="#FFFFFF" />
  </svg>
);

export const PixelBird: React.FC<{ size?: number; className?: string }> = ({
  size = 26,
  className = '',
}) => (
  <svg
    width={size}
    height={Math.round(size * 0.6)}
    viewBox="0 0 12 7"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="1" y="1" width="3" height="1" fill="#3D2B24" />
    <rect x="4" y="2" width="2" height="1" fill="#3D2B24" />
    <rect x="6" y="3" width="2" height="1" fill="#3D2B24" />
    <rect x="8" y="2" width="2" height="1" fill="#3D2B24" />
    <rect x="10" y="1" width="2" height="1" fill="#3D2B24" />
    <rect x="5" y="3" width="3" height="2" fill="#FFF8EE" />
  </svg>
);

export const PixelCornerOrnament: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}> = ({ position, className = '' }) => {
  const transformMap = {
    tl: '',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };

  return (
    <svg
      width={28}
      height={28}
      viewBox="0 0 14 14"
      shapeRendering="crispEdges"
      style={{ transform: transformMap[position] }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Vine & Corner */}
      <rect x="0" y="0" width="12" height="2" fill="#3D2B24" />
      <rect x="0" y="0" width="2" height="12" fill="#3D2B24" />
      <rect x="2" y="2" width="8" height="1" fill="#9DC09A" />
      <rect x="2" y="2" width="1" height="8" fill="#9DC09A" />
      {/* Corner Blossom */}
      <rect x="3" y="3" width="4" height="4" fill="#F7B2C4" />
      <rect x="4" y="4" width="2" height="2" fill="#FFE28A" />
      <rect x="8" y="3" width="2" height="2" fill="#9DC09A" />
      <rect x="3" y="8" width="2" height="2" fill="#9DC09A" />
    </svg>
  );
};

export const PixelQrPlaceholder: React.FC<{ label: string }> = ({ label }) => {
  const { t } = useTranslation();
  // Deterministic crisp pixel QR pattern
  const pattern = [
    '11111110101001111111',
    '10000010010101000001',
    '10111010110001011101',
    '10111010001101011101',
    '10111010101001011101',
    '10000010010101000001',
    '11111110101011111111',
    '00000000110000000000',
    '10110111001110110101',
    '01001000110001001010',
    '11011011001101101100',
    '00100100110010010011',
    '00000000101101001101',
    '11111110010010110010',
    '10000010101101001011',
    '10111010011010101100',
    '10111010100101010011',
    '10111010110010110101',
    '10000010001101001010',
    '11111110110101110110',
  ];

  return (
    <div className="inline-flex flex-col items-center gap-3 p-4 bg-[#FFF8EE] border-[3px] border-[#3D2B24] shadow-[0_4px_0_0_rgba(61,43,36,0.25)]">
      <div className="relative p-2 bg-white border-2 border-[#3D2B24]">
        <svg
          width="148"
          height="148"
          viewBox="0 0 20 20"
          shapeRendering="crispEdges"
          role="img"
          aria-label={`${t.gift.qrAriaPrefix} ${label}`}
        >
          <rect width="20" height="20" fill="#FFFFFF" />
          {pattern.map((row, y) =>
            row.split('').map((cell, x) =>
              cell === '1' ? (
                <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#3D2B24" />
              ) : null
            )
          )}
          {/* Center pixel heart crest */}
          <rect x="8" y="8" width="4" height="4" fill="#FFF8EE" />
          <rect x="9" y="9" width="2" height="2" fill="#F26A8D" />
        </svg>
      </div>
      <span className="font-pixel text-[9px] text-[#3D2B24] text-center tracking-wide">
        {label}
      </span>
      <span className="text-xs text-[#6E5246] text-center">
        {t.gift.qrHelper}
      </span>
    </div>
  );
};

/* =================== AMBIENT ENVIRONMENT PIXEL ELEMENTS =================== */

export const PixelCloud: React.FC<{
  size?: number;
  tint?: string;
  shade?: string;
  className?: string;
}> = ({
  size = 86,
  tint = '#FFF8EE',
  shade = '#F3D9E2',
  className = '',
}) => (
  <svg
    width={size}
    height={Math.round(size * 0.45)}
    viewBox="0 0 24 11"
    shapeRendering="crispEdges"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <rect x="7" y="1" width="7" height="2" fill={tint} />
    <rect x="4" y="3" width="14" height="3" fill={tint} />
    <rect x="1" y="5" width="22" height="4" fill={tint} />
    <rect x="2" y="8" width="20" height="2" fill={shade} />
    <rect x="5" y="9" width="14" height="1" fill={shade} />
  </svg>
);

export const PixelWildflowerCluster: React.FC<{
  size?: number;
  petalPrimary?: string;
  petalSecondary?: string;
  className?: string;
}> = ({
  size = 72,
  petalPrimary = '#F7B2C4',
  petalSecondary = '#FFE28A',
  className = '',
}) => (
  <svg
    width={size}
    height={Math.round(size * 0.6)}
    viewBox="0 0 24 14"
    shapeRendering="crispEdges"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    {/* Grass blades */}
    <rect x="2" y="9" width="2" height="5" fill="#5D8759" />
    <rect x="5" y="7" width="2" height="7" fill="#77A373" />
    <rect x="9" y="8" width="2" height="6" fill="#5D8759" />
    <rect x="13" y="6" width="2" height="8" fill="#77A373" />
    <rect x="17" y="8" width="2" height="6" fill="#5D8759" />
    <rect x="20" y="9" width="2" height="5" fill="#77A373" />
    <rect x="1" y="12" width="22" height="2" fill="#3D5E3A" />
    {/* Blossoms */}
    <rect x="4" y="4" width="4" height="3" fill={petalPrimary} />
    <rect x="5" y="5" width="2" height="1" fill="#FFF8EE" />
    <rect x="12" y="3" width="4" height="3" fill={petalSecondary} />
    <rect x="13" y="4" width="2" height="1" fill="#FFF8EE" />
    <rect x="17" y="5" width="3" height="3" fill={petalPrimary} />
    <rect x="18" y="6" width="1" height="1" fill="#FFE28A" />
  </svg>
);

