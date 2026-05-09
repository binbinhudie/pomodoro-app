import { useState, useEffect, useRef, useCallback } from 'react';
import type { PomodoroState } from '../types';
import { DEFAULT_SETTINGS } from '../types';

interface UseTimerProps {
  onComplete?: () => void;
  settings?: typeof DEFAULT_SETTINGS;
}

export function useTimer({ onComplete, settings = DEFAULT_SETTINGS }: UseTimerProps) {
  const [state, setState] = useState<PomodoroState>({
    timeLeft: settings.pomodoroDuration,
    isRunning: false,
    mode: 'pomodoro',
    pomodorosCompleted: 0,
  });

  const intervalRef = useRef<number | null>(null);
  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  const getDuration = useCallback((mode: PomodoroState['mode']) => {
    switch (mode) {
      case 'pomodoro':
        return settingsRef.current.pomodoroDuration;
      case 'shortBreak':
        return settingsRef.current.shortBreakDuration;
      case 'longBreak':
        return settingsRef.current.longBreakDuration;
    }
  }, []);

  const tick = useCallback(() => {
    setState(prev => {
      if (prev.timeLeft <= 1) {
        onComplete?.();
        return prev;
      }
      return { ...prev, timeLeft: prev.timeLeft - 1 };
    });
  }, [onComplete]);

  useEffect(() => {
    if (state.isRunning) {
      intervalRef.current = window.setInterval(tick, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.isRunning, tick]);

  const start = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: true }));
  }, []);

  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: false }));
  }, []);

  const reset = useCallback(() => {
    setState(prev => ({
      ...prev,
      timeLeft: getDuration(prev.mode),
      isRunning: false,
    }));
  }, [getDuration]);

  const switchMode = useCallback((mode: PomodoroState['mode']) => {
    setState(prev => ({
      ...prev,
      mode,
      timeLeft: (() => {
        switch (mode) {
          case 'pomodoro':
            return settingsRef.current.pomodoroDuration;
          case 'shortBreak':
            return settingsRef.current.shortBreakDuration;
          case 'longBreak':
            return settingsRef.current.longBreakDuration;
        }
      })(),
      isRunning: false,
    }));
  }, []);

  const completePomodoro = useCallback(() => {
    setState(prev => {
      const newPomodorosCompleted = prev.pomodorosCompleted + 1;
      const isLongBreak = newPomodorosCompleted % 4 === 0;
      const nextMode = isLongBreak ? 'longBreak' : 'shortBreak';
      return {
        ...prev,
        pomodorosCompleted: newPomodorosCompleted,
        mode: nextMode,
        timeLeft: getDuration(nextMode),
        isRunning: false,
      };
    });
  }, [getDuration]);

  const completeBreak = useCallback(() => {
    setState(prev => ({
      ...prev,
      mode: 'pomodoro',
      timeLeft: settingsRef.current.pomodoroDuration,
      isRunning: false,
    }));
  }, []);

  return {
    state,
    start,
    pause,
    reset,
    switchMode,
    completePomodoro,
    completeBreak,
  };
}