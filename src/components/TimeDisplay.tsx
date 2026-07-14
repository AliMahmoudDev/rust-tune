interface TimeDisplayProps {
  currentTime: number;
  duration: number;
}

function formatTime(seconds: number): string {
  if (!seconds || !isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function TimeDisplay({ currentTime, duration }: TimeDisplayProps) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="w-full space-y-1">
      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 tabular-nums font-mono">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
      <div className="relative w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden group cursor-pointer">
        <div
          className="h-full bg-purple-500 dark:bg-purple-400 rounded-full transition-[width] duration-100"
          style={{ width: `${Math.min(progress, 100)}%` }}
          role="progressbar"
          aria-valuenow={Math.round(currentTime)}
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-label={`${formatTime(currentTime)} of ${formatTime(duration)}`}
        />
      </div>
    </div>
  );
}

export { formatTime };
