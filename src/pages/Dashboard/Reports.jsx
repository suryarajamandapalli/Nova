import React from 'react';
import { useNavigate } from 'react-router-dom';
import useFileUpload from '../../hooks/useFileUpload';
import { useLabReportSession } from '../../context/LabReportContext';
import UploadCard from '../../components/LabReports/UploadCard';
import SelectedFileCard from '../../components/LabReports/SelectedFileCard';
import InformationPanel from '../../components/LabReports/InformationPanel';
import '../../components/LabReports/LabReports.css';

export default function Reports() {
  const {
    selectedFile,
    fileName,
    fileSize,
    fileType,
    previewURL,
    dateSelected,
    validationError,
    handleFileSelect,
    removeFile
  } = useFileUpload();

  const { setActiveFile, setFileMeta } = useLabReportSession();
  const navigate = useNavigate();

  const handleContinueToProcess = () => {
    if (!selectedFile) return;

    // Set file in persistent session
    setActiveFile(selectedFile);
    setFileMeta({
      name: fileName,
      size: fileSize,
      type: fileType,
      previewURL: previewURL || (selectedFile.type === 'application/pdf' ? URL.createObjectURL(selectedFile) : null),
      dateSelected
    });

    // Navigate to processing pipeline
    navigate('/dashboard/reports/process');
  };

  return (
    <div className="lab-reports-workspace">
      
      {/* Workspace Header */}
      <header className="lab-reports-header">
        <h1 className="lab-reports-title">Laboratory Reports</h1>
        <p className="lab-reports-subtitle">
          Every insight NOVA generates begins with trustworthy medical data. Upload your laboratory reports to start building your Digital Health Twin.
        </p>
      </header>

      {/* Main 2-Column Workspace */}
      <div className="lab-reports-grid">
        
        {/* Left Column: Upload Dropzone OR Selected File Card */}
        <div className="lab-reports-main-stage">
          {!selectedFile ? (
            <UploadCard 
              onFileSelect={handleFileSelect} 
              validationError={validationError} 
            />
          ) : (
            <SelectedFileCard
              fileName={fileName}
              fileSize={fileSize}
              fileType={fileType}
              dateSelected={dateSelected}
              previewURL={previewURL}
              onRemove={removeFile}
              onReplace={handleFileSelect}
              onContinue={handleContinueToProcess}
            />
          )}
        </div>

        {/* Right Column: Educational Clinical Information Panel */}
        <div className="lab-reports-side-panel">
          <InformationPanel />
        </div>

      </div>

    </div>
  );
}
