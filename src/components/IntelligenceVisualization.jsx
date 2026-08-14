import React, { useState } from 'react';
import './IntelligenceVisualization.css';

export default function IntelligenceVisualization() {
  const [activeObs, setActiveObs] = useState(3); // Default to current

  const observations = [
    {
      id: 0,
      label: 'Observation 01',
      date: 'Jan 2024',
      status: 'Normal Baseline',
      desc: 'Initial baseline recorded. Biomarkers, sleep, and activity metrics within physiological target bounds.',
      color: '#385399',
      metrics: [
        { name: 'Lymphocytes', value: '1.9 K/uL', status: 'Optimal' },
        { name: 'Fatigue Score', value: 'Low', status: 'Optimal' },
        { name: 'Sleep Quality', value: '82%', status: 'Optimal' }
      ]
    },
    {
      id: 1,
      label: 'Observation 02',
      date: 'Aug 2024',
      status: 'Subtle Shift',
      desc: 'Minor elevation in inflammatory markers and reports of afternoon fatigue. Single indicators remain within high-normal bounds, but a joint shift is noted.',
      color: '#385399',
      metrics: [
        { name: 'Lymphocytes', value: '2.1 K/uL', status: 'High Normal' },
        { name: 'Fatigue Score', value: 'Mild', status: 'Normal' },
        { name: 'Sleep Quality', value: '74%', status: 'Muted' }
      ]
    },
    {
      id: 2,
      label: 'Observation 03',
      date: 'Mar 2025',
      status: 'Pattern Recognition',
      desc: 'Biomarker indices display a co-dependent upward slope coupled with declining sleep efficiency. NOVA highlights early warning deviation from personal baseline.',
      color: '#ED1B24',
      metrics: [
        { name: 'Lymphocytes', value: '2.4 K/uL', status: 'Elevated' },
        { name: 'Fatigue Score', value: 'Moderate', status: 'Attention' },
        { name: 'Sleep Quality', value: '65%', status: 'Attention' }
      ]
    },
    {
      id: 3,
      label: 'Current Status',
      date: 'Oct 2025',
      status: 'Stabilization / Action',
      desc: 'Consultation insight compiled for primary care review. Preventive lifestyle adjustments and clinical discussion initiated.',
      color: '#23408E',
      metrics: [
        { name: 'Lymphocytes', value: '2.0 K/uL', status: 'Optimal' },
        { name: 'Fatigue Score', value: 'Low', status: 'Optimal' },
        { name: 'Sleep Quality', value: '78%', status: 'Normal' }
      ]
    }
  ];

  return (
    <section className="section visualization-section">
      <div className="container">
        <div className="visualization-header">
          <span className="eyebrow">Interactive System</span>
          <h2 className="section-title">From scattered signals to a clearer picture.</h2>
          <p className="section-desc">
            NOVA is a clinical decision-support pipeline. We combine raw clinical logs and patient observations to trace a longitudinal health trajectory.
          </p>
        </div>

        {/* Pipeline Diagram */}
        <div className="pipeline-container">
          <div className="pipeline-inputs">
            <div className="pipeline-node node-input font-mono">LAB DATA</div>
            <div className="pipeline-node node-input font-mono">SYMPTOMS</div>
            <div className="pipeline-node node-input font-mono">HISTORY</div>
            <div className="pipeline-node node-input font-mono">CONTEXT</div>
          </div>
          
          <div className="pipeline-connector">
            <svg className="connector-svg" viewBox="0 0 160 120" fill="none">
              <path d="M 10 15 C 60 15, 70 60, 150 60" stroke="#CCCCCC" strokeWidth="1.5" />
              <path d="M 10 45 C 60 45, 70 60, 150 60" stroke="#CCCCCC" strokeWidth="1.5" />
              <path d="M 10 75 C 60 75, 70 60, 150 60" stroke="#CCCCCC" strokeWidth="1.5" />
              <path d="M 10 105 C 60 105, 70 60, 150 60" stroke="#CCCCCC" strokeWidth="1.5" />
              {/* Pulsing signal dots flowing */}
              <circle cx="150" cy="60" r="3" fill="#23408E">
                <animate attributeName="cx" values="10;150" dur="3s" repeatCount="indefinite" />
                <animate attributeName="cy" values="45;60" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="150" cy="60" r="3" fill="#ED1B24">
                <animate attributeName="cx" values="10;150" dur="2.2s" repeatCount="indefinite" />
                <animate attributeName="cy" values="75;60" dur="2.2s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>

          <div className="pipeline-core">
            <div className="nova-engine-hub">
              <div className="hub-core">NOVA</div>
              <div className="hub-ring"></div>
            </div>
          </div>

          <div className="pipeline-connector">
            <svg className="connector-svg" viewBox="0 0 160 120" fill="none">
              <path d="M 10 60 H 150" stroke="#23408E" strokeWidth="2.5" />
              <circle cx="10" cy="60" r="3" fill="#23408E">
                <animate attributeName="cx" values="10;150" dur="2s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>

          <div className="pipeline-outputs">
            <div className="pipeline-node node-output font-mono">HEALTH TRAJECTORY</div>
          </div>
        </div>

        {/* Trajectory Interactive Chart */}
        <div className="trajectory-chart-container">
          <div className="chart-header">
            <h3>Longitudinal Health Trajectory</h3>
            <span className="chart-info-text">Click on data points to view detailed observation parameters</span>
          </div>

          <div className="chart-layout">
            {/* SVG Interactive Line Chart */}
            <div className="chart-visual">
              <div className="visual-grid-bg"></div>
              
              <svg className="chart-svg-element" viewBox="0 0 600 300" fill="none">
                {/* Horizontal Baseline Guides */}
                <line x1="50" y1="230" x2="550" y2="230" stroke="#E5E5E5" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="50" y1="150" x2="550" y2="150" stroke="#E5E5E5" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="50" y1="70" x2="550" y2="70" stroke="#E5E5E5" strokeWidth="1" strokeDasharray="4 4" />
                
                {/* Trajectory Main Curved Line */}
                <path d="M 100 210 Q 200 190, 300 160 T 500 100" stroke="#23408E" strokeWidth="3" strokeLinecap="round" />
                
                {/* Clickable Observation Data Points */}
                {/* Observation 01 */}
                <g className={`chart-point-group ${activeObs === 0 ? 'active' : ''}`} onClick={() => setActiveObs(0)}>
                  <circle cx="100" cy="210" r="14" fill="transparent" className="click-target" />
                  <circle cx="100" cy="210" r="7" fill="#385399" />
                  <circle cx="100" cy="210" r="12" className="pulse-point" stroke="#385399" strokeWidth="1" fill="none" />
                </g>

                {/* Observation 02 */}
                <g className={`chart-point-group ${activeObs === 1 ? 'active' : ''}`} onClick={() => setActiveObs(1)}>
                  <circle cx="230" cy="183" r="14" fill="transparent" className="click-target" />
                  <circle cx="230" cy="183" r="7" fill="#385399" />
                  <circle cx="230" cy="183" r="12" className="pulse-point" stroke="#385399" strokeWidth="1" fill="none" />
                </g>

                {/* Observation 03 */}
                <g className={`chart-point-group ${activeObs === 2 ? 'active' : ''}`} onClick={() => setActiveObs(2)}>
                  <circle cx="360" cy="148" r="14" fill="transparent" className="click-target" />
                  <circle cx="360" cy="148" r="7" fill="#ED1B24" />
                  <circle cx="360" cy="148" r="12" className="pulse-point pulse-red" stroke="#ED1B24" strokeWidth="1" fill="none" />
                </g>

                {/* Current */}
                <g className={`chart-point-group ${activeObs === 3 ? 'active' : ''}`} onClick={() => setActiveObs(3)}>
                  <circle cx="500" cy="100" r="14" fill="transparent" className="click-target" />
                  <circle cx="500" cy="100" r="8" fill="#23408E" />
                  <circle cx="500" cy="100" r="14" className="pulse-point" stroke="#23408E" strokeWidth="1" fill="none" />
                </g>

                {/* Axes and Labels */}
                <text x="100" y="260" textAnchor="middle" fill="#666666" fontSize="10" fontWeight="700">OBS 01 (Jan 24)</text>
                <text x="230" y="260" textAnchor="middle" fill="#666666" fontSize="10" fontWeight="700">OBS 02 (Aug 24)</text>
                <text x="360" y="260" textAnchor="middle" fill="#666666" fontSize="10" fontWeight="700">OBS 03 (Mar 25)</text>
                <text x="500" y="260" textAnchor="middle" fill="#23408E" fontSize="11" fontWeight="900">CURRENT (Oct 25)</text>

                <text x="35" y="74" textAnchor="end" fill="#999999" fontSize="9" fontWeight="700">SHIFT</text>
                <text x="35" y="154" textAnchor="end" fill="#999999" fontSize="9" fontWeight="700">BASELINE</text>
                <text x="35" y="234" textAnchor="end" fill="#999999" fontSize="9" fontWeight="700">INITIAL</text>
              </svg>
            </div>

            {/* Observation Sidebar details */}
            <div className="chart-sidebar">
              <div className="sidebar-card">
                <div className="sidebar-card-header" style={{ borderColor: observations[activeObs].color }}>
                  <span className="sidebar-obs-label">{observations[activeObs].label}</span>
                  <span className="sidebar-obs-date">{observations[activeObs].date}</span>
                </div>
                <div className="sidebar-obs-status" style={{ color: observations[activeObs].color }}>
                  {observations[activeObs].status}
                </div>
                <p className="sidebar-obs-desc">
                  {observations[activeObs].desc}
                </p>

                <div className="sidebar-metrics">
                  <h4>Contributing Signals:</h4>
                  {observations[activeObs].metrics.map((met, idx) => (
                    <div key={idx} className="metric-row">
                      <span className="metric-name">{met.name}</span>
                      <span className="metric-val">{met.value}</span>
                      <span className={`metric-status status-${met.status.toLowerCase().replace(' ', '-')}`}>{met.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
