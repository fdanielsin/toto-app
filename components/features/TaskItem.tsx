import React, { useState } from 'react';
import { Task } from '@/types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onEdit,
  onDelete
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const formatRelativeTime = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return 'yesterday';
    if (diffInDays < 7) return `${diffInDays} days ago`;

    return 'this morning';
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (editTitle.trim() && editTitle.trim() !== task.title) {
      onEdit(task.id, { title: editTitle.trim() });
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  if (isEditing) {
    return (
      <div className="p-6 hover:bg-gray-50 transition-colors duration-200 border-2 border-blue-500">
        <div className="flex items-start space-x-4">
          <label className="flex items-center pt-1">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
              className={`w-5 h-5 rounded border-2 ${
                task.completed
                  ? 'border-green-500 bg-green-500 text-white'
                  : 'border-gray-300 text-blue-600'
              } focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
            />
            <span className="sr-only">Mark task as {task.completed ? 'incomplete' : 'complete'}</span>
          </label>

          <div className="flex-1 min-w-0">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleSaveEdit}
              className="w-full text-lg font-medium text-gray-900 leading-tight border-none outline-none bg-transparent"
              autoFocus
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-6 hover:bg-gray-50 transition-colors duration-200 group ${
      task.completed ? 'bg-green-50/30' : ''
    }`}>
      <div className="flex items-start space-x-4">
        <label className="flex items-center pt-1">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className={`w-5 h-5 rounded border-2 ${
              task.completed
                ? 'border-green-500 bg-green-500 text-white'
                : 'border-gray-300 text-blue-600'
            } focus:ring-2 focus:ring-${task.completed ? 'green' : 'blue'}-500 focus:ring-offset-2`}
          />
          <span className="sr-only">Mark task as {task.completed ? 'incomplete' : 'complete'}</span>
        </label>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className={`text-lg font-medium leading-tight ${
                task.completed
                  ? 'text-gray-500 line-through'
                  : 'text-gray-900'
              }`}>
                {task.title}
              </h3>

              {task.description && (
                <p className={`mt-1 ${
                  task.completed
                    ? 'text-gray-400 line-through'
                    : 'text-gray-600'
                }`}>
                  {task.description}
                </p>
              )}

              <div className={`flex items-center space-x-4 mt-3 text-sm ${
                task.completed ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {task.completed && task.completedAt ? (
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-green-500" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                            d="M5 13l4 4L19 7" />
                    </svg>
                    Completed {formatRelativeTime(task.completedAt)}
                  </span>
                ) : (
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-yellow-500" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Due today
                  </span>
                )}
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Created {formatRelativeTime(task.createdAt)}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
              {!task.completed && (
                <button
                  className="w-8 h-8 flex items-center justify-center rounded-md text-gray-400
                           hover:text-blue-600 hover:bg-blue-50 focus:ring-2 focus:ring-blue-500"
                  title="Edit task"
                  onClick={handleEdit}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              )}
              <button
                className="w-8 h-8 flex items-center justify-center rounded-md text-gray-400
                         hover:text-red-600 hover:bg-red-50 focus:ring-2 focus:ring-red-500"
                title="Delete task"
                onClick={() => onDelete(task.id)}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};