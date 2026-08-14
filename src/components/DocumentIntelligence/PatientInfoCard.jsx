import React from 'react';
import { User, Building2, Calendar, Stethoscope, Hash, Edit3 } from 'lucide-react';

export default function PatientInfoCard({ patient = {}, laboratory = {}, onChangePatient, onChangeLab }) {
  return (
    <div className="patient-info-card-root">
      
      <div className="section-header-row">
        <div className="section-title-wrap">
          <User size={17} className="section-header-icon" />
          <h3 className="section-title">Patient & Laboratory Information</h3>
        </div>
        <span className="section-editable-hint">
          <Edit3 size={13} />
          <span>Editable Fields</span>
        </span>
      </div>

      <div className="patient-fields-grid">
        
        {/* Patient Name */}
        <div className="field-group">
          <label>Patient Name</label>
          <input
            type="text"
            className="clean-field-input"
            placeholder="e.g. John Doe"
            value={patient.name || ''}
            onChange={(e) => onChangePatient('name', e.target.value)}
          />
        </div>

        {/* Age & Gender */}
        <div className="field-group-split">
          <div className="field-group">
            <label>Age</label>
            <input
              type="text"
              className="clean-field-input"
              placeholder="e.g. 34"
              value={patient.age || ''}
              onChange={(e) => onChangePatient('age', e.target.value)}
            />
          </div>
          <div className="field-group">
            <label>Gender</label>
            <select
              className="clean-field-input select-input"
              value={patient.gender || ''}
              onChange={(e) => onChangePatient('gender', e.target.value)}
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* Patient ID / UHID */}
        <div className="field-group">
          <label>Patient ID / Barcode</label>
          <input
            type="text"
            className="clean-field-input"
            placeholder="e.g. PID-98421"
            value={patient.patientId || ''}
            onChange={(e) => onChangePatient('patientId', e.target.value)}
          />
        </div>

        {/* Laboratory Name */}
        <div className="field-group">
          <label>Diagnostic Center / Lab</label>
          <input
            type="text"
            className="clean-field-input"
            placeholder="e.g. Metropolis Healthcare"
            value={laboratory.name || ''}
            onChange={(e) => onChangeLab('name', e.target.value)}
          />
        </div>

        {/* Collection Date */}
        <div className="field-group">
          <label>Sample Date</label>
          <input
            type="text"
            className="clean-field-input"
            placeholder="e.g. 14/08/2026"
            value={patient.collectionDate || ''}
            onChange={(e) => onChangePatient('collectionDate', e.target.value)}
          />
        </div>

        {/* Referred By */}
        <div className="field-group">
          <label>Referring Physician</label>
          <input
            type="text"
            className="clean-field-input"
            placeholder="e.g. Dr. A. Sharma"
            value={patient.referredBy || ''}
            onChange={(e) => onChangePatient('referredBy', e.target.value)}
          />
        </div>

      </div>

    </div>
  );
}
