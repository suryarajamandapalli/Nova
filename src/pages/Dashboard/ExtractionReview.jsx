import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLabReportSession } from '../../context/LabReportContext';
import DocumentViewer from '../../components/DocumentIntelligence/DocumentViewer';
import PatientInfoCard from '../../components/DocumentIntelligence/PatientInfoCard';
import BiomarkerTable from '../../components/DocumentIntelligence/BiomarkerTable';
import '../../components/DocumentIntelligence/DocumentIntelligence.css';

export default function ExtractionReview() {
  const { activeFile, fileMeta, extractionResult, resetSession } = useLabReportSession();
  const navigate = useNavigate();

  const [patient, setPatient] = useState({
    name: '',
    age: '',
    gender: '',
    patientId: '',
    collectionDate: '',
    reportDate: '',
    referredBy: ''
  });

  const [laboratory, setLaboratory] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const [tests, setTests] = useState([]);
  const [selectedTestId, setSelectedTestId] = useState(null);
  const [activeHighlightBox, setActiveHighlightBox] = useState(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    if (!extractionResult && !activeFile) {
      navigate('/dashboard/reports', { replace: true });
      return;
    }

    if (extractionResult) {
      setPatient(extractionResult.patient || {});
      setLaboratory(extractionResult.laboratory || {});
      const initialTests = extractionResult.tests || [];
      setTests(initialTests);

      if (initialTests.length > 0) {
        setSelectedTestId(initialTests[0].id);
        setActiveHighlightBox(initialTests[0].highlightBox || null);
      }
    }
  }, [extractionResult, activeFile, navigate]);

  const handleSelectTest = (test) => {
    setSelectedTestId(test.id);
    setActiveHighlightBox(test.highlightBox || null);
  };

  const handleChangePatient = (field, val) => {
    setPatient(prev => ({ ...prev, [field]: val }));
  };

  const handleChangeLab = (field, val) => {
    setLaboratory(prev => ({ ...prev, [field]: val }));
  };

  const handleUpdateTest = (id, updatedTest) => {
    setTests(prev => prev.map(t => t.id === id ? updatedTest : t));
  };

  const handleDeleteTest = (id) => {
    setTests(prev => prev.filter(t => t.id !== id));
    if (selectedTestId === id) {
      setSelectedTestId(null);
      setActiveHighlightBox(null);
    }
  };

  const handleToggleConfirm = (id) => {
    setTests(prev => prev.map(t => t.id === id ? { ...t, isConfirmed: !t.isConfirmed } : t));
  };

  const handleAddTest = () => {
    const newTest = {
      id: `bio_manual_${Date.now()}`,
      name: 'New Test Parameter',
      shortName: '',
      category: 'General',
      value: 0,
      unit: 'mg/dL',
      referenceMin: null,
      referenceMax: null,
      referenceText: '',
      confidence: 100,
      status: 'Unknown',
      highlightBox: null,
      isConfirmed: true
    };
    setTests(prev => [newTest, ...prev]);
    setSelectedTestId(newTest.id);
    setActiveHighlightBox(null);
  };

  const handleConfirmExtraction = () => {
    const finalizedRecord = {
      id: `rep_${Date.now()}`,
      fileName: fileMeta.name,
      fileSize: fileMeta.size,
      fileType: fileMeta.type,
      uploadedAt: new Date().toISOString(),
      patient,
      laboratory,
      tests,
      rawText: extractionResult?.rawText || ''
    };

    // Save finalized record into local application state / localStorage
    try {
      const existing = JSON.parse(localStorage.getItem('nova_extracted_reports') || '[]');
      existing.unshift(finalizedRecord);
      localStorage.setItem('nova_extracted_reports', JSON.stringify(existing));
    } catch (e) {
      console.warn("Error storing report to local state:", e);
    }

    setIsConfirmed(true);
    setTimeout(() => {
      resetSession();
      navigate('/dashboard/reports');
    }, 1200);
  };

  const handleGoBack = () => {
    resetSession();
    navigate('/dashboard/reports');
  };

  return (
    <div className="extraction-review-root">
      
      {/* Header Bar */}
      <div className="review-header-bar">
        <div className="review-title-block">
          <h1 className="review-page-title">Clinical Extraction Review</h1>
          <p className="review-page-sub">
            Deterministic table extraction with physiological verification. Click any row to inspect original document coordinates.
          </p>
        </div>
      </div>

      {/* 2-Column Split Layout */}
      <div className="review-split-grid">
        
        {/* Left Column: Interactive Original Document Viewer with Coordinate Highlights */}
        <div className="review-left-column">
          <DocumentViewer
            file={activeFile}
            previewURL={fileMeta.previewURL}
            fileName={fileMeta.name}
            fileType={fileMeta.type}
            pageImages={extractionResult?.pageImages || []}
            highlightBox={activeHighlightBox}
          />
        </div>

        {/* Right Column: Extracted Structured Information (Editable) */}
        <div className="review-right-column extracted-info-panel-stage">
          
          {/* Patient and Lab Details Card */}
          <PatientInfoCard
            patient={patient}
            laboratory={laboratory}
            onChangePatient={handleChangePatient}
            onChangeLab={handleChangeLab}
          />

          {/* Biomarkers Table */}
          <BiomarkerTable
            tests={tests}
            selectedTestId={selectedTestId}
            onSelectTest={handleSelectTest}
            onUpdateTest={handleUpdateTest}
            onDeleteTest={handleDeleteTest}
            onAddTest={handleAddTest}
            onToggleConfirm={handleToggleConfirm}
          />

          {/* Bottom Confirmation Bar */}
          <div className="review-actions-bar">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={handleGoBack}
              disabled={isConfirmed}
            >
              <ArrowLeft size={16} />
              <span>Go Back</span>
            </button>

            <button 
              type="button" 
              className="btn btn-primary btn-confirm-extraction" 
              onClick={handleConfirmExtraction}
              disabled={isConfirmed}
            >
              {isConfirmed ? (
                <>
                  <CheckCircle2 size={18} />
                  <span>Extraction Confirmed & Saved</span>
                </>
              ) : (
                <>
                  <span>Confirm Extraction</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
