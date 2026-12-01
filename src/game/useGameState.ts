'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine } from '../audio/soundEngine';
import { weddingConfig } from '../config/weddingConfig';

import { LocalizedText } from '../i18n/types';

export type LevelId = 0 | 1 | 2 | 3 | 4;
export type ViewMode = 'GAME' | 'INVITATION';

export interface LevelMeta {
  id: LevelId;
  dateLabel: LocalizedText;
  heartId?: string;
}

export const GAME_LEVELS: LevelMeta[] = [
  {
    id: 0,
    dateLabel: weddingConfig.dates.weddingDateDisplay,
  },
  {
    id: 1,
    dateLabel: weddingConfig.dates.meetingDate,
    heartId: 'heart-level-1',
  },
  {
    id: 2,
    dateLabel: weddingConfig.dates.firstDate,
    heartId: 'heart-level-2',
  },
  {
    id: 3,
    dateLabel: weddingConfig.dates.proposalDate,
    heartId: 'heart-level-3',
  },
  {
    id: 4,
    dateLabel: weddingConfig.dates.weddingDateDisplay,
    heartId: 'heart-level-4',
  },
];

export const TOTAL_COLLECTIBLE_HEARTS = 4;

interface PersistedProgress {
  unlockedLevel: LevelId;
  completedLevels: LevelId[];
  collectedHearts: string[];
  proposalAccepted: boolean;
  storySkipped: boolean;
}

const STORAGE_KEY = 'pixel_wedding_adventure_progress_v1';

const DEFAULT_PROGRESS: PersistedProgress = {
  unlockedLevel: 0,
  completedLevels: [],
  collectedHearts: [],
  proposalAccepted: false,
  storySkipped: false,
};

function loadProgress(): PersistedProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    const unlocked =
      typeof parsed.unlockedLevel === 'number' &&
      parsed.unlockedLevel >= 0 &&
      parsed.unlockedLevel <= 4
        ? (parsed.unlockedLevel as LevelId)
        : 0;
    const completed = Array.isArray(parsed.completedLevels)
      ? parsed.completedLevels.filter(
          (n): n is LevelId => typeof n === 'number' && n >= 0 && n <= 4
        )
      : [];
    const hearts = Array.isArray(parsed.collectedHearts)
      ? parsed.collectedHearts.filter((h): h is string => typeof h === 'string')
      : [];
    return {
      unlockedLevel: unlocked,
      completedLevels: Array.from(new Set(completed)),
      collectedHearts: Array.from(new Set(hearts)),
      proposalAccepted: Boolean(parsed.proposalAccepted),
      storySkipped: Boolean(parsed.storySkipped),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveProgress(progress: PersistedProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function useGameState() {
  const [progress, setProgress] = useState<PersistedProgress>(DEFAULT_PROGRESS);
  const hydratedRef = useRef(false);
  const [currentLevel, setCurrentLevel] = useState<LevelId>(0);
  const [viewMode, setViewMode] = useState<ViewMode>('GAME');
  const [transitionTarget, setTransitionTarget] = useState<{
    level: LevelId;
    dateLabel: LocalizedText;
    showIntro?: boolean;
  } | null>(null);
  const [introPending, setIntroPending] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  useEffect(() => {
    const saved = loadProgress();
    hydratedRef.current = true;
    setProgress(saved);
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    saveProgress(progress);
  }, [progress]);

  const toggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const next = !prev;
      soundEngine.setMusicEnabled(next);
      return next;
    });
  }, []);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      soundEngine.setSfxEnabled(next);
      if (next) soundEngine.playClick();
      return next;
    });
  }, []);

  const transitionToLevel = useCallback((target: LevelId, withIntro = false) => {
    const meta = GAME_LEVELS[target];
    soundEngine.playTransition();
    setTransitionTarget({
      level: target,
      dateLabel: meta.dateLabel,
      showIntro: withIntro,
    });

    window.setTimeout(() => {
      setCurrentLevel(target);
      setViewMode('GAME');
      setIntroPending(withIntro);
    }, 420);

    window.setTimeout(() => {
      setTransitionTarget(null);
    }, 980);
  }, []);

  const startGame = useCallback(() => {
    soundEngine.playClick();
    if (musicEnabled) {
      soundEngine.startMusic();
    }
    setProgress((prev) => ({
      ...prev,
      unlockedLevel: prev.unlockedLevel < 1 ? 1 : prev.unlockedLevel,
      completedLevels: prev.completedLevels.includes(0)
        ? prev.completedLevels
        : [...prev.completedLevels, 0],
    }));
    transitionToLevel(1, true);
  }, [musicEnabled, transitionToLevel]);

  const finishIntro = useCallback(() => {
    setIntroPending(false);
  }, []);

  const collectHeart = useCallback((heartId: string): boolean => {
    let added = false;
    setProgress((prev) => {
      if (prev.collectedHearts.includes(heartId)) return prev;
      added = true;
      return {
        ...prev,
        collectedHearts: [...prev.collectedHearts, heartId],
      };
    });
    if (added) {
      soundEngine.playHeart();
    }
    return added;
  }, []);

  const markProposalAccepted = useCallback(() => {
    setProgress((prev) => {
      if (prev.proposalAccepted) return prev;
      return { ...prev, proposalAccepted: true };
    });
  }, []);

  const completeLevel = useCallback((level: LevelId) => {
    soundEngine.playLevelComplete();
    setProgress((prev) => {
      const nextUnlocked = Math.min(4, Math.max(prev.unlockedLevel, level + 1)) as LevelId;
      const completed = prev.completedLevels.includes(level)
        ? prev.completedLevels
        : [...prev.completedLevels, level];
      return {
        ...prev,
        unlockedLevel: nextUnlocked,
        completedLevels: completed,
      };
    });
  }, []);

  const goToLevel = useCallback(
    (target: LevelId) => {
      const canAccess =
        target === 0 ||
        target <= progress.unlockedLevel ||
        progress.completedLevels.includes(target) ||
        progress.storySkipped;

      if (!canAccess) return;
      soundEngine.playClick();
      transitionToLevel(target, false);
    },
    [progress.completedLevels, progress.storySkipped, progress.unlockedLevel, transitionToLevel]
  );

  const revealInvitation = useCallback(() => {
    soundEngine.playCelebration();
    setProgress((prev) => ({
      ...prev,
      unlockedLevel: 4,
      completedLevels: prev.completedLevels.includes(4)
        ? prev.completedLevels
        : [...prev.completedLevels, 4],
    }));
    setViewMode('INVITATION');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const skipStory = useCallback(() => {
    soundEngine.playClick();
    setProgress((prev) => ({
      ...prev,
      unlockedLevel: 4,
      storySkipped: true,
    }));
    setIntroPending(false);
    setViewMode('INVITATION');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const restartStory = useCallback(() => {
    soundEngine.playClick();
    setProgress(DEFAULT_PROGRESS);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    setIntroPending(false);
    setViewMode('GAME');
    setCurrentLevel(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const lovePoints =
    progress.collectedHearts.length * 10 + (progress.proposalAccepted ? 999 : 0);

  return {
    currentLevel,
    viewMode,
    transitionTarget,
    introPending,
    unlockedLevel: progress.unlockedLevel,
    completedLevels: progress.completedLevels,
    collectedHearts: progress.collectedHearts,
    proposalAccepted: progress.proposalAccepted,
    storySkipped: progress.storySkipped,
    lovePoints,
    musicEnabled,
    sfxEnabled,
    toggleMusic,
    toggleSfx,
    startGame,
    finishIntro,
    collectHeart,
    markProposalAccepted,
    completeLevel,
    goToLevel,
    revealInvitation,
    skipStory,
    restartStory,
  };
}
