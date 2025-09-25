'use client';

import React, { useState, useEffect } from 'react';
import { TaskFilters } from '@/components/features/TaskFilters';
import { TaskList } from '@/components/features/TaskList';
import { MobileTaskList } from '@/components/features/MobileTaskList';
import { Task, TaskFilter } from '@/types';
import { loadTasks, saveTasks } from '@/lib/localStorage';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [isLoaded, setIsLoaded] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = loadTasks();
    setTasks(savedTasks);
    setIsLoaded(true);
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    if (isLoaded) {
      saveTasks(tasks);
    }
  }, [tasks, isLoaded]);

  // Generate unique ID for new tasks
  const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  // Add new task
  const handleAddTask = (title: string): void => {
    if (!title.trim()) return;

    const newTask: Task = {
      id: generateId(),
      title: title.trim(),
      completed: false,
      createdAt: new Date(),
    };

    setTasks(prevTasks => [newTask, ...prevTasks]);
    setNewTaskTitle('');
  };

  // Handle add task form submission
  const handleAddTaskSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    handleAddTask(newTaskTitle);
  };

  // Toggle task completion
  const handleTaskToggle = (id: string): void => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
              completedAt: !task.completed ? new Date() : undefined,
            }
          : task
      )
    );
  };

  // Edit task
  const handleTaskEdit = (id: string, updates: Partial<Task>): void => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id
          ? { ...task, ...updates }
          : task
      )
    );
  };

  // Delete task
  const handleTaskDelete = (id: string): void => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  // Calculate task counts for filters
  const taskCounts = {
    all: tasks.length,
    pending: tasks.filter(task => !task.completed).length,
    completed: tasks.filter(task => task.completed).length,
  };

  // Show loading state during initial load
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        {/* Desktop Header */}
        <div className="hidden md:block">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h1 className="text-2xl font-bold text-gray-900">Todo App</h1>
                <div className="text-sm text-gray-500 hidden sm:block">
                  Stay organized, get things done
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="text-sm text-gray-600 hidden lg:flex items-center space-x-6">
                  <span>Total: <strong className="text-gray-900">{taskCounts.all}</strong></span>
                  <span>Pending: <strong className="text-blue-600">{taskCounts.pending}</strong></span>
                  <span>Done: <strong className="text-green-600">{taskCounts.completed}</strong></span>
                </div>

                <button className="w-10 h-10 flex items-center justify-center rounded-md text-gray-500
                               hover:text-gray-700 hover:bg-gray-100 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                               transition-colors duration-200">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="sr-only">Settings</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-900">Todo App</h1>
            <button className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-gray-100">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Main Content */}
      <main className="hidden md:block">
        <div className="max-w-4xl mx-auto px-6 py-8 lg:py-12">
          {/* Add Task Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8 shadow-sm">
            <form onSubmit={handleAddTaskSubmit} className="flex items-center space-x-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="What needs to be done? Press Enter to add..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full px-4 py-3 text-lg border-0 focus:ring-0 focus:outline-none
                             placeholder:text-gray-400"
                />
              </div>
              <button
                type="submit"
                disabled={!newTaskTitle.trim()}
                className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium
                           hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                           transition-colors duration-200 flex items-center space-x-2
                           disabled:bg-gray-300 disabled:cursor-not-allowed">
                <svg className="w-5 h-5" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span>Add Task</span>
              </button>
            </form>
          </div>

          {tasks.length === 0 ? (
            /* Empty State */
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-blue-100 flex items-center justify-center">
                <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>

              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Ready to be productive?</h2>
              <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
                Create your first task above or use <kbd className="px-2 py-1 bg-gray-100 rounded text-sm">Ctrl+N</kbd> to get started
              </p>

              {/* Keyboard Shortcuts Preview */}
              <div className="inline-block bg-gray-50 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Quick Shortcuts:</p>
                <div className="flex flex-wrap gap-4 text-xs text-gray-600">
                  <span><kbd className="bg-white px-2 py-1 rounded">Ctrl+N</kbd> New task</span>
                  <span><kbd className="bg-white px-2 py-1 rounded">Enter</kbd> Add task</span>
                  <span><kbd className="bg-white px-2 py-1 rounded">?</kbd> Show help</span>
                </div>
              </div>
            </div>
          ) : (
            /* Task List Section */
            <div className="space-y-6">
              {/* Filter Tabs */}
              <div className="bg-white rounded-lg border border-gray-200">
                <TaskFilters
                  filter={filter}
                  onFilterChange={setFilter}
                  taskCounts={taskCounts}
                />

                {/* Task List */}
                <TaskList
                  tasks={tasks}
                  filter={filter}
                  onTaskToggle={handleTaskToggle}
                  onTaskEdit={handleTaskEdit}
                  onTaskDelete={handleTaskDelete}
                />
              </div>

              {/* Keyboard Shortcuts Help */}
              <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-700">Keyboard Shortcuts</span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-gray-600">
                    <span><kbd className="bg-gray-100 px-2 py-1 rounded">Ctrl+N</kbd> New task</span>
                    <span><kbd className="bg-gray-100 px-2 py-1 rounded">Enter</kbd> Save</span>
                    <span><kbd className="bg-gray-100 px-2 py-1 rounded">Space</kbd> Toggle</span>
                    <span><kbd className="bg-gray-100 px-2 py-1 rounded">Del</kbd> Delete</span>
                    <span><kbd className="bg-gray-100 px-2 py-1 rounded">?</kbd> Help</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Mobile Main Content */}
      <div className="md:hidden flex-1 flex flex-col">
        {tasks.length === 0 ? (
          /* Mobile Empty State */
          <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>

              <h2 className="text-xl font-semibold text-gray-900 mb-2">No tasks yet!</h2>
              <p className="text-gray-600 mb-8 max-w-sm">
                Get started by adding your first task and stay organized
              </p>

              {/* Primary CTA */}
              <button
                onClick={() => {
                  const newTask = prompt('Enter your first task:');
                  if (newTask?.trim()) {
                    handleAddTask(newTask);
                  }
                }}
                className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg font-medium
                           hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                           transition-colors duration-200 active:scale-95">
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Add Your First Task</span>
                </div>
              </button>
            </div>
          </main>
        ) : (
          /* Mobile Task List */
          <>
            {/* Add Task Section for Mobile */}
            <section className="bg-white border-b border-gray-200 p-4">
              <button
                onClick={() => {
                  const newTask = prompt('Enter new task:');
                  if (newTask?.trim()) {
                    handleAddTask(newTask);
                  }
                }}
                className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-medium
                           hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                           transition-colors duration-200 active:scale-95">
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Add Task</span>
                </div>
              </button>
            </section>

            {/* Filter Tabs for Mobile */}
            <section className="bg-white border-b border-gray-200 px-4">
              <div className="flex space-x-1" role="tablist">
                <button
                  className={`flex-1 py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-offset-2 rounded-t-md transition-colors duration-200 ${
                    filter === 'all'
                      ? 'text-blue-600 border-b-2 border-blue-600 focus:ring-blue-500'
                      : 'text-gray-600 hover:text-gray-900 focus:ring-gray-500'
                  }`}
                  role="tab"
                  aria-selected={filter === 'all'}
                  onClick={() => setFilter('all')}
                >
                  All <span className={`ml-1 px-2 py-1 rounded-full text-xs ${
                    filter === 'all' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                  }`}>{taskCounts.all}</span>
                </button>
                <button
                  className={`flex-1 py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-offset-2 rounded-t-md transition-colors duration-200 ${
                    filter === 'pending'
                      ? 'text-blue-600 border-b-2 border-blue-600 focus:ring-blue-500'
                      : 'text-gray-600 hover:text-gray-900 focus:ring-gray-500'
                  }`}
                  role="tab"
                  aria-selected={filter === 'pending'}
                  onClick={() => setFilter('pending')}
                >
                  Pending <span className={`ml-1 px-2 py-1 rounded-full text-xs ${
                    filter === 'pending' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                  }`}>{taskCounts.pending}</span>
                </button>
                <button
                  className={`flex-1 py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-offset-2 rounded-t-md transition-colors duration-200 ${
                    filter === 'completed'
                      ? 'text-blue-600 border-b-2 border-blue-600 focus:ring-blue-500'
                      : 'text-gray-600 hover:text-gray-900 focus:ring-gray-500'
                  }`}
                  role="tab"
                  aria-selected={filter === 'completed'}
                  onClick={() => setFilter('completed')}
                >
                  Done <span className={`ml-1 px-2 py-1 rounded-full text-xs ${
                    filter === 'completed' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                  }`}>{taskCounts.completed}</span>
                </button>
              </div>
            </section>

            {/* Mobile Task List */}
            <main className="flex-1 p-4 space-y-3">
              <MobileTaskList
                tasks={tasks}
                filter={filter}
                onTaskToggle={handleTaskToggle}
                onTaskEdit={handleTaskEdit}
                onTaskDelete={handleTaskDelete}
              />
            </main>

            {/* Footer Stats for Mobile */}
            <footer className="bg-white border-t border-gray-200 px-4 py-3">
              <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
                <span>Total: <strong className="text-gray-900">{taskCounts.all}</strong></span>
                <span>Pending: <strong className="text-blue-600">{taskCounts.pending}</strong></span>
                <span>Done: <strong className="text-green-600">{taskCounts.completed}</strong></span>
              </div>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}