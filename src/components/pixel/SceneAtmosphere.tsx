'use client';

import React from 'react';
import {
  PixelBird,
  PixelCloud,
  PixelHeart,
  PixelStar,
  PixelWildflowerCluster,
} from './PixelSprites';

export type SceneTheme = 'level0' | 'level1' | 'level2' | 'level3' | 'level4' | 'final';

interface SceneAtmosphereProps {
  scene: SceneTheme;
}

const STARS_LAYOUT = [
  { left: '10%', top: '12%', delay: '0.2s', size: 11 },
  { left: '24%', top: '8%', delay: '1.1s', size: 13 },
  { left: '42%', top: '14%', delay: '0.6s', size: 9 },
  { left: '61%', top: '9%', delay: '1.5s', size: 12 },
  { left: '78%', top: '15%', delay: '0.4s', size: 11 },
  { left: '89%', top: '10%', delay: '1.9s', size: 10 },
];

const FIREFLIES_LAYOUT = [
  { left: '11%', top: '42%', delay: '0.1s', size: 6 },
  { left: '24%', top: '60%', delay: '1.3s', size: 5 },
  { left: '39%', top: '48%', delay: '2.2s', size: 6 },
  { left: '57%', top: '38%', delay: '0.7s', size: 5 },
  { left: '72%', top: '56%', delay: '1.8s', size: 7 },
  { left: '86%', top: '46%', delay: '2.9s', size: 5 },
];

const PETALS_LAYOUT = [
  { left: '8%', delay: '0s', duration: '6.6s', color: '#F7B2C4' },
  { left: '21%', delay: '1.4s', duration: '7.5s', color: '#FFD1DF' },
  { left: '36%', delay: '0.5s', duration: '6.3s', color: '#F7B2C4' },
  { left: '53%', delay: '2.1s', duration: '7.2s', color: '#FFF0F5' },
  { left: '68%', delay: '0.9s', duration: '6.8s', color: '#F7B2C4' },
  { left: '82%', delay: '2.7s', duration: '7.6s', color: '#FFD1DF' },
  { left: '93%', delay: '1.6s', duration: '6.9s', color: '#F7B2C4' },
];

/**
 * Multi-layer atmospheric depth overlay tailored uniquely per RPG scene.
 * Pure compositor-only CSS transforms + lightweight inline pixel SVGs.
 */
export const SceneAtmosphere: React.FC<SceneAtmosphereProps> = ({ scene }) => {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* ================= LAYER 1: ATMOSPHERIC LIGHTING GLOW ================= */}
      {(scene === 'level0' || scene === 'final') && (
        <div
          className="absolute left-1/2 top-[28%] -translate-x-1/2 w-[520px] h-[280px] rounded-full animate-golden-halo"
          style={{
            background:
              'radial-gradient(circle, rgba(255,214,165,0.28) 0%, rgba(247,178,196,0.12) 48%, transparent 72%)',
          }}
        />
      )}

      {scene === 'level2' && (
        <>
          {/* Warm streetlamp & cafe window golden aura */}
          <div
            className="absolute left-[74%] top-[36%] -translate-x-1/2 w-[220px] h-[220px] rounded-full animate-golden-halo"
            style={{
              background:
                'radial-gradient(circle, rgba(255,224,130,0.34) 0%, rgba(246,169,122,0.12) 52%, transparent 74%)',
            }}
          />
          <div
            className="absolute left-[22%] top-[56%] -translate-x-1/2 w-[240px] h-[180px] rounded-full opacity-55"
            style={{
              background:
                'radial-gradient(circle, rgba(255,208,138,0.26) 0%, transparent 70%)',
            }}
          />
        </>
      )}

      {scene === 'level3' && (
        /* Starlit moonbeam + gazebo fairy-light glow */
        <div
          className="absolute left-1/2 top-[44%] -translate-x-1/2 w-[380px] h-[340px] rounded-full animate-golden-halo"
          style={{
            background:
              'radial-gradient(circle, rgba(255,232,148,0.22) 0%, rgba(200,182,226,0.14) 50%, transparent 74%)',
          }}
        />
      )}

      {scene === 'level4' && (
        /* Warm romantic wedding arch sunset halo */
        <div
          className="absolute left-1/2 top-[42%] -translate-x-1/2 w-[480px] h-[360px] rounded-full animate-golden-halo"
          style={{
            background:
              'radial-gradient(circle, rgba(255,232,168,0.32) 0%, rgba(247,178,196,0.18) 52%, transparent 74%)',
          }}
        />
      )}

      {/* ================= LAYER 2: MOVING PIXEL CLOUDS ================= */}
      {(scene === 'level0' || scene === 'level1' || scene === 'level4') && (
        <div className="absolute inset-x-0 top-[7%] h-28 overflow-hidden opacity-70">
          <div className="animate-cloud" style={{ animationDuration: '52s' }}>
            <PixelCloud
              size={94}
              tint={scene === 'level1' ? '#FFFFFF' : '#FFE8D6'}
              shade={scene === 'level1' ? '#D6EBFA' : '#F3B8C8'}
            />
          </div>
          <div
            className="animate-cloud mt-2"
            style={{ animationDuration: '68s', animationDelay: '-22s' }}
          >
            <PixelCloud
              size={72}
              tint={scene === 'level1' ? '#FFF8EE' : '#FFD9C7'}
              shade={scene === 'level1' ? '#C7E2F7' : '#DFB2D8'}
            />
          </div>
        </div>
      )}

      {/* ================= LAYER 3: FLYING PIXEL BIRDS (LEVEL 1) ================= */}
      {scene === 'level1' && (
        <div className="absolute top-[16%] left-0 right-0 overflow-hidden">
          <div className="animate-bird inline-flex items-center gap-6">
            <PixelBird size={26} />
            <PixelBird size={20} className="mt-4" />
            <PixelBird size={18} className="-mt-2" />
          </div>
        </div>
      )}

      {/* ================= LAYER 4: TWINKLING STARS ================= */}
      {(scene === 'level0' || scene === 'level3' || scene === 'final') && (
        <div className="absolute inset-0">
          {STARS_LAYOUT.map((star, idx) => (
            <span
              key={idx}
              className="absolute animate-sparkle"
              style={{ left: star.left, top: star.top, animationDelay: star.delay }}
            >
              <PixelStar
                size={scene === 'level3' ? star.size + 2 : star.size}
                color={scene === 'level3' ? '#FFF4B8' : '#FFF8EE'}
              />
            </span>
          ))}
        </div>
      )}

      {/* ================= LAYER 5: FALLING PETALS (LEVEL 1 & 4) ================= */}
      {(scene === 'level1' || scene === 'level4') && (
        <div className="absolute inset-0">
          {PETALS_LAYOUT.map((petal, idx) => (
            <span
              key={idx}
              className="absolute top-0 w-2.5 h-2 border border-[#D96B8A]/35 animate-petal"
              style={{
                left: petal.left,
                backgroundColor: petal.color,
                animationDelay: petal.delay,
                animationDuration: petal.duration,
              }}
            />
          ))}
        </div>
      )}

      {/* ================= LAYER 6: FIREFLIES & GOLDEN DUST MOTES ================= */}
      {(scene === 'level0' || scene === 'level2' || scene === 'level3' || scene === 'final') && (
        <div className="absolute inset-0">
          {FIREFLIES_LAYOUT.map((ff, idx) => (
            <span
              key={idx}
              className="absolute animate-firefly"
              style={{
                left: ff.left,
                top: ff.top,
                width: `${ff.size}px`,
                height: `${ff.size}px`,
                backgroundColor: scene === 'level2' ? '#FFD580' : '#FFE885',
                boxShadow:
                  scene === 'level3'
                    ? '0 0 12px 3px rgba(255,232,133,0.85)'
                    : '0 0 8px 2px rgba(255,232,133,0.65)',
                animationDelay: ff.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* ================= LAYER 7: FLOATING GLOWING HEARTS (LEVEL 4) ================= */}
      {scene === 'level4' && (
        <div className="absolute inset-0">
          {[14, 28, 46, 68, 84].map((leftPct, idx) => (
            <span
              key={idx}
              className="absolute animate-pixel-float opacity-85"
              style={{
                left: `${leftPct}%`,
                bottom: `${28 + (idx % 3) * 11}%`,
                animationDelay: `${idx * 0.45}s`,
              }}
            >
              <PixelHeart
                size={idx % 2 === 0 ? 18 : 14}
                variant={idx % 2 === 0 ? 'pink' : 'gold'}
              />
            </span>
          ))}
        </div>
      )}

      {/* ================= LAYER 8: FOREGROUND SWAYING BOTANICAL DEPTH ================= */}
      {(scene === 'level0' ||
        scene === 'level1' ||
        scene === 'level3' ||
        scene === 'level4' ||
        scene === 'final') && (
        <>
          <div className="hidden sm:block absolute bottom-0 left-3 animate-pixel-sway opacity-90">
            <PixelWildflowerCluster
              size={84}
              petalPrimary={scene === 'level3' ? '#C8B6E2' : '#F7B2C4'}
              petalSecondary={scene === 'level3' ? '#9ECAE8' : '#FFE28A'}
            />
          </div>
          <div
            className="hidden sm:block absolute bottom-0 right-3 animate-pixel-sway opacity-90"
            style={{ animationDelay: '1.1s' }}
          >
            <PixelWildflowerCluster
              size={84}
              petalPrimary={scene === 'level3' ? '#9ECAE8' : '#F6A97A'}
              petalSecondary="#F7B2C4"
            />
          </div>
        </>
      )}
    </div>
  );
};
