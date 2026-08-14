import { useState, useCallback } from 'react';
import { parseClinicalDocument } from '../utils/clinicalParser';

export function useBiomarkerParser() {
  const [parsedData, setParsedData] = useState(null);
  const [isParsing, setIsParsing] = useState(false);

  const parseDocumentText = useCallback((rawText) => {
    setIsParsing(true);
    try {
      const result = parseClinicalDocument(rawText);
      setParsedData(result);
      return result;
    } catch (err) {
      console.warn("Biomarker parsing error:", err);
      throw err;
    } finally {
      setIsParsing(false);
    }
  }, []);

  return {
    parsedData,
    setParsedData,
    isParsing,
    parseDocumentText
  };
}

export default useBiomarkerParser;
