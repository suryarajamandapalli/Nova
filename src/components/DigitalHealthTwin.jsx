import React, { useState } from 'react';
import './DigitalHealthTwin.css';

export default function DigitalHealthTwin() {
  const [activeSystem, setActiveSystem] = useState('heart');

  const systems = [
    {
      id: 'heart',
      name: 'Heart & Cardiovascular',
      icon: '❤️',
      color: '#ED1B24',
      telemetry: {
        metric1: { label: 'Resting Heart Rate', value: '64 BPM', status: 'Optimal' },
        metric2: { label: 'Heart Rate Variability', value: '74 ms', status: 'High Recovery' },
        metric3: { label: 'Blood Pressure Trend', value: '118/76', status: 'Normotensive' }
      },
      insight: 'Cardiovascular rhythm stable over last 90 days with notable recovery improvement on low-screen-time evenings.'
    },
    {
      id: 'brain',
      name: 'Brain & Cognitive State',
      icon: '🧠',
      color: '#385399',
      telemetry: {
        metric1: { label: 'Stress Biomarker Index', value: '22 / 100', status: 'Calm State' },
        metric2: { label: 'Circadian Alignment', value: '96%', status: 'Synchronized' },
        metric3: { label: 'Screen Fatigue Load', value: 'Minimal', status: 'Protected' }
      },
      insight: 'Neuro-cognitive balance peaks between 9 AM - 1 PM. Evening blue light mitigation has improved restorative onset by 22 minutes.'
    },
    {
      id: 'sleep',
      name: 'Sleep & Regeneration',
      icon: '🌙',
      color: '#3b82f6',
      telemetry: {
        metric1: { label: 'Total Sleep Duration', value: '8h 14m', status: 'Optimal' },
        metric2: { label: 'Deep Sleep Ratio', value: '24% (1h 58m)', status: 'Restorative' },
        metric3: { label: 'Sleep Quality Score', value: '94 / 100', status: 'Excellent' }
      },
      insight: 'Consistent 10:45 PM sleep onset over the past 3 weeks has elevated overall physical recovery index to 94%.'
    },
    {
      id: 'metabolism',
      name: 'Nutrition & Metabolism',
      icon: '🧬',
      color: '#10b981',
      telemetry: {
        metric1: { label: 'HbA1c Trajectory', value: '5.2%', status: 'Optimal Bound' },
        metric2: { label: 'Hydration Level', value: '2.6 L', status: 'Target Met' },
        metric3: { label: 'Vitamin D Baseline', value: '48 ng/mL', status: 'Healthy Range' }
      },
      insight: 'Lab reports confirm stable metabolic baseline following nutritional consistency and hydration compliance.'
    },
    {
      id: 'activity',
      name: 'Physical Activity & Pacing',
      icon: '⚡',
      color: '#f59e0b',
      telemetry: {
        metric1: { label: 'Daily Step Average', value: '10,840', status: 'Active Zone' },
        metric2: { label: 'VO2 Max Estimate', value: '46 mL/kg/min', status: 'Above Average' },
        metric3: { label: 'Active Energy Burn', value: '620 kcal', status: 'Balanced' }
      },
      insight: 'Continuous wearable sync indicates optimal heart-rate recovery rate following cardiovascular activity.'
    },
    {
      id: 'stress',
      name: 'Stress & Autonomic Nervous System',
      icon: '🛡️',
      color: '#8b5cf6',
      telemetry: {
        metric1: { label: 'Autonomic Balance', value: 'Sympathetic 38%', status: 'Relaxed' },
        metric2: { label: 'Recovery Score', value: '96 / 100', status: 'Peak' },
        metric3: { label: 'Symptom Log', value: '0 Active Cues', status: 'Clear' }
      },
      insight: 'Vagal nerve tone indicates superior parasympathetic recovery throughout nighttime sleep cycles.'
    }
  ];

  const currentSystemData = systems.find(s => s.id === activeSystem) || systems[0];

  const inputStreams = [
    { name: "Lab Reports (PDFs)", icon: "📄" },
    { name: "Wearables (Apple / Garmin)", icon: "⌚" },
    { name: "Health Connect (Google)", icon: "🔄" },
    { name: "Symptoms Log", icon: "❤️" },
    { name: "Lifestyle & Nutrition", icon: "🥗" },
    { name: "Medical History", icon: "📋" },
    { name: "Phone Usage & Sleep", icon: "📱" }
  ];

  return (
    <section id="digital-twin" className="twin-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="twin-header-block">
          <span className="eyebrow">THE LIVING CENTERPIECE</span>
          <h2 className="section-title">Meet Your Digital Health Twin</h2>
          <p className="section-desc">
            A living representation of your health that evolves with every heartbeat, every report, every night's sleep and every healthy decision.
          </p>
        </div>

        {/* Converging Stream Inputs Banner */}
        <div className="stream-converge-bar">
          <div className="stream-heading">MULTIMODAL CONVERGENCE ENGINE</div>
          <div className="stream-badges-flex">
            {inputStreams.map((stream, idx) => (
              <div key={idx} className="stream-badge-node">
                <span className="stream-icon">{stream.icon}</span>
                <span className="stream-name">{stream.name}</span>
                <span className="stream-pulse-line"></span>
              </div>
            ))}
          </div>
        </div>

        {/* Centerpiece Stage: Twin Interactive Display */}
        <div className="twin-interactive-stage">
          
          {/* Left Column: System Layers Selector */}
          <div className="twin-system-selector">
            <span className="selector-title">Biological Systems</span>
            <div className="systems-list">
              {systems.map((sys) => (
                <button
                  key={sys.id}
                  className={`system-select-btn ${activeSystem === sys.id ? 'active' : ''}`}
                  onClick={() => setActiveSystem(sys.id)}
                >
                  <span className="sys-btn-icon">{sys.icon}</span>
                  <div className="sys-btn-text">
                    <span className="sys-name">{sys.name}</span>
                  </div>
                  <span className="sys-indicator-dot" style={{ backgroundColor: sys.color }}></span>
                </button>
              ))}
            </div>
          </div>

          {/* Center Column: 3D Holographic Twin Silhouette with illuminated organ systems */}
          <div className="twin-hologram-viewport">
            <div className="hologram-glass-canvas">
              
              {/* Radial Energy Aura */}
              <div className="hologram-aura" style={{ borderColor: currentSystemData.color }}></div>

              {/* Anatomical Luminous Silhouette SVG */}
              <svg className="twin-body-svg" viewBox="0 0 260 480" fill="none">
                {/* Body Outline Frame */}
                <path 
                  d="M 130 35 C 145 35 155 48 155 65 C 155 82 145 95 130 95 C 115 95 105 82 105 65 C 105 48 115 35 130 35 Z
                     M 120 102 L 140 102 L 175 125 L 185 190 L 195 270 L 185 275 L 170 200 L 160 160 L 160 250 L 170 340 L 165 440 L 140 440 L 135 290 L 125 290 L 120 440 L 95 440 L 90 340 L 100 250 L 100 160 L 90 200 L 75 275 L 65 270 L 75 190 L 85 125 Z"
                  stroke="rgba(35, 64, 142, 0.4)" 
                  strokeWidth="1.5" 
                  fill="rgba(35, 64, 142, 0.04)"
                />

                {/* Brain Node */}
                <circle 
                  cx="130" 
                  cy="65" 
                  r={activeSystem === 'brain' ? "18" : "12"} 
                  fill={activeSystem === 'brain' ? "#385399" : "rgba(56, 83, 153, 0.2)"}
                  stroke="#385399"
                  strokeWidth="2"
                  className={activeSystem === 'brain' ? "pulse-glow" : ""}
                />

                {/* Heart Core Node */}
                <circle 
                  cx="130" 
                  cy="150" 
                  r={activeSystem === 'heart' ? "22" : "14"} 
                  fill={activeSystem === 'heart' ? "#ED1B24" : "rgba(237, 27, 36, 0.25)"}
                  stroke="#ED1B24"
                  strokeWidth="2.5"
                  className={activeSystem === 'heart' ? "pulse-glow" : ""}
                />

                {/* Lungs & Circadian Axis */}
                <ellipse cx="112" cy="150" rx="8" ry="16" stroke="rgba(59, 130, 246, 0.5)" fill="rgba(59, 130, 246, 0.05)" />
                <ellipse cx="148" cy="150" rx="8" ry="16" stroke="rgba(59, 130, 246, 0.5)" fill="rgba(59, 130, 246, 0.05)" />

                {/* Metabolism / Digestion Node */}
                <circle 
                  cx="130" 
                  cy="205" 
                  r={activeSystem === 'metabolism' ? "18" : "11"} 
                  fill={activeSystem === 'metabolism' ? "#10b981" : "rgba(16, 185, 129, 0.2)"}
                  stroke="#10b981"
                  strokeWidth="2"
                  className={activeSystem === 'metabolism' ? "pulse-glow" : ""}
                />

                {/* Core Pelvis / Autonomic Hub */}
                <circle 
                  cx="130" 
                  cy="260" 
                  r={activeSystem === 'stress' ? "18" : "10"} 
                  fill={activeSystem === 'stress' ? "#8b5cf6" : "rgba(139, 92, 246, 0.2)"}
                  stroke="#8b5cf6"
                  strokeWidth="2"
                />

                {/* Peripheral Nervous Streams */}
                <line x1="130" y1="95" x2="130" y2="290" stroke="rgba(35, 64, 142, 0.4)" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 130 150 L 180 260" stroke="rgba(35, 64, 142, 0.3)" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 130 150 L 80 260" stroke="rgba(35, 64, 142, 0.3)" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 130 260 L 160 420" stroke="rgba(35, 64, 142, 0.3)" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 130 260 L 100 420" stroke="rgba(35, 64, 142, 0.3)" strokeWidth="1" strokeDasharray="3 3" />
              </svg>

              {/* Real-time System Scanner Overlay */}
              <div className="hologram-scanner-ray"></div>
            </div>
          </div>

          {/* Right Column: Live Holographic HUD Telemetry */}
          <div className="twin-telemetry-panel">
            <div className="telemetry-card">
              
              <div className="telemetry-header">
                <span className="telemetry-sys-icon">{currentSystemData.icon}</span>
                <div>
                  <span className="telemetry-tag">ACTIVE TWIN TELEMETRY</span>
                  <h3 className="telemetry-system-name" style={{ color: currentSystemData.color }}>
                    {currentSystemData.name}
                  </h3>
                </div>
              </div>

              <div className="telemetry-metrics-grid">
                <div className="telemetry-metric-box">
                  <span className="t-metric-label">{currentSystemData.telemetry.metric1.label}</span>
                  <span className="t-metric-val">{currentSystemData.telemetry.metric1.value}</span>
                  <span className="t-metric-status">{currentSystemData.telemetry.metric1.status}</span>
                </div>

                <div className="telemetry-metric-box">
                  <span className="t-metric-label">{currentSystemData.telemetry.metric2.label}</span>
                  <span className="t-metric-val">{currentSystemData.telemetry.metric2.value}</span>
                  <span className="t-metric-status">{currentSystemData.telemetry.metric2.status}</span>
                </div>

                <div className="telemetry-metric-box">
                  <span className="t-metric-label">{currentSystemData.telemetry.metric3.label}</span>
                  <span className="t-metric-val">{currentSystemData.telemetry.metric3.value}</span>
                  <span className="t-metric-status">{currentSystemData.telemetry.metric3.status}</span>
                </div>
              </div>

              <div className="telemetry-insight-box">
                <span className="insight-badge">CONTINUOUS TWIN INSIGHT</span>
                <p className="insight-text">
                  {currentSystemData.insight}
                </p>
              </div>

              <div className="telemetry-sync-status">
                <span className="sync-pulse"></span>
                <span>Continuously updated by NOVA AI Engine</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
