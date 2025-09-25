import React from 'react';
import { TaskFilter } from '@/types';

interface TaskFiltersProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  taskCounts: {
    all: number;
    pending: number;
    completed: number;
  };
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  filter,
  onFilterChange,
  taskCounts
}) => {
  const filters: Array<{
    key: TaskFilter;
    label: string;
    count: number;
  }> = [
    { key: 'all', label: 'All Tasks', count: taskCounts.all },
    { key: 'pending', label: 'Pending', count: taskCounts.pending },
    { key: 'completed', label: 'Completed', count: taskCounts.completed }
  ];

  return (
    <div className="flex border-b border-gray-200" role="tablist">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          className={`flex-1 px-6 py-4 text-sm font-medium focus:ring-2 focus:ring-offset-2 focus:outline-none transition-colors duration-200 ${
            filter === key
              ? 'text-blue-600 border-b-2 border-blue-600 focus:ring-blue-500'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 focus:ring-gray-500'
          } ${
            key === 'all' ? 'rounded-tl-lg' : key === 'completed' ? 'rounded-tr-lg' : ''
          }`}
          role="tab"
          aria-selected={filter === key}
          onClick={() => onFilterChange(key)}
        >
          {label}
          <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
            filter === key
              ? 'bg-blue-100 text-blue-600'
              : 'bg-gray-100 text-gray-600'
          }`}>
            {count}
          </span>
        </button>
      ))}
    </div>
  );
};