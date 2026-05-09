import React from 'react';

interface ModeSelectorProps {
  currentMode: 'pomodoro' | 'shortBreak' | 'longBreak';
  onModeChange: (mode: 'pomodoro' | 'shortBreak' | 'longBreak') => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ currentMode, onModeChange }) => {
  const modes = [
    { key: 'pomodoro' as const, label: '番茄钟', color: '#e74c3c' },
    { key: 'shortBreak' as const, label: '短休息', color: '#27ae60' },
    { key: 'longBreak' as const, label: '长休息', color: '#3498db' },
  ];

  return (
    <div className="mode-selector">
      {modes.map(mode => (
        <button
          key={mode.key}
          className={`mode-btn ${currentMode === mode.key ? 'active' : ''}`}
          onClick={() => onModeChange(mode.key)}
          style={{
            '--active-color': mode.color,
          } as React.CSSProperties}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
};