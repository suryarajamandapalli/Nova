import { useState, useCallback } from 'react';
import { extractTextFromPDF } from '../utils/pdfReader';

export function usePDFExtraction() {
  const [isExtracting, setIsExtracting] = useState(false);
  const [pdfText, setPdfText] = useState('');
  const [error, setError] = useState(null);

  const extractPDF = useCallback(async (file, onProgress) => {
    setIsExtracting(true);
    setError(null);
    try {
      const result = await extractTextFromPDF(file, onProgress);
      setPdfText(result.fullText);
      return result;
    } catch (err) {
      console.warn("PDF extraction error:", err);
      setError(err.message || 'Failed to extract PDF text');
      throw err;
    } finally {
      setIsExtracting(false);
    }
  }, []);

  return {
    isExtracting,
    pdfText,
    error,
    extractPDF
  };
}

export default usePDFExtraction;
