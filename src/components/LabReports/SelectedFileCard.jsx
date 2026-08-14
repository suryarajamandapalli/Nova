import React, { useRef } from 'react';
import { 
  FileText, 
  Trash2, 
  RefreshCw, 
  ArrowRight, 
  CheckCircle2
} from 'lucide-react';

export default function SelectedFileCard({ 
  fileName, 
  fileSize, 
  fileType, 
  dateSelected, 
  previewURL, 
  onRemove, 
  onReplace,
  onContinue
}) {
  const replaceInputRef = useRef(null);

  const handleReplaceChange = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onReplace(files[0]);
    }
    e.target.value = '';
  };

  return (
    <div className="selected-file-card-root">
      
      {/* Hidden File Input for Replace */}
      <input
        ref={replaceInputRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
        onChange={handleReplaceChange}
        style={{ display: 'none' }}
        aria-label="Replace laboratory report file"
      />

      {/* Top Header Card */}
      <div className="selected-file-body">
        
        {/* Visual Preview / Icon Box */}
        <div className="file-preview-container">
          {previewURL ? (
            <img src={previewURL} alt={`Preview of ${fileName}`} className="file-image-preview" />
          ) : (
            <div className="file-pdf-placeholder">
              <FileText size={36} className="pdf-doc-icon" strokeWidth={1.5} />
              <span className="pdf-unavailable-tag">PDF Document</span>
              <span className="pdf-micro-note">Preview unavailable</span>
            </div>
          )}
        </div>

        {/* File Metadata */}
        <div className="file-meta-details">
          
          <div className="file-meta-top-row">
            <div className="file-title-block">
              <h3 className="selected-file-name" title={fileName}>{fileName}</h3>
              <span className="selected-file-type-badge">{fileType}</span>
            </div>
            
            {/* Status Badge */}
            <div className="file-status-pill">
              <CheckCircle2 size={13} className="status-check-icon" />
              <span>Ready to Process</span>
            </div>
          </div>

          {/* Details Grid */}
          <div className="file-attributes-row">
            <div className="attribute-item">
              <span className="attr-label">File Size</span>
              <span className="attr-value">{fileSize}</span>
            </div>
            <div className="attribute-item">
              <span className="attr-label">Date Selected</span>
              <span className="attr-value">{dateSelected}</span>
            </div>
            <div className="attribute-item">
              <span className="attr-label">Security</span>
              <span className="attr-value">Local Memory Enclave</span>
            </div>
          </div>

        </div>

      </div>

      {/* Action Toolbar */}
      <div className="selected-file-actions-bar">
        
        <div className="left-actions-group">
          <button 
            type="button" 
            className="btn btn-outline-danger" 
            onClick={onRemove}
            aria-label="Remove selected report"
          >
            <Trash2 size={15} />
            <span>Remove</span>
          </button>

          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={() => replaceInputRef.current?.click()}
            aria-label="Replace selected report"
          >
            <RefreshCw size={15} />
            <span>Replace</span>
          </button>
        </div>

        <button 
          type="button" 
          className="btn btn-primary btn-continue-upload"
          onClick={onContinue}
          aria-label="Continue with selected report"
        >
          <span>Continue</span>
          <ArrowRight size={16} />
        </button>

      </div>

    </div>
  );
}
