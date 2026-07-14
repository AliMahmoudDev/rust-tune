import { Music } from "lucide-react";

interface EmptySongsProps {
  onAddSong?: () => void;
}

export function EmptySongs({ onAddSong }: EmptySongsProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="mb-6 rounded-full bg-purple-50 dark:bg-purple-900/20 p-6">
        <Music className="h-12 w-12 text-purple-400 dark:text-purple-500" />
      </div>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
        No songs found
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mb-6">
        Your library is empty. Add some songs to get started with Rust Tune.
      </p>
      {onAddSong && (
        <button
          onClick={onAddSong}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
        >
          Add your first song
        </button>
      )}
    </div>
  );
}
