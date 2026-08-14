import React from 'react';
import './ResponsibleAI.css';

export default function ResponsibleAI() {
  const principles = [
    {
      title: "Every Insight Is Explainable.",
      desc: "We reject black-box health predictions. Every shift in your Digital Health Twin is paired with exact physiological drivers, laboratory references, and transparent reasoning."
    },
    {
      title: "AI Never Replaces Doctors.",
      desc: "NOVA is a proactive health intelligence and decision-support platform—not an automated prescriber. We empower you and your physician to have faster, higher-quality clinical discussions."
    },
    {
      title: "Privacy Always Comes First.",
      desc: "Your medical history and biometric data belong strictly to you. With end-to-end encryption and zero-knowledge architectures, personal health records are never sold or unconsented."
    },
    {
      title: "Designed With Human Clinical Oversight.",
      desc: "Every algorithmic rule, biomarker boundary, and risk model is curated with practicing clinicians and researchers to prevent hallucinations and maintain safety standards."
    }
  ];

  return (
    <section className="responsible-ai-section">
      <div className="container">
        
        <div className="responsible-header">
          <span className="eyebrow">ETHICAL & CLINICAL FOUNDATION</span>
          <h2 className="section-title">Built On Uncompromising Clinical Trust</h2>
          <p className="section-desc">
            Artificial intelligence in healthcare requires absolute transparency, scientific humility, and human physician collaboration.
          </p>
        </div>

        {/* 4 Pillars Large Typography Grid */}
        <div className="principles-editorial-grid">
          {principles.map((item, idx) => (
            <div key={idx} className="principle-column">
              <span className="principle-number">0{idx + 1}</span>
              <h3 className="principle-statement">{item.title}</h3>
              <p className="principle-description">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Clinical Disclaimer Notice */}
        <div className="clinical-disclaimer-card">
          <span className="disclaimer-title-badge">CLINICAL DECISION SUPPORT NOTICE</span>
          <p className="disclaimer-body">
            NOVA provides longitudinal biomarker tracking, wearable analytics, and preventive health guidance. It is designed to assist personal wellness awareness and clinical consultations, not to autonomously provide formal medical diagnosis or replace emergency medical care.
          </p>
        </div>

      </div>
    </section>
  );
}
