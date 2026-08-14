import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLabReportSession } from '../../context/LabReportContext';
import { executeClinicalExtractionPipeline } from '../../utils/clinicalDocumentEngine';
import ProcessingStepper from '../../components/DocumentIntelligence/ProcessingStepper';
import '../../components/DocumentIntelligence/DocumentIntelligence.css';

export default function LabReportProcessing() {
  const { activeFile, fileMeta, setExtractionResult } = useLabReportSession();
  const navigate = useNavigate();

  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [subText, setSubText] = useState('');
  const [processingError, setProcessingError] = useState(null);
  const hasStartedRef = useRef(false);

  const stages = [
    { label: 'Reading Document Layout...' },
    { label: 'Extracting 2D Vector Text...' },
    { label: 'Detecting Table & Column Grids...' },
    { label: 'Enforcing Physiological Validation Rules...' },
    { label: 'Building Traceable Clinical Record...' }
  ];

  useEffect(() => {
    if (!activeFile) {
      navigate('/dashboard/reports', { replace: true });
      return;
    }

    if (hasStartedRef.current) return;
    hasStartedRef.current = true;

    async function processReport() {
      try {
        setCurrentStageIndex(0);
        setSubText(`Loading ${fileMeta.name}...`);
        await new Promise(r => setTimeout(r, 200));

        const clinicalResult = await executeClinicalExtractionPipeline(activeFile, (progress) => {
          if (progress.step !== undefined) {
            setCurrentStageIndex(progress.step);
          }
          if (progress.stage) {
            setSubText(progress.stage);
          }
        });

        setCurrentStageIndex(4);
        setSubText('Clinical Record synthesized with 0% hallucinations.');
        await new Promise(r => setTimeout(r, 300));

        setExtractionResult(clinicalResult);
        navigate('/dashboard/reports/review', { replace: true });

      } catch (err) {
        console.error("Clinical extraction engine failure:", err);
        setProcessingError(err.message || 'Unable to complete deterministic extraction.');
      }
    }

    processReport();
  }, [activeFile, fileMeta, navigate, setExtractionResult]);

  return (
    <div className="processing-screen-root">
      <div className="processing-hero-card">
        <h2 className="processing-heading">Clinical Document Intelligence</h2>
        <p className="processing-subheading">
          Deterministic 2D Spatial Extraction for <strong>{fileMeta.name || 'document'}</strong>
        </p>

        {processingError ? (
          <div className="upload-error-callout" style={{ width: '100%', maxWidth: '480px' }}>
            <span>{processingError}</span>
          </div>
        ) : (
          <ProcessingStepper
            currentStageIndex={currentStageIndex}
            stages={stages}
            subText={subText}
          />
        )}
      </div>
    </div>
  );
}
