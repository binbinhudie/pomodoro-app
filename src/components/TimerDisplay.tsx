import type { FC, CSSProperties } from 'react';

interface TimerDisplayProps {
  timeLeft: number;
  mode: 'pomodoro' | 'shortBreak' | 'longBreak';
  isRunning: boolean;
}

const modeConfig = {
  pomodoro: { label: '专注', color: '#e74c3c', duration: 25 * 60 },
  shortBreak: { label: '短休息', color: '#27ae60', duration: 5 * 60 },
  longBreak: { label: '长休息', color: '#3498db', duration: 15 * 60 },
};

export const TimerDisplay: FC<TimerDisplayProps> = ({ timeLeft, mode, isRunning }) => {
  const config = modeConfig[mode];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = timeLeft / config.duration;
  const circumference = 2 * Math.PI * 80;

  return (
    <div className="timer-display">
      <div className="timer-ring" style={{ '--ring-color': config.color } as CSSProperties}>
        <svg viewBox="0 0 180 180">
          <circle
            className="ring-bg"
            cx="90"
            cy="90"
            r="80"
            fill="none"
            stroke="rgba(0,0,0,0.06)"
            strokeWidth="6"
          />
          <circle
            className="ring-progress"
            cx="90"
            cy="90"
            r="80"
            fill="none"
            stroke={config.color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
            transform="rotate(-90 90 90)"
          />
        </svg>
        <div className="timer-content">
          <span className="timer-mode" style={{ color: config.color }}>{config.label}</span>
          <span className="timer-time">{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}</span>
          <span className="timer-status">{isRunning ? '进行中' : '已暂停'}</span>
        </div>
      </div>
    </div>
  );
};