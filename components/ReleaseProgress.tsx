"use client";

import { Progress } from "@/components/ui/progress";

interface ReleaseProgressProps {
  version: string;
  percentage: number;
}

export function ReleaseProgress({ version, percentage }: ReleaseProgressProps) {
  return (
    <div className="w-full max-w-xs">
      <div className="flex items-center justify-between mb-2">
        <span className="text-foreground text-sm font-medium">{version}</span>
        <span className="text-foreground text-sm font-medium">{percentage}%</span>
      </div>
      <Progress
        value={percentage}
        className="h-2 bg-muted [&>div]:bg-lime-accent"
      />
    </div>
  );
}
