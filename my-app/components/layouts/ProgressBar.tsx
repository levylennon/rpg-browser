import React from 'react';

interface ProgressBarProps {
  current: number;
  max: number;
  label?: string;
  showNumbers?: boolean;
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple';
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  max,
  label,
  showNumbers = true,
  color = 'blue',
  className = '',
}) => {
  const percentage = Math.min(100, Math.max(0, (current / max) * 100));

  const colorStyles = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    red: 'bg-red-600',
    yellow: 'bg-yellow-600',
    purple: 'bg-purple-600',
  };

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
          {showNumbers && (
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {current} / {max}
            </span>
          )}
        </div>
      )}
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
        <div
          className={`${colorStyles[color]} h-2.5 rounded-full transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {!label && showNumbers && (
        <div className="text-xs text-gray-600 dark:text-gray-400 mt-1 text-right">
          {current} / {max}
        </div>
      )}
    </div>
  );
};

