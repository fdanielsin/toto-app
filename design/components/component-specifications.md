# Component Specifications for Developer Handoff

## Overview
This document provides detailed specifications for implementing the Todo App UI components using Next.js 15, TypeScript, and Tailwind CSS. All components follow the design system defined in `/design/mockups/design-system.md`.

## Component Architecture

### File Structure
```
components/
├── ui/                    # Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Checkbox.tsx
│   ├── Card.tsx
│   └── Modal.tsx
├── features/              # Feature-specific components
│   ├── TaskList.tsx
│   ├── TaskItem.tsx
│   ├── AddTask.tsx
│   ├── TaskFilters.tsx
│   └── TaskStats.tsx
├── layout/                # Layout components
│   ├── Header.tsx
│   ├── Layout.tsx
│   └── Container.tsx
└── icons/                 # Icon components
    ├── PlusIcon.tsx
    ├── CheckIcon.tsx
    └── TrashIcon.tsx
```

## UI Components

### Button Component
```typescript
// components/ui/Button.tsx
import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'destructive' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: React.ReactNode;
}

const buttonVariants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
  secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500',
  destructive: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
  ghost: 'text-gray-600 hover:bg-gray-100 focus:ring-gray-500'
};

const buttonSizes = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-base'
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className,
  disabled,
  children,
  ...props
}) => {
  return (
    <button
      className={cn(
        // Base styles
        'inline-flex items-center justify-center rounded-md font-medium',
        'focus:ring-2 focus:ring-offset-2 focus:outline-none',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'transition-colors duration-200 active:scale-95',
        'min-h-[44px]', // Accessibility: minimum touch target

        // Variants
        buttonVariants[variant],

        // Sizes
        buttonSizes[size],

        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg className="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
          <path fill="currentColor" className="opacity-75" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  );
};
```

### Input Component
```typescript
// components/ui/Input.tsx
import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helpText?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helpText,
  className,
  id,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="space-y-1">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-700">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <input
        id={inputId}
        className={cn(
          // Base styles
          'w-full px-3 py-3 text-base border rounded-md',
          'focus:ring-2 focus:ring-offset-2 focus:outline-none',
          'disabled:bg-gray-50 disabled:text-gray-400',
          'placeholder:text-gray-400',
          'transition-colors duration-200',
          'min-h-[44px]', // Accessibility: minimum touch target

          // States
          error
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
            : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500',

          className
        )}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${inputId}-error` : helpText ? `${inputId}-help` : undefined}
        {...props}
      />

      {error && (
        <p id={`${inputId}-error`} className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      {helpText && !error && (
        <p id={`${inputId}-help`} className="text-sm text-gray-500">
          {helpText}
        </p>
      )}
    </div>
  );
};
```

### Checkbox Component
```typescript
// components/ui/Checkbox.tsx
import React from 'react';
import { cn } from '@/lib/utils';
import { CheckIcon } from '@/components/icons/CheckIcon';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  description,
  className,
  id,
  ...props
}) => {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="flex items-start space-x-3">
      <div className="relative flex items-center">
        <input
          id={checkboxId}
          type="checkbox"
          className={cn(
            // Base styles
            'w-5 h-5 rounded border-2 text-blue-600',
            'focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
            'transition-colors duration-200',
            'disabled:opacity-50 disabled:cursor-not-allowed',

            // Custom styling
            'appearance-none border-gray-300 checked:border-blue-600 checked:bg-blue-600',

            className
          )}
          {...props}
        />

        {/* Custom checkmark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <CheckIcon className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
      </div>

      {(label || description) && (
        <div className="flex-1 min-w-0">
          {label && (
            <label htmlFor={checkboxId} className="text-sm font-medium text-gray-900 cursor-pointer">
              {label}
            </label>
          )}
          {description && (
            <p className="text-sm text-gray-600">{description}</p>
          )}
        </div>
      )}
    </div>
  );
};
```

### Modal Component
```typescript
// components/ui/Modal.tsx
import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'full';
  showCloseButton?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      modalRef.current?.focus();
    } else {
      previousActiveElement.current?.focus();
    }
  }, [isOpen]);

  // Escape key handler
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    full: 'max-w-full mx-4'
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          ref={modalRef}
          tabIndex={-1}
          className={cn(
            'relative bg-white rounded-lg shadow-xl w-full',
            'focus:outline-none',
            sizeClasses[size]
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          {(title || showCloseButton) && (
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 id="modal-title" className="text-lg font-semibold text-gray-900">
                {title}
              </h2>

              {showCloseButton && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="w-8 h-8 p-0"
                  aria-label="Close modal"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
              )}
            </div>
          )}

          {/* Content */}
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
```

## Feature Components

### TaskItem Component
```typescript
// components/features/TaskItem.tsx
import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/Checkbox';
import { Button } from '@/components/ui/Button';
import { TrashIcon } from '@/components/icons/TrashIcon';
import { EditIcon } from '@/components/icons/EditIcon';

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
  dueDate?: Date;
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onEdit,
  onDelete
}) => {
  const [showActions, setShowActions] = useState(false);

  const formatRelativeTime = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  };

  const isOverdue = task.dueDate && !task.completed && task.dueDate < new Date();

  return (
    <div
      className={cn(
        'group bg-white rounded-lg border p-4 transition-all duration-200',
        'hover:shadow-sm hover:border-gray-300',
        'focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2',
        task.completed ? 'bg-green-50/30' : 'border-gray-200',
        isOverdue && 'border-red-200 bg-red-50/30'
      )}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex items-start space-x-3">
        {/* Checkbox */}
        <Checkbox
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3
                className={cn(
                  'text-base font-medium leading-tight',
                  task.completed
                    ? 'text-gray-500 line-through'
                    : 'text-gray-900'
                )}
              >
                {task.title}
              </h3>

              {task.description && (
                <p
                  className={cn(
                    'mt-1 text-sm',
                    task.completed
                      ? 'text-gray-400 line-through'
                      : 'text-gray-600'
                  )}
                >
                  {task.description}
                </p>
              )}

              {/* Metadata */}
              <div className="flex items-center space-x-4 mt-2 text-xs">
                {task.dueDate && !task.completed && (
                  <span
                    className={cn(
                      'flex items-center',
                      isOverdue ? 'text-red-600' : 'text-yellow-600'
                    )}
                  >
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {isOverdue ? 'Overdue' : 'Due today'}
                  </span>
                )}

                {task.completed && task.completedAt && (
                  <span className="flex items-center text-green-600">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M5 13l4 4L19 7" />
                    </svg>
                    Completed {formatRelativeTime(task.completedAt)}
                  </span>
                )}

                <span className="text-gray-400">
                  Created {formatRelativeTime(task.createdAt)}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div
              className={cn(
                'flex items-center space-x-1 ml-4 transition-opacity duration-200',
                showActions ? 'opacity-100' : 'opacity-0 md:opacity-0'
              )}
            >
              {!task.completed && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(task.id)}
                  className="w-8 h-8 p-0 text-gray-400 hover:text-blue-600 hover:bg-blue-50"
                  aria-label={`Edit "${task.title}"`}
                >
                  <EditIcon className="w-4 h-4" />
                </Button>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(task.id)}
                className="w-8 h-8 p-0 text-gray-400 hover:text-red-600 hover:bg-red-50"
                aria-label={`Delete "${task.title}"`}
              >
                <TrashIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
```

### AddTask Component
```typescript
// components/features/AddTask.tsx
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';

interface AddTaskProps {
  onAddTask: (title: string, description?: string) => void;
  trigger?: 'button' | 'inline';
}

export const AddTask: React.FC<AddTaskProps> = ({
  onAddTask,
  trigger = 'button'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const titleInputRef = useRef<HTMLInputElement>(null);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setTitle('');
      setDescription('');
      setIsLoading(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    setIsLoading(true);

    try {
      await onAddTask(title.trim(), description.trim() || undefined);
      setIsOpen(false);
    } catch (error) {
      console.error('Failed to add task:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit(e as any);
    }
  };

  if (trigger === 'inline') {
    return (
      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
        <div className="flex items-center space-x-4">
          <Input
            ref={titleInputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done? (Press Enter to add)"
            className="flex-1 border-0 focus:ring-0 text-lg"
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e as any)}
          />

          <Button
            type="submit"
            disabled={!title.trim() || isLoading}
            isLoading={isLoading}
          >
            Add Task
          </Button>
        </div>
      </form>
    );
  }

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="w-full md:w-auto"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Add Task
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Add New Task"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            ref={titleInputRef}
            label="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title..."
            required
            autoFocus
            helpText="Describe what needs to be done"
            onKeyDown={handleKeyDown}
          />

          <div>
            <label htmlFor="task-description" className="block text-sm font-medium text-gray-700 mb-2">
              Description <span className="text-gray-400">(Optional)</span>
            </label>
            <textarea
              id="task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details about your task..."
              rows={4}
              className="w-full px-3 py-3 border border-gray-200 rounded-md text-base
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                         placeholder:text-gray-400 transition-colors duration-200 resize-y"
              onKeyDown={handleKeyDown}
            />
            <p className="mt-1 text-xs text-gray-500">
              Add context or notes for your task
            </p>
          </div>

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!title.trim() || isLoading}
              isLoading={isLoading}
              className="flex-1"
            >
              Add Task
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};
```

## Implementation Notes

### TypeScript Integration
- All components include proper TypeScript types
- Use strict typing for props and state
- Include accessibility attributes in types
- Define clear interfaces for data structures

### Accessibility Compliance
- All interactive elements have proper ARIA labels
- Focus management is handled correctly
- Color contrast meets WCAG 2.1 AA standards
- Keyboard navigation is fully supported
- Screen reader compatibility is ensured

### Performance Optimization
- Components use React.memo where appropriate
- Event handlers are properly memoized
- Large lists implement virtual scrolling
- Images and assets are optimized
- Bundle size is monitored and optimized

### Responsive Design
- All components work across all breakpoints
- Touch targets meet minimum size requirements
- Mobile-first approach is maintained
- Progressive enhancement is implemented

### Testing Requirements
- Unit tests for all components
- Integration tests for user flows
- Accessibility testing with screen readers
- Cross-browser compatibility testing
- Performance testing on various devices