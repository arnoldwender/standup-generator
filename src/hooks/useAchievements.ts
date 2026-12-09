import { useState, useCallback, useRef, useEffect } from 'react';
import { ACHIEVEMENTS } from '../data/standup-data';
import type { Achievement } from '../data/standup-data';

const STORAGE_KEY = 'standup-achievements';

export function useAchievements() {
  const [unlocked, setUnlocked] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return new Set();
      const parsed: unknown = JSON.parse(stored);
      return Array.isArray(parsed)
        ? new Set(parsed.filter((v): v is string => typeof v === 'string'))
        : new Set();
    } catch {
      return new Set();
    }
  });

  const unlockedRef = useRef<Set<string>>(unlocked);
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [recentUnlock, setRecentUnlock] = useState<Achievement | null>(null);

  useEffect(() => {
    unlockedRef.current = unlocked;
  }, [unlocked]);

  useEffect(() => {
    return () => {
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    };
  }, []);

  /* Ref-backed Set ensures synchronous multi-unlock calls inside generate() never drop earlier IDs */
  const unlock = useCallback((id: string) => {
    if (unlockedRef.current.has(id)) return;
    const next = new Set(unlockedRef.current);
    next.add(id);
    unlockedRef.current = next;
    setUnlocked(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
    } catch {
      /* localStorage unavailable */
    }
    const achievement = ACHIEVEMENTS.find((a) => a.id === id);
    if (achievement) {
      setRecentUnlock(achievement);
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = setTimeout(() => setRecentUnlock(null), 3000);
    }
  }, []);

  return {
    unlocked,
    recentUnlock,
    unlock,
    allAchievements: ACHIEVEMENTS,
    dismissRecent: () => setRecentUnlock(null),
  };
}
