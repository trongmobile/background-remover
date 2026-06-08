import { useState, useRef } from 'react';
import { UploadZone } from './components/UploadZone';
import { ImagePreview } from './components/ImagePreview';
import { LoadingOverlay } from './components/LoadingOverlay';
import { ErrorMessage } from './components/ErrorMessage';
import { RemoveButton } from './components/RemoveButton';
import { DownloadButton } from './components/DownloadButton';
import { useBackgroundRemoval } from './hooks/useBackgroundRemoval';
import { resizeImage } from './utils/imageResizer';
import './App.css';

function App() {
  const { originalImage, resultImage, loading, progress, error, originalFileName, setOriginalImage, removeBackground, reset } = useBackgroundRemoval();
  const resultBlobRef = useRef<Blob | null>(null);

  const handleFileSelect = async (file: File) => {
    try {
      const resized = await resizeImage(file);
      const dataUrl = URL.createObjectURL(resized);
      setOriginalImage(dataUrl, file.name);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to process image');
    }
  };

  const handleRemoveBackground = async () => {
    if (!originalImage) return;

    // Capture blob during processing
    const originalRemoveBackground = removeBackground;
    const tempRef = resultBlobRef;

    // Store blob when result is ready
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) tempRef.current = blob;
        }, 'image/png');
      }
    };

    await originalRemoveBackground();
  };

  const handleDownload = () => {
    if (!resultImage || !originalFileName || !resultBlobRef.current) {
      alert('No result to download');
      return;
    }

    const { downloadPNG, generateFileName } = require('./utils/fileDownloader');
    const fileName = generateFileName(originalFileName);
    downloadPNG(resultBlobRef.current, fileName);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3">
          <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
            <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
          </svg>
          <h1 className="text-2xl font-bold text-gray-900">Background Remover</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!originalImage ? (
          <>
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Remove Image Background with AI
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Upload your image and get a transparent background in seconds. Fast, easy, and completely free. No uploads to servers – everything happens in your browser.
              </p>
            </div>

            {/* Upload Section */}
            <UploadZone onFileSelect={handleFileSelect} disabled={loading} />
          </>
        ) : (
          <>
            {/* Results Section */}
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Processing</h2>
                <button
                  onClick={reset}
                  className="text-sm text-gray-600 hover:text-gray-900 underline"
                  aria-label="Upload another image"
                >
                  Upload Another
                </button>
              </div>

              <ImagePreview originalImage={originalImage} resultImage={resultImage} />

              {/* Action Buttons */}
              {!resultImage ? (
                <div className="flex justify-center">
                  <RemoveButton onClick={handleRemoveBackground} disabled={loading} />
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <RemoveButton onClick={reset} disabled={loading} />
                  <DownloadButton
                    resultBlob={resultBlobRef.current}
                    fileName={originalFileName}
                    disabled={loading}
                  />
                </div>
              )}

              {/* Alternative Download using canvas */}
              {resultImage && (
                <div className="flex justify-center">
                  <button
                    onClick={() => {
                      const canvas = document.createElement('canvas');
                      const img = new Image();
                      img.onload = () => {
                        canvas.width = img.width;
                        canvas.height = img.height;
                        const ctx = canvas.getContext('2d');
                        if (ctx) {
                          ctx.drawImage(img, 0, 0);
                          canvas.toBlob((blob) => {
                            if (blob) {
                              const { downloadPNG, generateFileName } = require('./utils/fileDownloader');
                              const fileName = generateFileName(originalFileName || 'image');
                              downloadPNG(blob, fileName);
                            }
                          }, 'image/png');
                        }
                      };
                      img.src = resultImage;
                    }}
                    className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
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
                </div>
              )}

              {/* Error Message */}
              <ErrorMessage
                error={error}
                onDismiss={() => reset()}
              />
            </div>
          </>
        )}
      </main>

      {/* Loading Overlay */}
      <LoadingOverlay isLoading={loading} progress={progress} />

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-2">About</h3>
              <p className="text-sm">
                Free AI-powered background remover that works entirely in your browser.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Features</h3>
              <ul className="text-sm space-y-1">
                <li>✓ No server uploads</li>
                <li>✓ Completely free</li>
                <li>✓ Fast processing</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Links</h3>
              <ul className="text-sm space-y-1">
                <li>
                  <a
                    href="https://github.com/yourusername/background-remover"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    GitHub Repository
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm">© 2024 Background Remover. All rights reserved.</p>
            <p className="text-sm mt-4 sm:mt-0">Built with React + AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
