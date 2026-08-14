import React, { useState } from 'react';
import './HowNovaThinks.css';

export default function HowNovaThinks() {
  const [activeNode, setActiveNode] = useState(5); // Default to AI Engine

  const pipelineSteps = [
    { id: 0, title: "User", type: "Subject", desc: "Patient or individual health subject", icon: "👤" },
    { id: 1, title: "Wearables", type: "Continuous Data", desc: "Real-time HR, sleep, steps, HRV", icon: "⌚" },
    { id: 2, title: "Health Connect", type: "API Sync", desc: "Apple Health & Google Fit ecosystem", icon: "🔄" },
    { id: 3, title: "Lab Reports", type: "Clinical PDFs", desc: "OCR parameter extraction & normalization", icon: "📄" },
    { id: 4, title: "Lifestyle", type: "Behavioral", desc: "Hydration, sleep timing, screen sunset", icon: "🥗" },
    { id: 5, title: "AI Intelligence Engine", type: "Multimodal Core", desc: "Cross-correlates longitudinal biomarkers", icon: "⚡" },
    { id: 6, title: "Explainable AI", type: "Transparency", desc: "Pinpoints exact causal factor shifts", icon: "💡" },
    { id: 7, title: "Digital Health Twin", type: "Evolving Model", desc: "Continuous physiological baseline", icon: "🧬" },
    { id: 8, title: "Preventive Guidance", type: "Clinical Action", desc: "Early consultation triggers for doctor", icon: "🛡️" }
  ];

  return (
    <section id="how-it-works" className="how-nova-section">
      <div className="container">
        
        <div className="pipeline-header">
          <span className="eyebrow">SYSTEM ARCHITECTURE</span>
          <h2 className="section-title">How NOVA Thinks</h2>
          <p className="section-desc">
            A continuous, multi-tiered intelligence pipeline that converts raw physiological telemetry into explainable preventive clarity.
          </p>
        </div>

        {/* Horizontal Pipeline Track */}
        <div className="pipeline-horizontal-track">
          <div className="pipeline-line-connector">
            <div className="pipeline-energy-pulse"></div>
          </div>

          <div className="pipeline-nodes-flex">
            {pipelineSteps.map((node, index) => (
              <div 
                key={node.id} 
                className={`pipeline-step-node ${activeNode === index ? 'active' : ''}`}
                onClick={() => setActiveNode(index)}
              >
                <div className="step-node-bubble">
                  <span className="step-node-icon">{node.icon}</span>
                  <span className="step-node-number">{index + 1}</span>
                </div>
                <div className="step-node-meta">
                  <span className="step-type-tag">{node.type}</span>
                  <h3 className="step-title-text">{node.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Node Detail Card */}
        <div className="active-pipeline-detail-card">
          <div className="detail-node-badge">
            <span>STEP 0{activeNode + 1} OF 09</span>
          </div>
          <div className="detail-node-content">
            <div className="detail-title-group">
              <span className="detail-icon">{pipelineSteps[activeNode].icon}</span>
              <div>
                <h4 className="detail-name">{pipelineSteps[activeNode].title}</h4>
                <span className="detail-type">{pipelineSteps[activeNode].type}</span>
              </div>
            </div>
            <p className="detail-desc">{pipelineSteps[activeNode].desc}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
