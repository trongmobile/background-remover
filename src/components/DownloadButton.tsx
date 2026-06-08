import { FC } from 'react';
import { downloadPNG, generateFileName } from '../utils/fileDownloader';

interface DownloadButtonProps {
  resultBlob: Blob | null;
  fileName: string | null;
  disabled?: boolean;
}

export const DownloadButton: FC<DownloadButtonProps> = ({ resultBlob, fileName, disabled = false }) => {
  if (!resultBlob || !fileName) return null;

  const handleDownload = () => {
    const downloadFileName = generateFileName(fileName);
    downloadPNG(resultBlob, downloadFileName);
  };

  return (
    <button
      onClick={handleDownload}
      disabled={disabled}
      className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
      aria-label="Download transparent image as PNG"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
      Download PNG
    </button>
  );
};
