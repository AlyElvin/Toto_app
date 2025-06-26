"use client";

import { Button } from "@/components/ui/button";

interface TodoStatsProps {
  stats: {
    total: number;
    active: number;
    completed: number;
  };
  onClearCompleted: () => void;
}

export default function TodoStats({ stats, onClearCompleted }: TodoStatsProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg mt-6">
      <div className="text-sm text-muted-foreground">
        {stats.active} of {stats.total} tasks remaining
      </div>

      {stats.completed > 0 && (
        <Button
          variant="outline"
          size="sm"
          onClick={onClearCompleted}
          className="text-destructive hover:text-destructive"
        >
          Clear completed ({stats.completed})
        </Button>
      )}
    </div>
  );
}
