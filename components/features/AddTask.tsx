import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Modal } from '@/components/ui/Modal';
import { PlusIcon } from '@/components/icons/PlusIcon';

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
      if (trigger === 'button') {
        setIsOpen(false);
      } else {
        // Reset inline form
        setTitle('');
        setDescription('');
      }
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
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center space-x-4">
              <Input
                ref={titleInputRef}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs to be done?"
                className="flex-1 text-base"
                autoFocus
              />

              <Button
                type="submit"
                disabled={!title.trim() || isLoading}
                size="sm"
              >
                <PlusIcon className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>

            {title.trim() && (
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add description (optional)..."
                rows={2}
                className="resize-none"
                onKeyDown={handleKeyDown}
              />
            )}
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="w-full sm:w-auto"
        size="lg"
      >
        <PlusIcon className="w-5 h-5 mr-2" />
        Add Task
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Add New Task"
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="task-title">Task Title</Label>
            <Input
              id="task-title"
              ref={titleInputRef}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title..."
              required
              autoFocus
              onKeyDown={handleKeyDown}
            />
            <p className="text-xs text-muted-foreground">
              Describe what needs to be done
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="task-description">
              Description <span className="text-muted-foreground">(Optional)</span>
            </Label>
            <Textarea
              id="task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details about your task..."
              rows={4}
              className="resize-y"
              onKeyDown={handleKeyDown}
            />
            <p className="text-xs text-muted-foreground">
              Add context or notes for your task
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="flex-1 order-2 sm:order-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!title.trim() || isLoading}
              className="flex-1 order-1 sm:order-2"
            >
              <PlusIcon className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};