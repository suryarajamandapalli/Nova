import React, { useRef, useState } from 'react';
import { UploadCloud, FileUp, AlertCircle } from 'lucide-react';

export default function UploadCard({ onFileSelect, validationError }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer?.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
    // reset input value so re-selecting the same file triggers change
    e.target.value = '';
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerFileInput();
    }
  };

  return (
    <div className="upload-card-wrapper">
      
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
        onChange={handleFileInputChange}
        style={{ display: 'none' }}
        aria-label="Upload laboratory report file"
      />

      {/* Main Upload Dropzone Area */}
      <div
        className={`upload-hero-card ${isDragging ? 'dragging-active' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerFileInput}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label="Upload Your First Lab Report. Click or drag and drop a PDF, PNG, JPG, or JPEG file."
      >
        
        {/* Simple Line Illustration Icon */}
        <div className="upload-icon-container">
          <UploadCloud size={38} className="upload-line-icon" strokeWidth={1.5} />
        </div>

        {/* Content Details */}
        <div className="upload-text-content">
          <h2 className="upload-card-title">Upload Your First Lab Report</h2>
          <p className="upload-card-subtitle">
            Supported formats: <strong>PDF, PNG, JPG, JPEG</strong> • Maximum size: <strong>20 MB</strong>
          </p>
        </div>

        {/* Action Controls */}
        <div className="upload-cta-cluster">
          <button 
            type="button" 
            className="btn btn-primary btn-choose-file"
            onClick={(e) => {
              e.stopPropagation();
              triggerFileInput();
            }}
          >
            <FileUp size={16} />
            <span>Choose File</span>
          </button>
          <span className="upload-drag-hint">or drag and drop your report here</span>
        </div>

      </div>

      {/* Elegant Inline Validation Error */}
      {validationError && (
        <div className="upload-error-callout" role="alert">
          <AlertCircle size={16} className="error-alert-icon" />
          <span>{validationError}</span>
        </div>
      )}

    </div>
  );
}
