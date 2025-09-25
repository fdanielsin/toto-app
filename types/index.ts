export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
  dueDate?: Date;
}

export type TaskFilter = 'all' | 'pending' | 'completed';

export interface TaskListProps {
  tasks: Task[];
  filter: TaskFilter;
  onTaskToggle: (id: string) => void;
  onTaskEdit: (id: string, updates: Partial<Task>) => void;
  onTaskDelete: (id: string) => void;
}

export interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

export interface AddTaskProps {
  onAddTask: (title: string, description?: string) => void;
  trigger?: 'button' | 'inline';
}

export interface TaskStatsProps {
  tasks: Task[];
}

export interface TaskFiltersProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  taskCounts: {
    all: number;
    pending: number;
    completed: number;
  };
}