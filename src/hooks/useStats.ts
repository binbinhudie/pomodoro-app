import { useState, useEffect } from 'react';
import type { Stats } from '../types';

const STATS_KEY = 'pomodoro_stats';

export function useStats() {
  const [stats, setStats] = useState<Stats>({
    totalPomodoros: 0,
    totalTasks: 0,
    completedTasks: 0,
    lastSessionDate: null,
  });

  useEffect(() => {
    const stored = localStorage.getItem(STATS_KEY);
    if (stored) {
      setStats(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  }, [stats]);

  const incrementPomodoros = () => {
    setStats(prev => ({
      ...prev,
      totalPomodoros: prev.totalPomodoros + 1,
      lastSessionDate: new Date().toDateString(),
    }));
  };

  const incrementTasks = () => {
    setStats(prev => ({
      ...prev,
      totalTasks: prev.totalTasks + 1,
    }));
  };

  const incrementCompletedTasks = () => {
    setStats(prev => ({
      ...prev,
      completedTasks: prev.completedTasks + 1,
    }));
  };

  const resetStats = () => {
    setStats({
      totalPomodoros: 0,
      totalTasks: 0,
      completedTasks: 0,
      lastSessionDate: null,
    });
  };

  return {
    stats,
    incrementPomodoros,
    incrementTasks,
    incrementCompletedTasks,
    resetStats,
  };
}