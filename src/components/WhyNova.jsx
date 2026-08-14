import React from 'react';
import './WhyNova.css';

export default function WhyNova() {
  const comparisons = [
    {
      trait: "Approach",
      traditional: "Reactive (Begins only after illness develops)",
      nova: "Preventive (Detects gradual shifts months ahead)"
    },
    {
      trait: "Data Architecture",
      traditional: "Disconnected (Isolated reports across portals)",
      nova: "Connected (Multimodal unified data streams)"
    },
    {
      trait: "Health Model",
      traditional: "Static Reports (Isolated numerical printouts)",
      nova: "Living Digital Twin (Continuously evolving model)"
    },
    {
      trait: "Clinical Cadence",
      traditional: "One-Time Snapshots (Annual episodic checkup)",
      nova: "Continuous Intelligence (Real-time telemetry analysis)"
    },
    {
      trait: "Understanding",
      traditional: "Confusing Data (Opaque scores & medical jargon)",
      nova: "Explainable AI (Transparent causal explanations)"
    }
  ];

  return (
    <section className="why-nova-section">
      <div className="container">
        
        <div className="why-nova-header">
          <span className="eyebrow">PARADIGM SHIFT</span>
          <h2 className="section-title">Why NOVA Changes Healthcare</h2>
          <p className="section-desc">
            Moving humanity from episodic illness treatment to continuous, explainable lifelong health intelligence.
          </p>
        </div>

        {/* Side-by-Side Comparison Grid */}
        <div className="comparison-cards-grid">
          
          {/* Card 1: Traditional Healthcare */}
          <div className="compare-card traditional-card">
            <div className="compare-card-top">
              <span className="compare-tag tag-muted">TRADITIONAL HEALTHCARE</span>
              <h3 className="compare-heading">Fragmented & Reactive</h3>
              <p className="compare-desc">Designed for treating late-stage acute illness after damage has occurred.</p>
            </div>

            <div className="compare-items-list">
              {comparisons.map((item, idx) => (
                <div key={idx} className="compare-row row-traditional">
                  <span className="compare-bullet-icon">✕</span>
                  <div className="compare-item-text">
                    <span className="compare-trait-label">{item.trait}</span>
                    <p className="compare-statement">{item.traditional}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: NOVA Platform */}
          <div className="compare-card nova-card">
            <div className="compare-card-top">
              <span className="compare-tag tag-nova">THE NOVA PLATFORM</span>
              <h3 className="compare-heading">Continuous & Preventive</h3>
              <p className="compare-desc">Designed to preserve vitality and explain physiological trends in real time.</p>
            </div>

            <div className="compare-items-list">
              {comparisons.map((item, idx) => (
                <div key={idx} className="compare-row row-nova">
                  <span className="compare-bullet-icon-check">✓</span>
                  <div className="compare-item-text">
                    <span className="compare-trait-label trait-blue">{item.trait}</span>
                    <p className="compare-statement statement-bold">{item.nova}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
