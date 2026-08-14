import React from 'react';
import { Activity, Plus, AlertCircle, CheckCircle2, Crosshair } from 'lucide-react';
import EditableBiomarkerRow from './EditableBiomarkerRow';

export default function BiomarkerTable({ 
  tests = [], 
  selectedTestId,
  onSelectTest,
  onUpdateTest, 
  onDeleteTest, 
  onAddTest,
  onToggleConfirm 
}) {
  const confirmedCount = tests.filter(t => t.isConfirmed).length;

  return (
    <div className="biomarker-table-root">
      
      <div className="table-header-row">
        <div className="table-title-wrap">
          <Activity size={17} className="table-header-icon" />
          <h3 className="table-title">Extracted Laboratory Parameters</h3>
          <span className="biomarker-count-pill">{tests.length} Parameters</span>
          {confirmedCount > 0 && (
            <span className="biomarker-confirmed-pill">
              <CheckCircle2 size={12} />
              <span>{confirmedCount} Verified</span>
            </span>
          )}
        </div>

        <button 
          type="button" 
          className="btn btn-secondary btn-add-param" 
          onClick={onAddTest}
        >
          <Plus size={14} />
          <span>Add Parameter</span>
        </button>
      </div>

      <div className="table-interactive-hint">
        <Crosshair size={13} className="hint-icon" />
        <span>Click any row to visually locate and inspect the exact bounding box in the original document.</span>
      </div>

      <div className="table-responsive-wrapper">
        <table className="clinical-parameters-table">
          <thead>
            <tr>
              <th>Parameter Name</th>
              <th>Value</th>
              <th>Unit</th>
              <th>Reference Range</th>
              <th>Confidence</th>
              <th className="th-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tests.length > 0 ? (
              tests.map((test) => (
                <EditableBiomarkerRow
                  key={test.id}
                  test={test}
                  isSelected={selectedTestId === test.id}
                  onSelect={onSelectTest}
                  onUpdate={onUpdateTest}
                  onDelete={onDeleteTest}
                  onToggleConfirm={onToggleConfirm}
                />
              ))
            ) : (
              <tr>
                <td colSpan={6} className="empty-table-cell">
                  <div className="empty-table-content">
                    <AlertCircle size={20} className="empty-table-icon" />
                    <span>No parameters detected in table. Click <strong>Add Parameter</strong> to insert manually.</span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
