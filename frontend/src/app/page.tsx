'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { AddTaskForm } from '@/components/AddTaskForm';
import { TaskCard } from '@/components/TaskCard';
import api from '@/lib/api';
import { Task } from '@/types';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    try {
      const response = await api.get('/tasks');
      setTasks(response.data);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
      setError('Failed to load tasks. Please ensure the backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (title: string) => {
    try {
      const response = await api.post('/tasks', { title, status: 'pending' });
      setTasks((prev) => [response.data, ...prev]);
      toast.success('Task added successfully');
    } catch (err) {
      console.error('Failed to add task:', err);
      toast.error('Failed to add task. Please try again.');
    }
  };

  const handleToggleTask = async (id: number, status: 'pending' | 'completed') => {
    // Optimistic update
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    );

    try {
      await api.put(`/tasks/${id}`, { status });
    } catch (err) {
      console.error('Failed to update task:', err);
      // Revert on failure
      setTasks((prev) =>
        prev.map((task) =>
          task.id === id
            ? { ...task, status: status === 'pending' ? 'completed' : 'pending' }
            : task
        )
      );
      toast.error('Failed to update task status.');
    }
  };

  const handleDeleteTask = async (id: number) => {
    // Optimistic update
    const previousTasks = [...tasks];
    setTasks((prev) => prev.filter((task) => task.id !== id));

    try {
      await api.delete(`/tasks/${id}`);
      toast.success('Task deleted');
    } catch (err) {
      console.error('Failed to delete task:', err);
      // Revert on failure
      setTasks(previousTasks);
      toast.error('Failed to delete task.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <Header />

        <AddTaskForm onAdd={handleAddTask} />

        {error && (
          <div className="p-4 mb-6 text-sm text-red-700 bg-red-100 rounded-xl border border-red-200">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : (
          <div className="space-y-1">
            {tasks.length === 0 && !error ? (
              <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
                <p>No tasks yet. Add one above!</p>
              </div>
            ) : (
              tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
