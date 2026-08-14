import React from 'react';
import './FeatureCards.css';

export default function FeatureCards() {
  const features = [
    {
      title: 'Lab Report Intelligence',
      desc: 'Extracts key values from lab reports using advanced OCR and NLP.',
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      )
    },
    {
      title: 'Health Trajectory Engine',
      desc: 'Tracks your biomarkers over time and detects meaningful trends.',
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      )
    },
    {
      title: 'Multimodal Risk Engine',
      desc: 'Combines multiple data sources to estimate an interpretable risk level.',
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      )
    },
    {
      title: 'Explainable Insights',
      desc: 'Highlights the main signals driving changes in your health status.',
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="2" x2="12" y2="6" />
          <line x1="12" y1="18" x2="12" y2="22" />
          <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
          <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
          <line x1="2" y1="12" x2="6" y2="12" />
          <line x1="18" y1="12" x2="22" y2="12" />
          <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
          <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
        </svg>
      )
    },
    {
      title: 'Preventive Guidance',
      desc: 'Recommends appropriate screenings and professional follow-up.',
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      )
    },
    {
      title: 'Research Intelligence',
      desc: 'Anonymized analytics to discover population-level health patterns.',
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="section features-section">
      <div className="container">
        
        <div className="features-header">
          <span className="eyebrow">CORE FEATURES</span>
          <h2 className="section-title">Everything You Need to Understand Your Health Better</h2>
        </div>

        <div className="features-grid">
          {features.map((feat, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon-wrapper">
                {feat.icon}
              </div>
              <h3 className="feature-title">{feat.title}</h3>
              <div className="feature-accent-line"></div>
              <p className="feature-desc">{feat.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
