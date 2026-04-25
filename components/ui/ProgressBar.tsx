interface ProgressBarProps {
  value: number;
  max?: number;
  showLabel?: boolean;
  size?: "sm" | "md";
}

export function ProgressBar({ value, max = 100, showLabel = false, size = "md" }: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const heights = {
    sm: "h-1",
    md: "h-2",
  };

  return (
    <div className="w-full">
      <div className={`w-full bg-border rounded-full overflow-hidden ${heights[size]}`}>
        <div
          className="h-full bg-accent transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1 text-xs text-secondary">
          <span>{value} completed</span>
          <span>{max - value} remaining</span>
        </div>
      )}
    </div>
  );
}
