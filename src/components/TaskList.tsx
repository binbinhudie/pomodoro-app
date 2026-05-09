import { useState, type FormEvent } from 'react';
import type { Task } from '../types';

interface TaskListProps {
  tasks: Task[];
  onAddTask: (title: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onClearCompleted: () => void;
}

export const TaskList = ({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onClearCompleted,
}: TaskListProps) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      onAddTask(newTaskTitle.trim());
      setNewTaskTitle('');
    }
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="task-list">
      <h3 className="section-title">📋 任务列表</h3>
      <form className="task-input" onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTaskTitle}
          onChange={e => setNewTaskTitle(e.target.value)}
          placeholder="输入任务后按回车添加..."
          className="task-input-field"
        />
        <button type="submit" className="btn-add" disabled={!newTaskTitle.trim()}>+</button>
      </form>

      {activeTasks.length > 0 && (
        <ul className="tasks">
          {activeTasks.map(task => (
            <li key={task.id} className="task-item">
              <div
                className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                onClick={() => onToggleTask(task.id)}
              />
              <span className="task-title">{task.title}</span>
              <span className="task-meta">🍅 {task.pomodorosCompleted}</span>
              <div className="task-actions">
                <button className="btn-delete" onClick={() => onDeleteTask(task.id)}>×</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {completedTasks.length > 0 && (
        <div className="task-section">
          <div className="task-section-header">
            <span className="task-section-title">已完成 ({completedTasks.length})</span>
            <button className="btn-text" onClick={onClearCompleted}>清除</button>
          </div>
          <ul className="tasks">
            {completedTasks.map(task => (
              <li key={task.id} className="task-item completed">
                <div
                  className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                  onClick={() => onToggleTask(task.id)}
                />
                <span className="task-title">{task.title}</span>
                <span className="task-meta">🍅 {task.pomodorosCompleted}</span>
                <div className="task-actions">
                  <button className="btn-delete" onClick={() => onDeleteTask(task.id)}>×</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tasks.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">📝</span>
          <p>还没有任务，添加一个开始专注吧！</p>
        </div>
      )}
    </div>
  );
};