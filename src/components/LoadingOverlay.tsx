import { FC } from 'react';

interface LoadingOverlayProps {
  isLoading: boolean;
  progress: number;
}

export const LoadingOverlay: FC<LoadingOverlayProps> = ({ isLoading, progress }) => {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm w-full mx-4">
        <div className="flex flex-col items-center space-y-4">
          {/* Spinner */}
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
            <div
              className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"
            ></div>
          </div>

          {/* Text */}
          <div className="text-center">
            <p className="text-gray-700 font-medium">Processing Image</p>
            <p className="text-sm text-gray-500 mt-1">Please wait...</p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-primary h-full rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progress, 100)}%` }}
            ></div>
          </div>

          {/* Progress Text */}
          <p className="text-xs text-gray-500">{Math.round(progress)}%</p>
        </div>
      </div>
    </div>
  );
};
