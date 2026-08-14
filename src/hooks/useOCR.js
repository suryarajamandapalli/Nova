import { useState, useCallback } from 'react';
import { runOpticalCharacterRecognition } from '../utils/ocrEngine';

export function useOCR() {
  const [isOCRRunning, setIsOCRRunning] = useState(false);
  const [ocrText, setOcrText] = useState('');
  const [ocrConfidence, setOcrConfidence] = useState(0);
  const [ocrError, setOcrError] = useState(null);

  const extractImageOCR = useCallback(async (imageSource, onProgress) => {
    setIsOCRRunning(true);
    setOcrError(null);
    try {
      const result = await runOpticalCharacterRecognition(imageSource, onProgress);
      setOcrText(result.text);
      setOcrConfidence(result.confidence);
      return result;
    } catch (err) {
      console.warn("OCR hook error:", err);
      setOcrError(err.message || 'Failed to complete OCR recognition');
      throw err;
    } finally {
      setIsOCRRunning(false);
    }
  }, []);

  return {
    isOCRRunning,
    ocrText,
    ocrConfidence,
    ocrError,
    extractImageOCR
  };
}

export default useOCR;
