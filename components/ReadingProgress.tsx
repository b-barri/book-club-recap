'use client';

import { useState } from 'react';

interface ReadingProgressProps {
  onChange: (progress: number) => void;
  initialProgress?: number;
}

export default function ReadingProgress({ onChange, initialProgress = 0 }: ReadingProgressProps) {
  const [progress, setProgress] = useState(initialProgress);

  const handleProgressChange = (value: number) => {
    setProgress(value);
    onChange(value);
  };

  const getProgressColor = () => {
    if (progress < 33) return 'bg-red-500';
    if (progress < 66) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getProgressLabel = () => {
    if (progress === 0) return 'Not started';
    if (progress === 100) return 'Finished!';
    return `${progress}% complete`;
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200">
          Reading Progress
        </label>
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {getProgressLabel()}
        </span>
      </div>

      <div className="relative">
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={progress}
          onChange={(e) => handleProgressChange(Number(e.target.value))}
          className="w-full h-3 rounded-lg appearance-none cursor-pointer bg-gray-200 dark:bg-gray-700"
        />
        <div
          className={`absolute top-0 left-0 h-3 rounded-lg transition-all ${getProgressColor()}`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
