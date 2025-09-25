import React from 'react';
import { MobileTaskItem } from './MobileTaskItem';
import { Task, TaskFilter } from '@/types';

interface MobileTaskListProps {
  tasks: Task[];
  filter: TaskFilter;
  onTaskToggle: (id: string) => void;
  onTaskEdit: (id: string, updates: Partial<Task>) => void;
  onTaskDelete: (id: string) => void;
}

export const MobileTaskList: React.FC<MobileTaskListProps> = ({
  tasks,
  filter,
  onTaskToggle,
  onTaskEdit,
  onTaskDelete
}) => {
  // Filter tasks based on the current filter
  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true; // 'all'
  });

  // Sort tasks: pending first, then by creation date (newest first)
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    // If one is completed and one isn't, sort by completion status
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    // If both have the same completion status, sort by creation date (newest first)
    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  if (sortedTasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v11a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>

        <h3 className="text-base font-medium text-gray-900 mb-2">
          {filter === 'completed' && 'No completed tasks'}
          {filter === 'pending' && 'No pending tasks'}
          {filter === 'all' && 'No tasks yet'}
        </h3>

        <p className="text-sm text-gray-600 max-w-sm mx-auto">
          {filter === 'completed' && 'Tasks you complete will appear here.'}
          {filter === 'pending' && 'Create a new task to get started.'}
          {filter === 'all' && 'Create your first task to begin organizing your work.'}
        </p>
      </div>
    );
  }

  return (
    <>
      {sortedTasks.map(task => (
        <MobileTaskItem
          key={task.id}
          task={task}
          onToggle={onTaskToggle}
          onEdit={onTaskEdit}
          onDelete={onTaskDelete}
        />
      ))}
    </>
  );
};