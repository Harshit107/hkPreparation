import { useEffect, useState } from 'react';
import type { DsaStatus } from '../data/types';

export interface WeeklyGateScore {
  dsa: number;
  capstone: number;
  design: number;
  oral: number;
}

interface PrepState {
  activeWeek: number;
  activeAiDay: number;
  dsaStatus: Record<string, DsaStatus>;
  dsaNotes: Record<string, string>;
  completedDays: Record<string, boolean>;
  completedMilestones: Record<number, boolean>;
  completedLld: Record<string, boolean>;
  completedHld: Record<string, boolean>;
  completedMc: Record<string, boolean>;
  completedAiDays: Record<string, boolean>;
  completedAiTasks: Record<string, boolean>;
  weeklyScores: Record<number, WeeklyGateScore>;
}

const STORAGE_KEY = 'vaultflow-prep-state-v1';
const THEME_KEY = 'prep-theme';

const DEFAULT_STATE: PrepState = {
  activeWeek: 1,
  activeAiDay: 1,
  dsaStatus: {},
  dsaNotes: {},
  completedDays: {},
  completedMilestones: {},
  completedLld: {},
  completedHld: {},
  completedMc: {},
  completedAiDays: {},
  completedAiTasks: {},
  weeklyScores: {},
};

function loadInitialState(): PrepState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PrepState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export function usePrepStore() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [state, setState] = useState<PrepState>(loadInitialState);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.classList.toggle('light', theme === 'light');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const setActiveWeek = (week: number) => setState((prev) => ({ ...prev, activeWeek: week }));
  const setActiveAiDay = (day: number) => setState((prev) => ({ ...prev, activeAiDay: day }));

  const cycleDsaStatus = (id: string) =>
    setState((prev) => {
      const current = prev.dsaStatus[id] ?? 'todo';
      const next: DsaStatus = current === 'todo' ? 'solved' : current === 'solved' ? 'review' : 'todo';
      return { ...prev, dsaStatus: { ...prev.dsaStatus, [id]: next } };
    });

  const setDsaNote = (id: string, note: string) =>
    setState((prev) => ({ ...prev, dsaNotes: { ...prev.dsaNotes, [id]: note } }));

  const toggleDay = (dayId: string) =>
    setState((prev) => ({ ...prev, completedDays: { ...prev.completedDays, [dayId]: !prev.completedDays[dayId] } }));

  const toggleMilestone = (week: number) =>
    setState((prev) => ({ ...prev, completedMilestones: { ...prev.completedMilestones, [week]: !prev.completedMilestones[week] } }));

  const toggleLld = (id: string) =>
    setState((prev) => ({ ...prev, completedLld: { ...prev.completedLld, [id]: !prev.completedLld[id] } }));

  const toggleHld = (id: string) =>
    setState((prev) => ({ ...prev, completedHld: { ...prev.completedHld, [id]: !prev.completedHld[id] } }));

  const toggleMc = (id: string) =>
    setState((prev) => ({ ...prev, completedMc: { ...prev.completedMc, [id]: !prev.completedMc[id] } }));

  const toggleAiDay = (dayId: string) =>
    setState((prev) => ({ ...prev, completedAiDays: { ...prev.completedAiDays, [dayId]: !prev.completedAiDays[dayId] } }));

  const toggleAiTask = (taskId: string) =>
    setState((prev) => ({ ...prev, completedAiTasks: { ...prev.completedAiTasks, [taskId]: !prev.completedAiTasks[taskId] } }));

  const setWeeklyScore = (week: number, score: WeeklyGateScore) =>
    setState((prev) => ({ ...prev, weeklyScores: { ...prev.weeklyScores, [week]: score } }));

  const resetProgress = () => setState(DEFAULT_STATE);

  return {
    theme,
    toggleTheme,
    state,
    setActiveWeek,
    setActiveAiDay,
    cycleDsaStatus,
    setDsaNote,
    toggleDay,
    toggleMilestone,
    toggleLld,
    toggleHld,
    toggleMc,
    toggleAiDay,
    toggleAiTask,
    setWeeklyScore,
    resetProgress,
  };
}
