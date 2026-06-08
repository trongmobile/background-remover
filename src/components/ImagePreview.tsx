import { FC } from 'react';

interface ImagePreviewProps {
  originalImage: string | null;
  resultImage: string | null;
}

export const ImagePreview: FC<ImagePreviewProps> = ({ originalImage, resultImage }) => {
  if (!originalImage) return null;

  return (
    <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Original Image */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-700">Original Image</h3>
        <div className="w-full aspect-square rounded-lg border border-gray-200 overflow-hidden shadow-sm">
          <img
            src={originalImage}
            alt="Original"
            className="w-full h-full object-contain bg-gray-50"
          />
        </div>
      </div>

      {/* Result Image */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-700">
          {resultImage ? 'Result' : 'Processing...'}
        </h3>
        <div className="w-full aspect-square rounded-lg border border-gray-200 overflow-hidden shadow-sm bg-checkered bg-checkered">
          {resultImage ? (
            <img
              src={resultImage}
              alt="Result"
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <p className="text-gray-500 text-sm">Waiting for processing...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
