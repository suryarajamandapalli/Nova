import React from 'react';
import { Check, ShieldCheck, HelpCircle } from 'lucide-react';

export default function InformationPanel() {
  const clinicalPoints = [
    'Blood Tests',
    'Vitamin Reports',
    'Lipid Profile',
    'CBC (Complete Blood Count)',
    'Thyroid Function Panel',
    'Liver Function (LFT)',
    'Kidney Function (KFT)',
    'Diabetes & HbA1c Screening'
  ];

  return (
    <aside className="lab-info-panel" aria-label="Educational information about lab reports">
      
      {/* Title */}
      <div className="info-panel-header">
        <h3 className="info-panel-title">Why Lab Reports?</h3>
      </div>

      {/* Explanation */}
      <p className="info-panel-desc">
        Laboratory reports contain objective clinical measurements that help NOVA understand your physiological trajectory over time.
      </p>

      {/* Clinical Bullet Points */}
      <div className="info-points-list">
        {clinicalPoints.map((point, index) => (
          <div key={index} className="info-point-row">
            <div className="info-check-badge">
              <Check size={13} className="info-check-icon" />
            </div>
            <span className="info-point-label">{point}</span>
          </div>
        ))}
      </div>

      {/* Privacy Notice */}
      <div className="info-panel-privacy-footer">
        <ShieldCheck size={16} className="privacy-shield-icon" />
        <span>Strict client-side handling. Your documents remain private and protected under zero-knowledge standards.</span>
      </div>

    </aside>
  );
}
