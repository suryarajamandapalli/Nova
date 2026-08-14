import React from 'react';
import { CheckCircle2, Loader2, Circle } from 'lucide-react';

export default function ProcessingStepper({ currentStageIndex, stages, subText }) {
  return (
    <div className="processing-stepper-container">
      <div className="stepper-track-list">
        {stages.map((stage, idx) => {
          const isCompleted = idx < currentStageIndex;
          const isCurrent = idx === currentStageIndex;
          const isPending = idx > currentStageIndex;

          return (
            <div 
              key={idx} 
              className={`stepper-item-row ${isCompleted ? 'completed' : ''} ${isCurrent ? 'active' : ''} ${isPending ? 'pending' : ''}`}
            >
              <div className="stepper-icon-box">
                {isCompleted && <CheckCircle2 size={18} className="step-done-icon" />}
                {isCurrent && <Loader2 size={18} className="step-spin-icon animate-spin" />}
                {isPending && <Circle size={14} className="step-pending-icon" />}
              </div>
              <div className="stepper-label-block">
                <span className="stepper-title">{stage.label}</span>
                {isCurrent && subText && (
                  <span className="stepper-subtext">{subText}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
