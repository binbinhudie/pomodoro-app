import { useState, useEffect } from 'react';
import type { Task } from '../types';

const TASKS_KEY = 'pomodoro_tasks';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(TASKS_KEY);
    if (stored) {
      setTasks(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      pomodorosCompleted: 0,
      createdAt: Date.now(),
    };
    setTasks(prev => [newTask, ...prev]);
    return newTask;
  };

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const updateTaskPomodoros = (id: string, count: number) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, pomodorosCompleted: count } : task
      )
    );
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(task => !task.completed));
  };

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    updateTaskPomodoros,
    clearCompleted,
  };
}