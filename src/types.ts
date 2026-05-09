export interface Task {
  id: string;
  title: string;
  completed: boolean;
  pomodorosCompleted: number;
  createdAt: number;
}

export interface PomodoroState {
  timeLeft: number;
  isRunning: boolean;
  mode: 'pomodoro' | 'shortBreak' | 'longBreak';
  pomodorosCompleted: number;
}

export interface Settings {
  pomodoroDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  pomodoroDuration: 25 * 60,
  shortBreakDuration: 5 * 60,
  longBreakDuration: 15 * 60,
  autoStartBreaks: false,
  autoStartPomodoros: false,
};

export interface Stats {
  totalPomodoros: number;
  totalTasks: number;
  completedTasks: number;
  lastSessionDate: string | null;
}