'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { weddingConfig } from '../../config/weddingConfig';
import { LevelId } from '../../game/useGameState';
import { useTranslation } from '../../i18n';
import {
  PixelCharacter,
  PixelCornerOrnament,
  PixelHeart,
  PixelRingBox,
  PixelStar,
} from '../pixel/PixelSprites';
import { FloatingLovePopup, PixelBackdrop, PixelButton } from '../pixel/PixelUI';
import { SceneAtmosphere, SceneTheme } from '../pixel/SceneAtmosphere';
import { CollectibleHeart } from './CollectibleHeart';
import { DialogueBox, DialogueLine } from './DialogueBox';
import { LevelComplete } from './LevelComplete';

interface GameWorldProps {
  level: Exclude<LevelId, 0>;
  introPending: boolean;
  onFinishIntro: () => void;
  collectedHearts: string[];
  onCollectHeart: (heartId: string) => void;
  onMarkProposalAccepted: () => void;
  onCompleteLevel: (level: LevelId) => void;
  onAdvanceLevel: (nextLevel: LevelId) => void;
  onRevealInvitation: () => void;
}

type DateHotspotId = 'cafe' | 'flowers' | 'lamp';

interface DateHotspotLayout {
  id: DateHotspotId;
  xPercent: number;
  yPercent: number;
  walkPos: number;
}

const DATE_HOTSPOT_LAYOUT: DateHotspotLayout[] = [
  { id: 'cafe', xPercent: 21, yPercent: 50, walkPos: 23 },
  { id: 'flowers', xPercent: 52, yPercent: 53, walkPos: 50 },
  { id: 'lamp', xPercent: 75, yPercent: 46, walkPos: 69 },
];

export const GameWorld: React.FC<GameWorldProps> = ({
  level,
  introPending,
  onFinishIntro,
  collectedHearts,
  onCollectHeart,
  onMarkProposalAccepted,
  onCompleteLevel,
  onAdvanceLevel,
  onRevealInvitation,
}) => {
  const { t, l } = useTranslation();

  const [introIndex, setIntroIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [showCompleteModal, setShowCompleteModal] = useState(false);

  // Level 2 interactive date memories
  const [visitedSpots, setVisitedSpots] = useState<DateHotspotId[]>([]);
  const [activeMemoryId, setActiveMemoryId] = useState<DateHotspotId | null>(null);
  const [coupleWalkX, setCoupleWalkX] = useState(34);
  const [isWalking, setIsWalking] = useState(false);

  // Level 3 proposal cinematic state
  const [proposalLoveBurst, setProposalLoveBurst] = useState(false);

  // Level 4 Wedding Day Finale 5-beat cinematic sequence:
  // 0: Bride & Groom start on opposite sides of the aisle
  // 1: Bride & Groom walk toward each other to the floral wedding arch
  // 2: Standing together under the arch -> glowing pixel heart bloom + title reveal
  // 3: Couple names & "ARE GETTING MARRIED!" + sparkle fanfare
  // 4: Gradual Pixel Invitation Card reveal with OPEN WEDDING INVITATION button
  const [finaleStep, setFinaleStep] = useState(0);

  useEffect(() => {
    setIntroIndex(0);
    setDialogueIndex(0);
    setShowCompleteModal(false);
    setVisitedSpots([]);
    setActiveMemoryId(null);
    setCoupleWalkX(34);
    setIsWalking(false);
    setProposalLoveBurst(false);
    setFinaleStep(0);
  }, [level]);

  // Orchestrate the 5-beat Wedding Day Finale cinematic
  useEffect(() => {
    if (level !== 4) return;
    const t1 = window.setTimeout(() => setFinaleStep(1), 350);
    const t2 = window.setTimeout(() => {
      setFinaleStep(2);
      soundEngine.playSparkle();
    }, 1550);
    const t3 = window.setTimeout(() => setFinaleStep(3), 2450);
    const t4 = window.setTimeout(() => {
      setFinaleStep(4);
      onCompleteLevel(4);
    }, 3350);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [level, onCompleteLevel]);

  // Trigger sparkle SFX & +999 LOVE burst when reaching Proposal YES!
  useEffect(() => {
    if (level === 3 && dialogueIndex === 2) {
      soundEngine.playSparkle();
    }
    if (level === 3 && dialogueIndex === 3) {
      soundEngine.playCelebration();
      setProposalLoveBurst(true);
      onMarkProposalAccepted();
    }
  }, [level, dialogueIndex, onMarkProposalAccepted]);

  const introLines: DialogueLine[] = useMemo(
    () =>
      t.story.intro.map((text) => ({
        speaker: t.dialogue.narrator,
        speakerRole: 'narrator',
        text,
      })),
    [t]
  );

  const level1Lines: DialogueLine[] = useMemo(
    () => [
      {
        speaker: t.dialogue.narrator,
        speakerRole: 'narrator',
        text: t.story.level1.lines[0],
      },
      {
        speaker: weddingConfig.couple.brideShort,
        speakerRole: 'bride',
        text: t.story.level1.lines[1],
      },
      {
        speaker: weddingConfig.couple.groomShort,
        speakerRole: 'groom',
        text: t.story.level1.lines[2],
      },
    ],
    [t]
  );

  const level2StoryLines: DialogueLine[] = useMemo(
    () => [
      {
        speaker: weddingConfig.couple.groomShort,
        speakerRole: 'groom',
        text: t.story.level2.lines[0],
      },
      {
        speaker: weddingConfig.couple.brideShort,
        speakerRole: 'bride',
        text: t.story.level2.lines[1],
      },
    ],
    [t]
  );

  const level3Lines: DialogueLine[] = useMemo(
    () => [
      {
        speaker: t.dialogue.narrator,
        speakerRole: 'narrator',
        text: t.story.level3.lines[0],
      },
      {
        speaker: t.dialogue.narrator,
        speakerRole: 'narrator',
        text: t.story.level3.lines[1],
      },
      {
        speaker: weddingConfig.couple.groomShort,
        speakerRole: 'groom',
        text: t.story.level3.lines[2],
      },
      {
        speaker: weddingConfig.couple.brideShort,
        speakerRole: 'bride',
        text: t.story.level3.lines[3],
      },
    ],
    [t]
  );

  const levelMeta = useMemo(() => {
    switch (level) {
      case 1:
        return {
          scene: 'level1' as SceneTheme,
          heading: t.story.level1.heading,
          date: l(weddingConfig.dates.meetingDate),
          bg: weddingConfig.backgrounds.level1,
          bgAlt: t.story.level1.bgAlt,
          fallback: 'linear-gradient(180deg, #9ECAE8 0%, #F7B2C4 45%, #9DC09A 100%)',
          heartId: 'heart-level-1',
        };
      case 2:
        return {
          scene: 'level2' as SceneTheme,
          heading: t.story.level2.heading,
          date: l(weddingConfig.dates.firstDate),
          bg: weddingConfig.backgrounds.level2,
          bgAlt: t.story.level2.bgAlt,
          fallback: 'linear-gradient(180deg, #F6A97A 0%, #C8B6E2 45%, #3D2B24 100%)',
          heartId: 'heart-level-2',
        };
      case 3:
        return {
          scene: 'level3' as SceneTheme,
          heading: t.story.level3.heading,
          date: l(weddingConfig.dates.proposalDate),
          bg: weddingConfig.backgrounds.level3,
          bgAlt: t.story.level3.bgAlt,
          fallback: 'linear-gradient(180deg, #1E173B 0%, #4E377A 55%, #2B1E1B 100%)',
          heartId: 'heart-level-3',
        };
      case 4:
        return {
          scene: 'level4' as SceneTheme,
          heading: t.story.level4.heading,
          date: l(weddingConfig.dates.weddingDateDisplay),
          bg: weddingConfig.backgrounds.level4,
          bgAlt: t.story.level4.bgAlt,
          fallback: 'linear-gradient(180deg, #F7B2C4 0%, #FFF8EE 50%, #9DC09A 100%)',
          heartId: 'heart-level-4',
        };
    }
  }, [level, t, l]);

  const heartCollected = collectedHearts.includes(levelMeta.heartId);

  const handleAdvanceIntro = () => {
    if (introIndex < introLines.length - 1) {
      setIntroIndex((i) => i + 1);
    } else {
      onFinishIntro();
    }
  };

  const handleAdvanceDialogue = () => {
    if (level === 2 && activeMemoryId) {
      setActiveMemoryId(null);
      return;
    }

    const lines =
      level === 1 ? level1Lines : level === 2 ? level2StoryLines : level3Lines;

    if (dialogueIndex < lines.length - 1) {
      setDialogueIndex((prev) => prev + 1);
    } else {
      onCompleteLevel(level);
      setShowCompleteModal(true);
    }
  };

  const handleSkipDialogue = () => {
    setActiveMemoryId(null);
    if (level === 3) {
      setDialogueIndex(3);
      onMarkProposalAccepted();
    }
    onCompleteLevel(level);
    setShowCompleteModal(true);
  };

  const handleHotspotClick = (spot: DateHotspotLayout) => {
    soundEngine.playClick();
    setIsWalking(true);
    setCoupleWalkX(spot.walkPos);
    setActiveMemoryId(spot.id);
    setVisitedSpots((prev) => (prev.includes(spot.id) ? prev : [...prev, spot.id]));
    window.setTimeout(() => setIsWalking(false), 750);
  };

  // Level 1 character positions
  const level1BrideLeft = dialogueIndex === 0 ? 20 : dialogueIndex === 1 ? 35 : 41;
  const level1GroomLeft = dialogueIndex === 0 ? 80 : dialogueIndex === 1 ? 65 : 59;

  // Level 3 groom walking & kneeling
  const level3GroomLeft = dialogueIndex === 0 ? 24 : dialogueIndex === 1 ? 36 : 41;
  const level3Kneeling = dialogueIndex >= 2;

  // Level 4 Wedding Finale: bride & groom walk toward each other under the arch
  const level4Walking = finaleStep === 1;
  const level4BrideLeft = finaleStep === 0 ? 22 : 43;
  const level4GroomLeft = finaleStep === 0 ? 78 : 57;

  const activeMemoryInfo = activeMemoryId
    ? t.story.level2.hotspots[activeMemoryId]
    : null;

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-16">
      {/* Level Pixel-Art Scene Backdrop */}
      <PixelBackdrop
        src={levelMeta.bg}
        alt={levelMeta.bgAlt}
        fallbackGradient={levelMeta.fallback}
      />

      {/* Subtle top & bottom gradient scrim for legible HUD + dialogue */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#231917]/45 via-transparent to-[#231917]/58 pointer-events-none"
        aria-hidden="true"
      />

      {/* Multi-Layer Scene Depth & Ambient Animations */}
      <SceneAtmosphere scene={levelMeta.scene} />

      {/* ================= TOP CHAPTER PLAQUE ================= */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-3 sm:px-4 pt-3 flex items-start justify-between gap-3">
        <div className="inline-flex flex-col gap-0.5 sm:gap-1 px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#231917]/84 border-2 border-[#FFF8EE] shadow-[0_4px_0_0_rgba(35,25,23,0.65)]">
          <span className="font-pixel text-[9px] sm:text-[10px] text-[#F7B2C4] tracking-wider">
            {levelMeta.heading}
          </span>
          <span className="font-story text-xs sm:text-sm text-[#FFF8EE]">
            {levelMeta.date}
          </span>
        </div>

        {/* Level 2 Discovery Counter */}
        {level === 2 && !introPending && (
          <div className="px-3 sm:px-3.5 py-2 bg-[#231917]/84 border-2 border-[#F6A97A] text-[#FFF8EE] shrink-0">
            <span className="font-pixel text-[8px] sm:text-[9px] tabular-nums">
              {t.story.level2.memoriesCounter}: {visitedSpots.length}/{DATE_HOTSPOT_LAYOUT.length}
            </span>
          </div>
        )}
      </div>

      {/* ================= INTERACTIVE GAME STAGE ================= */}
      <div className="relative z-10 flex-1 w-full max-w-[1160px] mx-auto min-h-[300px] sm:min-h-[400px]">
        {/* ---------- LEVEL 1 STAGE: SPRING PARK ---------- */}
        {level === 1 && !introPending && (
          <>
            <div className="absolute right-[8%] sm:right-[14%] top-[16%] z-20">
              <CollectibleHeart
                heartId={levelMeta.heartId}
                collected={heartCollected}
                onCollect={onCollectHeart}
                label={t.collectible.level1Aria}
              />
            </div>

            {dialogueIndex < level1Lines.length - 1 && (
              <button
                type="button"
                onClick={handleAdvanceDialogue}
                aria-label={t.story.level1.meetAria}
                className="absolute left-1/2 bottom-[28%] -translate-x-1/2 z-20 flex flex-col items-center gap-1 min-w-[44px] min-h-[44px] cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#FFF8EE]"
              >
                <span className="animate-pixel-float group-hover:scale-125 transition-transform">
                  <PixelHeart size={28} variant="pink" />
                </span>
                <span className="px-2 py-0.5 bg-[#FFF8EE] border-2 border-[#3D2B24] font-pixel text-[7px] sm:text-[8px] text-[#3D2B24] whitespace-nowrap">
                  {t.story.level1.meetAction}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={handleAdvanceDialogue}
              aria-label={t.story.level1.interactBrideAria}
              style={{ left: `${level1BrideLeft}%` }}
              className="absolute bottom-[9%] -translate-x-1/2 transition-[left] duration-700 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFF8EE]"
            >
              <PixelCharacter
                role="bride"
                outfit="casual"
                pose={dialogueIndex === 1 ? 'walk' : dialogueIndex === 2 ? 'wave' : 'idle'}
                facing="right"
                blushing={dialogueIndex >= 1}
                emote={dialogueIndex === 1 ? 'exclamation' : dialogueIndex === 2 ? 'heart' : null}
                size={80}
                className="sm:scale-115"
              />
            </button>

            <button
              type="button"
              onClick={handleAdvanceDialogue}
              aria-label={t.story.level1.interactGroomAria}
              style={{ left: `${level1GroomLeft}%` }}
              className="absolute bottom-[9%] -translate-x-1/2 transition-[left] duration-700 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFF8EE]"
            >
              <PixelCharacter
                role="groom"
                outfit="casual"
                pose={dialogueIndex === 1 ? 'walk' : dialogueIndex === 2 ? 'wave' : 'idle'}
                facing="left"
                blushing={dialogueIndex >= 1}
                emote={dialogueIndex === 2 ? 'sparkle' : null}
                size={80}
                className="sm:scale-115"
              />
            </button>
          </>
        )}

        {/* ---------- LEVEL 2 STAGE: GOLDEN HOUR TOWN ---------- */}
        {level === 2 && (
          <>
            {DATE_HOTSPOT_LAYOUT.map((spot) => {
              const isVisited = visitedSpots.includes(spot.id);
              const spotCopy = t.story.level2.hotspots[spot.id];
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleHotspotClick(spot)}
                  style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1 cursor-pointer group min-w-[44px] min-h-[44px] focus-visible:outline-2 focus-visible:outline-[#FFF8EE]"
                >
                  <span
                    className={`px-2 sm:px-2.5 py-1.5 border-2 border-[#3D2B24] font-pixel text-[8px] sm:text-[9px] whitespace-nowrap shadow-[0_3px_0_0_#3D2B24] transition-transform group-hover:-translate-y-1 ${
                      isVisited
                        ? 'bg-[#9DC09A] text-[#3D2B24]'
                        : 'bg-[#FFF8EE] text-[#3D2B24] animate-pixel-bob'
                    }`}
                  >
                    {isVisited ? `✓ ${spotCopy.label}` : `★ ${spotCopy.label}`}
                  </span>
                </button>
              );
            })}

            <div className="absolute right-[7%] top-[14%] z-20">
              <CollectibleHeart
                heartId={levelMeta.heartId}
                collected={heartCollected}
                onCollect={onCollectHeart}
                label={t.collectible.level2Aria}
              />
            </div>

            <div
              style={{ left: `${coupleWalkX}%` }}
              className="absolute bottom-[7%] -translate-x-1/2 transition-[left] duration-700 ease-out flex items-end gap-2 sm:gap-3"
            >
              <PixelCharacter
                role="bride"
                outfit="casual"
                pose={isWalking ? 'walk' : 'idle'}
                facing="right"
                blushing
                emote={activeMemoryId ? 'heart' : null}
                size={76}
                className="sm:scale-115"
              />
              <PixelCharacter
                role="groom"
                outfit="casual"
                pose={isWalking ? 'walk' : 'idle'}
                facing="right"
                blushing
                emote={activeMemoryId ? 'sparkle' : null}
                size={76}
                className="sm:scale-115"
              />
            </div>
          </>
        )}

        {/* ---------- LEVEL 3 STAGE: THE PROPOSAL ---------- */}
        {level === 3 && (
          <>
            <div className="absolute left-[8%] top-[16%] z-20">
              <CollectibleHeart
                heartId={levelMeta.heartId}
                collected={heartCollected}
                onCollect={onCollectHeart}
                label={t.collectible.level3Aria}
              />
            </div>

            {dialogueIndex >= 2 && (
              <div className="absolute left-1/2 top-[18%] sm:top-[18%] -translate-x-1/2 z-20 flex flex-col items-center gap-2">
                {dialogueIndex === 3 ? (
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative animate-pixel-float">
                      <PixelHeart size={76} variant="pink" />
                      <PixelStar
                        size={18}
                        color="#FFF4B8"
                        className="absolute -top-2 -left-4 animate-sparkle"
                      />
                      <PixelStar
                        size={18}
                        color="#FFF4B8"
                        className="absolute -top-2 -right-4 animate-sparkle"
                      />
                    </div>
                    {proposalLoveBurst && (
                      <FloatingLovePopup
                        text={t.collectible.lovePlus999}
                        className="mt-1"
                      />
                    )}
                  </div>
                ) : (
                  <div className="relative animate-pixel-float p-3 bg-[#231917]/80 border-2 border-[#FFE885] shadow-[0_0_24px_rgba(255,232,133,0.35)]">
                    <PixelRingBox size={60} />
                    <PixelStar
                      size={14}
                      color="#FFF4B8"
                      className="absolute -top-2 -right-2 animate-sparkle"
                    />
                    <PixelStar
                      size={12}
                      color="#F7B2C4"
                      className="absolute -bottom-2 -left-2 animate-sparkle"
                    />
                  </div>
                )}
              </div>
            )}

            <div
              style={{ left: `${level3GroomLeft}%` }}
              className="absolute bottom-[9%] -translate-x-1/2 transition-[left] duration-700 ease-out"
            >
              <PixelCharacter
                role="groom"
                outfit="casual"
                pose={level3Kneeling ? 'kneel' : dialogueIndex === 1 ? 'walk' : 'idle'}
                facing="right"
                holdingRing={level3Kneeling}
                blushing
                emote={dialogueIndex === 2 ? 'sparkle' : dialogueIndex === 3 ? 'heart' : null}
                size={80}
                className="sm:scale-115"
              />
            </div>

            <div
              style={{ left: '61%' }}
              className="absolute bottom-[9%] -translate-x-1/2"
            >
              <PixelCharacter
                role="bride"
                outfit="casual"
                pose={dialogueIndex === 3 ? 'wave' : 'idle'}
                facing="left"
                blushing={dialogueIndex >= 2}
                emote={dialogueIndex === 2 ? 'exclamation' : dialogueIndex === 3 ? 'heart' : null}
                size={80}
                className="sm:scale-115"
              />
            </div>
          </>
        )}

        {/* ---------- LEVEL 4 STAGE: CINEMATIC WEDDING DAY FINALE ---------- */}
        {level === 4 && (
          <div className="relative h-full min-h-[460px] sm:min-h-[540px] flex flex-col items-center justify-between pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))] px-3 sm:px-4 gap-3">
            {/* Collectible Golden Wedding Heart */}
            <div className="absolute right-[6%] sm:right-[10%] top-[6%] z-30">
              <CollectibleHeart
                heartId={levelMeta.heartId}
                collected={heartCollected}
                onCollect={onCollectHeart}
                variant="gold"
                label={t.collectible.level4Aria}
              />
            </div>

            {/* Beat 2–3: Cinematic Announcement Plaque */}
            <div
              className={`mt-1 sm:mt-2 max-w-xl w-full text-center px-5 py-4 sm:px-8 sm:py-5 bg-[#231917]/82 border-[3px] border-[#FFF8EE] shadow-[0_6px_0_0_rgba(35,25,23,0.8)] transition-all duration-500 ${
                finaleStep >= 2
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-3 pointer-events-none'
              }`}
            >
              <p className="font-pixel text-[9px] sm:text-xs text-[#F7B2C4] tracking-widest">
                {t.story.level4.choseForever}
              </p>

              <h2
                className={`mt-2.5 font-pixel text-base sm:text-2xl text-[#FFF8EE] leading-relaxed text-balance transition-opacity duration-500 ${
                  finaleStep >= 3 ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {weddingConfig.couple.displayNames.toUpperCase()}
              </h2>

              <p
                className={`mt-1.5 font-pixel text-[11px] sm:text-sm text-[#FFE885] tracking-wider transition-opacity duration-500 ${
                  finaleStep >= 3 ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {t.story.level4.areGettingMarried}
              </p>
            </div>

            {/* Beat 1–3: Bride & Groom Walk Together & Stand Under the Floral Arch */}
            <div className="relative w-full max-w-md h-[168px] sm:h-[200px] my-auto">
              {/* Glowing Pixel Heart Burst Above the Couple (Beat 2+) */}
              {finaleStep >= 2 && (
                <div className="absolute left-1/2 top-0 -translate-x-1/2 z-20 flex flex-col items-center animate-emote-pop">
                  <div className="relative animate-pixel-float">
                    <PixelHeart size={42} variant="pink" />
                    <PixelStar
                      size={14}
                      color="#FFF4B8"
                      className="absolute -top-2 -left-4 animate-sparkle"
                    />
                    <PixelStar
                      size={14}
                      color="#FFF4B8"
                      className="absolute -top-2 -right-4 animate-sparkle"
                    />
                  </div>
                </div>
              )}

              {/* Bride walking from left to arch center */}
              <div
                style={{ left: `${level4BrideLeft}%` }}
                className="absolute bottom-0 -translate-x-1/2 transition-[left] duration-[1100ms] ease-out"
              >
                <PixelCharacter
                  role="bride"
                  outfit="wedding"
                  pose={level4Walking ? 'walk' : finaleStep >= 3 ? 'wave' : 'idle'}
                  facing="right"
                  holdingBouquet
                  blushing
                  size={84}
                  className="sm:scale-115"
                />
              </div>

              {/* Groom walking from right to arch center */}
              <div
                style={{ left: `${level4GroomLeft}%` }}
                className="absolute bottom-0 -translate-x-1/2 transition-[left] duration-[1100ms] ease-out"
              >
                <PixelCharacter
                  role="groom"
                  outfit="wedding"
                  pose={level4Walking ? 'walk' : 'idle'}
                  facing="left"
                  blushing
                  size={84}
                  className="sm:scale-115"
                />
              </div>
            </div>

            {/* Beat 4–5: Gradual Pixel Wedding Invitation Card Reveal */}
            {finaleStep >= 4 ? (
              <div className="w-full max-w-lg pixel-box relative px-5 py-5 sm:px-7 sm:py-6 text-center animate-invitation-unfurl">
                <PixelCornerOrnament position="tl" className="absolute top-2 left-2 scale-75" />
                <PixelCornerOrnament position="tr" className="absolute top-2 right-2 scale-75" />
                <PixelCornerOrnament position="bl" className="absolute bottom-2 left-2 scale-75" />
                <PixelCornerOrnament position="br" className="absolute bottom-2 right-2 scale-75" />

                <p className="font-pixel text-[9px] sm:text-[10px] text-[#C94469] tracking-widest">
                  {t.invitation.eyebrow}
                </p>

                <p className="mt-2 font-story text-sm sm:text-base text-[#3D2B24] font-semibold">
                  {l(weddingConfig.dates.weddingDateDisplay)} · {l(weddingConfig.venueSummary.venue)}
                </p>

                <div className="mt-4">
                  <PixelButton
                    variant="pink"
                    size="md"
                    onClick={onRevealInvitation}
                    className="w-full sm:w-auto"
                  >
                    <span>{t.story.level4.openInvitation}</span>
                    <PixelHeart size={15} variant="red" />
                  </PixelButton>
                </div>
              </div>
            ) : (
              /* Reserve height to avoid layout shift during beats 0-3 */
              <div className="h-[132px] w-full max-w-lg" aria-hidden="true" />
            )}
          </div>
        )}
      </div>

      {/* ================= BOTTOM DIALOGUE BOX (LEVELS 1–3) ================= */}
      {level !== 4 && (
        <div className="relative z-20 w-full">
          {level === 1 && introPending ? (
            <DialogueBox
              lines={introLines}
              currentIndex={introIndex}
              onAdvance={handleAdvanceIntro}
              onSkip={onFinishIntro}
              skipLabel={t.dialogue.skipIntro}
              promptText={t.dialogue.tapToBeginLevel1}
            />
          ) : level === 2 && activeMemoryInfo ? (
            <DialogueBox
              lines={[
                {
                  speaker: `${t.dialogue.memoryPrefix} · ${activeMemoryInfo.label}`,
                  speakerRole: 'memory',
                  text: activeMemoryInfo.memory,
                },
              ]}
              currentIndex={0}
              onAdvance={() => setActiveMemoryId(null)}
              promptText={t.dialogue.tapToContinueExploring}
            />
          ) : (
            <DialogueBox
              lines={
                level === 1
                  ? level1Lines
                  : level === 2
                    ? level2StoryLines
                    : level3Lines
              }
              currentIndex={dialogueIndex}
              onAdvance={handleAdvanceDialogue}
              onSkip={handleSkipDialogue}
              skipLabel={t.dialogue.skipScene}
              promptText={
                level === 2
                  ? t.dialogue.tapLandmarksOrContinue
                  : t.dialogue.tapToContinue
              }
            />
          )}
        </div>
      )}

      {/* ================= LEVEL COMPLETE OVERLAY ================= */}
      {level !== 4 && (
        <LevelComplete
          visible={showCompleteModal}
          levelTitle={levelMeta.heading}
          subtitle={
            level === 3
              ? t.levelComplete.level3Subtitle
              : level === 2
                ? t.levelComplete.level2Subtitle
                : t.levelComplete.level1Subtitle
          }
          heartCollected={heartCollected}
          bonusBadge={level === 3 ? t.levelComplete.proposalBonusBadge : undefined}
          buttonLabel={
            level === 3
              ? t.levelComplete.unlockFinalLevel
              : t.levelComplete.nextLevel
          }
          onNext={() => {
            setShowCompleteModal(false);
            onAdvanceLevel((level + 1) as LevelId);
          }}
          onReplayLevel={() => setShowCompleteModal(false)}
        />
      )}
    </section>
  );
};
