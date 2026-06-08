import { useState, useCallback } from 'react';
import { removeImageBackground } from '../services/backgroundRemoval';

export interface BackgroundRemovalState {
  originalImage: string | null;
  resultImage: string | null;
  loading: boolean;
  progress: number;
  error: string | null;
  originalFileName: string | null;
}

export const useBackgroundRemoval = () => {
  const [state, setState] = useState<BackgroundRemovalState>({
    originalImage: null,
    resultImage: null,
    loading: false,
    progress: 0,
    error: null,
    originalFileName: null,
  });

  const setOriginalImage = useCallback((imageData: string, fileName: string) => {
    setState((prev) => ({
      ...prev,
      originalImage: imageData,
      resultImage: null,
      error: null,
      originalFileName: fileName,
    }));
  }, []);

  const removeBackground = useCallback(async () => {
    if (!state.originalImage) {
      setState((prev) => ({ ...prev, error: 'No image selected' }));
      return;
    }

    setState((prev) => ({
      ...prev,
      loading: true,
      progress: 0,
      error: null,
    }));

    try {
      const result = await removeImageBackground(state.originalImage, (progress) => {
        setState((prev) => ({ ...prev, progress }));
      });

      setState((prev) => ({
        ...prev,
        resultImage: result.dataUrl,
        loading: false,
        progress: 100,
      }));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to remove background';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
        loading: false,
        progress: 0,
      }));
    }
  }, [state.originalImage]);

  const reset = useCallback(() => {
    setState({
      originalImage: null,
      resultImage: null,
      loading: false,
      progress: 0,
      error: null,
      originalFileName: null,
    });
  }, []);

  return {
    ...state,
    setOriginalImage,
    removeBackground,
    reset,
  };
};
