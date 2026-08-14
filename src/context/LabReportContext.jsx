import React, { createContext, useContext, useState } from 'react';

const LabReportContext = createContext();

export function LabReportProvider({ children }) {
  const [activeFile, setActiveFile] = useState(null);
  const [fileMeta, setFileMeta] = useState({
    name: '',
    size: '',
    type: '',
    previewURL: null,
    dateSelected: ''
  });
  const [extractionResult, setExtractionResult] = useState(null);

  const resetSession = () => {
    if (fileMeta.previewURL) {
      URL.revokeObjectURL(fileMeta.previewURL);
    }
    setActiveFile(null);
    setFileMeta({
      name: '',
      size: '',
      type: '',
      previewURL: null,
      dateSelected: ''
    });
    setExtractionResult(null);
  };

  return (
    <LabReportContext.Provider
      value={{
        activeFile,
        setActiveFile,
        fileMeta,
        setFileMeta,
        extractionResult,
        setExtractionResult,
        resetSession
      }}
    >
      {children}
    </LabReportContext.Provider>
  );
}

export function useLabReportSession() {
  const context = useContext(LabReportContext);
  if (!context) {
    throw new Error('useLabReportSession must be used within a LabReportProvider');
  }
  return context;
}
