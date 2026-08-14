// Supported file types and size limit constants
export const ALLOWED_EXTENSIONS = ['pdf', 'png', 'jpg', 'jpeg'];
export const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/jpg'
];
export const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024; // 20 MB

/**
 * Format bytes into human-readable string (KB/MB)
 */
export function formatFileSize(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

/**
 * Validate a file object against format and size constraints
 */
export function validateLabReportFile(file) {
  if (!file) {
    return { isValid: false, error: 'No file was selected.' };
  }

  // Check file extension
  const extension = file.name.split('.').pop()?.toLowerCase() || '';
  const isAllowedExt = ALLOWED_EXTENSIONS.includes(extension);
  const isAllowedMime = ALLOWED_MIME_TYPES.includes(file.type) || isAllowedExt;

  if (!isAllowedExt && !isAllowedMime) {
    return {
      isValid: false,
      error: `Unsupported file format (.${extension || 'unknown'}). Please upload a PDF, PNG, JPG, or JPEG file.`
    };
  }

  // Check file size limit (20MB)
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      isValid: false,
      error: `File exceeds maximum size of 20 MB (${formatFileSize(file.size)}). Please select a smaller report.`
    };
  }

  return {
    isValid: true,
    fileTypeLabel: extension.toUpperCase() === 'PDF' ? 'PDF Document' : `${extension.toUpperCase()} Image`
  };
}
