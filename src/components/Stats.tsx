import React from 'react';
import type { Stats as StatsType } from '../types';

interface StatsProps {
  stats: StatsType;
  onReset: () => void;
}

export const Stats: React.FC<StatsProps> = ({ stats, onReset }) => {
  return (
    <div className="stats">
      <div className="stat-card">
        <span className="stat-value">{stats.totalPomodoros}</span>
        <span className="stat-label">完成番茄</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{stats.completedTasks}</span>
        <span className="stat-label">完成任务</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{stats.lastSessionDate || '-'}</span>
        <span className="stat-label">上次专注</span>
      </div>
      {stats.totalPomodoros > 0 && (
        <button className="btn btn-text btn-reset" onClick={onReset}>
          重置统计
        </button>
      )}
    </div>
  );
};