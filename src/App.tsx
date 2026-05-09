import { useCallback, useEffect } from 'react';
import { TimerDisplay } from './components/TimerDisplay';
import { Controls } from './components/Controls';
import { ModeSelector } from './components/ModeSelector';
import { TaskList } from './components/TaskList';
import { Stats } from './components/Stats';
import { useTimer } from './hooks/useTimer';
import { useTasks } from './hooks/useTasks';
import { useStats } from './hooks/useStats';
import { DEFAULT_SETTINGS } from './types';
import './App.css';

function App() {
  const { tasks, addTask, toggleTask, deleteTask, clearCompleted, updateTaskPomodoros } = useTasks();
  const { stats, incrementPomodoros, resetStats } = useStats();
  const activeTasks = tasks.filter(t => !t.completed);

  const handlePomodoroComplete = useCallback(() => {
    incrementPomodoros();
    if (activeTasks.length > 0) {
      updateTaskPomodoros(activeTasks[0].id, activeTasks[0].pomodorosCompleted + 1);
    }
  }, [incrementPomodoros, activeTasks, updateTaskPomodoros]);

  const {
    state,
    start,
    pause,
    reset,
    switchMode,
    completePomodoro,
    completeBreak,
  } = useTimer({
    onComplete: () => {
      if (state.mode === 'pomodoro') {
        handlePomodoroComplete();
        completePomodoro();
      } else {
        completeBreak();
      }
    },
    settings: DEFAULT_SETTINGS,
  });

  useEffect(() => {
    if (state.timeLeft === 0) {
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleVk7UI3O4nNmM0R1lNvgnWc0QHuY2t+jcSk=');
      audio.play().catch(() => {});
    }
  }, [state.timeLeft, state.mode]);

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">🍅 番茄钟</h1>
        <p className="subtitle">专注工作，保持高效</p>
      </header>

      <main className="main">
        <section className="timer-section">
          <ModeSelector currentMode={state.mode} onModeChange={switchMode} />
          <TimerDisplay timeLeft={state.timeLeft} mode={state.mode} isRunning={state.isRunning} />
          <Controls
            isRunning={state.isRunning}
            onStart={start}
            onPause={pause}
            onReset={reset}
          />
          <div className="pomodoro-count">
            已完成 {state.pomodorosCompleted} 个番茄 🍅
          </div>
        </section>

        <section className="tasks-section">
          <TaskList
            tasks={tasks}
            onAddTask={addTask}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            onClearCompleted={clearCompleted}
          />
        </section>

        <section className="stats-section">
          <Stats stats={stats} onReset={resetStats} />
        </section>
      </main>

      <footer className="footer">
        <p>番茄工作法 · 25分钟专注 + 5分钟休息</p>
      </footer>
    </div>
  );
}

export default App;