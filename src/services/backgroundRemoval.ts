import { removeBackground } from '@imgly/background-removal';

export interface BackgroundRemovalResult {
  blob: Blob;
  dataUrl: string;
}

let modelInitialized = false;

export const initializeModel = async (): Promise<void> => {
  if (modelInitialized) return;

  try {
    // Preload model by processing a small test image
    const canvas = document.createElement('canvas');
    canvas.width = 100;
    canvas.height = 100;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 100, 100);
    }

    await removeBackground(canvas);
    modelInitialized = true;
  } catch (error) {
    console.error('Failed to initialize background removal model:', error);
    throw error;
  }
};

export const removeImageBackground = async (
  imageData: string | Blob,
  onProgress?: (progress: number) => void
): Promise<BackgroundRemovalResult> => {
  if (onProgress) onProgress(10);

  await initializeModel();
  if (onProgress) onProgress(20);

  // Load image
  const img = new Image();
  const imageUrl = typeof imageData === 'string' ? imageData : URL.createObjectURL(imageData);

  return new Promise((resolve, reject) => {
    img.onload = async () => {
      try {
        URL.revokeObjectURL(imageUrl);
        if (onProgress) onProgress(30);

        // Create canvas with resized image
        const maxDimension = 1920;
        let { width, height } = img;

        if (width > maxDimension || height > maxDimension) {
          const scale = Math.min(maxDimension / width, maxDimension / height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Failed to get canvas context');

        ctx.drawImage(img, 0, 0, width, height);
        if (onProgress) onProgress(40);

        // Remove background
        const resultCanvas = await removeBackground(canvas);
        if (onProgress) onProgress(90);

        // Convert to blob
        resultCanvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error('Failed to convert canvas to blob'));
            return;
          }

          const dataUrl = resultCanvas.toDataURL('image/png');
          if (onProgress) onProgress(100);

          resolve({
            blob,
            dataUrl,
          });
        }, 'image/png');
      } catch (error) {
        reject(error);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(imageUrl);
      reject(new Error('Failed to load image'));
    };

    img.src = imageUrl;
  });
};
