import { useState, useCallback, useEffect } from 'react';
import { validateLabReportFile, formatFileSize } from '../components/LabReports/FileValidation';

export function useFileUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [fileType, setFileType] = useState('');
  const [previewURL, setPreviewURL] = useState(null);
  const [dateSelected, setDateSelected] = useState('');
  const [validationError, setValidationError] = useState('');
  const [uploadStatus, setUploadStatus] = useState('idle'); // 'idle' | 'ready'

  // Clean up object URLs on unmount or file change
  useEffect(() => {
    return () => {
      if (previewURL) {
        URL.revokeObjectURL(previewURL);
      }
    };
  }, [previewURL]);

  const handleFileSelect = useCallback((file) => {
    setValidationError('');

    if (!file) return;

    const validation = validateLabReportFile(file);
    if (!validation.isValid) {
      setValidationError(validation.error);
      return false;
    }

    // Revoke previous URL if any
    if (previewURL) {
      URL.revokeObjectURL(previewURL);
      setPreviewURL(null);
    }

    // Set local file state
    setSelectedFile(file);
    setFileName(file.name);
    setFileSize(formatFileSize(file.size));
    setFileType(validation.fileTypeLabel || 'Document');
    
    // Formatted current selection date
    const now = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date());
    setDateSelected(now);

    // If image, create temporary local object URL for preview
    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreviewURL(url);
    } else {
      setPreviewURL(null);
    }

    setUploadStatus('ready');
    return true;
  }, [previewURL]);

  const removeFile = useCallback(() => {
    if (previewURL) {
      URL.revokeObjectURL(previewURL);
    }
    setSelectedFile(null);
    setFileName('');
    setFileSize('');
    setFileType('');
    setPreviewURL(null);
    setDateSelected('');
    setValidationError('');
    setUploadStatus('idle');
  }, [previewURL]);

  return {
    selectedFile,
    fileName,
    fileSize,
    fileType,
    previewURL,
    dateSelected,
    validationError,
    uploadStatus,
    handleFileSelect,
    removeFile,
    setValidationError
  };
}

export default useFileUpload;
