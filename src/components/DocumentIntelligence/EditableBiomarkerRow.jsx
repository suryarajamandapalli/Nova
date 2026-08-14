import React, { useState } from 'react';
import { Edit2, Check, Trash2, X, CheckCircle, Crosshair, HelpCircle } from 'lucide-react';

export default function EditableBiomarkerRow({ 
  test, 
  isSelected,
  onSelect,
  onUpdate, 
  onDelete,
  onToggleConfirm 
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: test.name || '',
    value: test.value !== undefined && test.value !== null ? test.value : '',
    unit: test.unit || '',
    referenceText: test.referenceText || ''
  });

  const handleSave = (e) => {
    e.stopPropagation();
    const val = parseFloat(editForm.value);
    onUpdate(test.id, {
      ...test,
      name: editForm.name.trim(),
      value: isNaN(val) ? editForm.value : val,
      unit: editForm.unit.trim(),
      referenceText: editForm.referenceText.trim()
    });
    setIsEditing(false);
  };

  const handleCancel = (e) => {
    e.stopPropagation();
    setEditForm({
      name: test.name || '',
      value: test.value !== undefined && test.value !== null ? test.value : '',
      unit: test.unit || '',
      referenceText: test.referenceText || ''
    });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <tr className="biomarker-row editing-row" onClick={(e) => e.stopPropagation()}>
        <td>
          <input
            type="text"
            className="row-edit-input"
            value={editForm.name}
            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
            placeholder="Test Parameter"
          />
        </td>
        <td>
          <input
            type="text"
            className="row-edit-input value-input"
            value={editForm.value}
            onChange={(e) => setEditForm({ ...editForm, value: e.target.value })}
            placeholder="Result"
          />
        </td>
        <td>
          <input
            type="text"
            className="row-edit-input unit-input"
            value={editForm.unit}
            onChange={(e) => setEditForm({ ...editForm, unit: e.target.value })}
            placeholder="Unit (e.g. g/dL)"
          />
        </td>
        <td>
          <input
            type="text"
            className="row-edit-input range-input"
            value={editForm.referenceText}
            onChange={(e) => setEditForm({ ...editForm, referenceText: e.target.value })}
            placeholder="Reference Range"
          />
        </td>
        <td>
          <span className="confidence-badge conf-high">
            {test.confidence || 90}%
          </span>
        </td>
        <td className="row-actions-cell">
          <button 
            type="button" 
            className="btn-row-action btn-row-save" 
            onClick={handleSave} 
            title="Save changes"
          >
            <Check size={14} />
          </button>
          <button 
            type="button" 
            className="btn-row-action btn-row-cancel" 
            onClick={handleCancel} 
            title="Cancel editing"
          >
            <X size={14} />
          </button>
        </td>
      </tr>
    );
  }

  const conf = test.confidence || 85;
  const confClass = conf >= 85 ? 'conf-high' : conf >= 70 ? 'conf-med' : 'conf-low';

  return (
    <tr 
      className={`biomarker-row ${isSelected ? 'row-selected-highlight' : ''} ${test.isConfirmed ? 'row-confirmed-state' : ''}`}
      onClick={() => onSelect(test)}
    >
      <td className="test-name-cell">
        <div className="name-with-coord">
          {test.highlightBox && (
            <Crosshair size={13} className="coord-pin-icon" title="Click to view exact PDF coordinate" />
          )}
          <div>
            <strong>{test.name}</strong>
            {test.shortName && test.shortName !== test.name && (
              <span className="test-alias-tag">({test.shortName})</span>
            )}
          </div>
        </div>
      </td>

      <td className="test-value-cell">
        <span className="value-number">{test.value}</span>
      </td>

      <td className="test-unit-cell">
        <span className="unit-label">{test.unit || '—'}</span>
      </td>

      <td className="test-range-cell">
        <span className="range-label">{test.referenceText || '—'}</span>
      </td>

      <td className="test-conf-cell">
        <span className={`confidence-badge ${confClass}`} title={`Deterministic validation score: ${conf}%`}>
          {conf}%
        </span>
      </td>

      <td className="row-actions-cell" onClick={(e) => e.stopPropagation()}>
        {/* Confirm Checkmark Button */}
        <button 
          type="button" 
          className={`btn-row-action ${test.isConfirmed ? 'btn-confirmed-active' : ''}`} 
          onClick={() => onToggleConfirm(test.id)} 
          title={test.isConfirmed ? "Confirmed parameter" : "Mark as verified"}
        >
          <CheckCircle size={14} />
        </button>

        {/* Edit Button */}
        <button 
          type="button" 
          className="btn-row-action" 
          onClick={() => setIsEditing(true)} 
          title="Edit Parameter"
        >
          <Edit2 size={13} />
        </button>

        {/* Delete Button */}
        <button 
          type="button" 
          className="btn-row-action btn-delete-action" 
          onClick={() => onDelete(test.id)} 
          title="Delete Parameter"
        >
          <Trash2 size={13} />
        </button>
      </td>
    </tr>
  );
}
