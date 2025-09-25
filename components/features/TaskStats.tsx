import React from 'react';
import { Task } from '@/types';
import { CheckIcon } from '@/components/icons/CheckIcon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface TaskStatsProps {
  tasks: Task[];
}

export const TaskStats: React.FC<TaskStatsProps> = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  if (totalTasks === 0) {
    return (
      <Card className="text-center">
        <CardContent className="pt-6">
          <div className="w-12 h-12 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
            <CheckIcon className="w-6 h-6 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-sm">
            No tasks yet. Create your first task to get started!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle>Progress</CardTitle>
          <Badge variant="secondary" className="text-xs">
            {completionRate}% Complete
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Progress Bar */}
        <div className="space-y-2">
          <Progress value={completionRate} className="h-2" />
          <p className="text-xs text-muted-foreground text-right">
            {completedTasks} of {totalTasks} tasks completed
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center space-y-1">
            <div className="text-2xl font-bold">{totalTasks}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>

          <div className="text-center space-y-1">
            <div className="text-2xl font-bold text-amber-600">{pendingTasks}</div>
            <div className="text-xs text-muted-foreground">Pending</div>
          </div>

          <div className="text-center space-y-1">
            <div className="text-2xl font-bold text-green-600">{completedTasks}</div>
            <div className="text-xs text-muted-foreground">Done</div>
          </div>
        </div>

        {completedTasks > 0 && (
          <>
            <Separator />
            <p className="text-sm text-muted-foreground text-center">
              Great work! You've completed {completedTasks} task{completedTasks !== 1 ? 's' : ''}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
};