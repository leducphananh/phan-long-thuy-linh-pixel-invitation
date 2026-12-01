'use client';

import React, { useState } from 'react';
import { LevelId, useGameState } from '../game/useGameState';
import { useTranslation } from '../i18n';
import { GameHUD } from './game/GameHUD';
import { GameSettings } from './game/GameSettings';
import { GameWorld } from './game/GameWorld';
import { LevelTransition } from './game/LevelTransition';
import { StartScreen } from './game/StartScreen';
import { Countdown } from './invitation/Countdown';
import { FinalScreen } from './invitation/FinalScreen';
import { GiftSection } from './invitation/GiftSection';
import { Guestbook } from './invitation/Guestbook';
import { LoveGallery } from './invitation/LoveGallery';
import { RSVPForm } from './invitation/RSVPForm';
import { WeddingInvitation } from './invitation/WeddingInvitation';

export const GameApp: React.FC = () => {
  const game = useGameState();
  const { l } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const canJumpToInvitation =
    game.unlockedLevel >= 4 ||
    game.completedLevels.includes(4) ||
    game.storySkipped;

  const hasSavedProgress = game.unlockedLevel > 0 || game.completedLevels.length > 0;

  return (
    <div className="min-h-screen w-full bg-[#231917] text-[#3D2B24] relative overflow-x-hidden">
      {/* Persistent Unobtrusive RPG Top HUD */}
      <GameHUD
        currentLevel={game.currentLevel}
        viewMode={game.viewMode}
        collectedHeartsCount={game.collectedHearts.length}
        lovePoints={game.lovePoints}
        musicEnabled={game.musicEnabled}
        sfxEnabled={game.sfxEnabled}
        onToggleMusic={game.toggleMusic}
        onToggleSfx={game.toggleSfx}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenInvitation={game.revealInvitation}
        canJumpToInvitation={canJumpToInvitation}
      />

      {/* Main Content: Either Interactive RPG Levels or Full Wedding Invitation Experience */}
      <main>
        {game.viewMode === 'GAME' ? (
          game.currentLevel === 0 ? (
            <StartScreen
              onStartGame={game.startGame}
              onSkipStory={game.skipStory}
              hasProgress={hasSavedProgress}
              onContinue={() =>
                game.goToLevel((game.unlockedLevel > 0 ? game.unlockedLevel : 1) as LevelId)
              }
            />
          ) : (
            <GameWorld
              level={game.currentLevel}
              introPending={game.introPending}
              onFinishIntro={game.finishIntro}
              collectedHearts={game.collectedHearts}
              onCollectHeart={game.collectHeart}
              onMarkProposalAccepted={game.markProposalAccepted}
              onCompleteLevel={game.completeLevel}
              onAdvanceLevel={game.goToLevel}
              onRevealInvitation={game.revealInvitation}
            />
          )
        ) : (
          <div className="w-full">
            <WeddingInvitation onReplayStory={() => game.goToLevel(0)} />
            <LoveGallery />
            <Countdown />
            <RSVPForm />
            <Guestbook />
            <GiftSection />
            <FinalScreen onReplayAdventure={() => game.goToLevel(0)} />
          </div>
        )}
      </main>

      {/* Level Curtain Transition */}
      <LevelTransition
        visible={game.transitionTarget !== null}
        levelNumber={game.transitionTarget?.level ?? 1}
        dateLabel={game.transitionTarget ? l(game.transitionTarget.dateLabel) : ''}
      />

      {/* Adventure Menu / Level Select / Settings */}
      <GameSettings
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        currentLevel={game.currentLevel}
        viewMode={game.viewMode}
        unlockedLevel={game.unlockedLevel}
        completedLevels={game.completedLevels}
        collectedHearts={game.collectedHearts}
        lovePoints={game.lovePoints}
        storySkipped={game.storySkipped}
        musicEnabled={game.musicEnabled}
        sfxEnabled={game.sfxEnabled}
        onToggleMusic={game.toggleMusic}
        onToggleSfx={game.toggleSfx}
        onSelectLevel={game.goToLevel}
        onSkipStory={game.skipStory}
        onRestartStory={game.restartStory}
      />
    </div>
  );
};
