import { FC, useRef } from 'react';
import { isValidImageFile } from '../utils/imageResizer';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export const UploadZone: FC<UploadZoneProps> = ({ onFileSelect, disabled = false }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isDragActive = false;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (isValidImageFile(file)) {
        onFileSelect(file);
      } else {
        alert('Please select a valid image file (JPG, PNG, or WEBP)');
      }
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (isValidImageFile(file)) {
        onFileSelect(file);
      } else {
        alert('Please select a valid image file (JPG, PNG, or WEBP)');
      }
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={`w-full border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
        isDragActive
          ? 'border-primary bg-primary/10'
          : 'border-gray-300 hover:border-primary bg-gray-50 hover:bg-blue-50'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileInputChange}
        disabled={disabled}
        className="hidden"
        aria-label="Upload image"
      />

      <div className="space-y-3">
        <div className="flex justify-center">
          <svg
            className="w-12 h-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>

        <div>
          <p className="text-lg font-medium text-gray-700">Drag and drop your image here</p>
          <p className="text-sm text-gray-500">or click the button below</p>
        </div>

        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled}
          className="mt-4 px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Click to select image from computer"
        >
          Select Image
        </button>

        <p className="text-xs text-gray-400 mt-2">Supported formats: JPG, PNG, WEBP (Max 3MB)</p>
      </div>
    </div>
  );
};
