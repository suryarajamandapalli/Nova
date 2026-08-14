import React from 'react';
import './TrustSection.css';

export default function TrustSection() {
  const trustPoints = [
    {
      title: "Non-Diagnostic Support",
      desc: "NOVA is a decision-support tool, not an autonomous physician. It does not diagnose diseases, prescribe therapies, or make treatment decisions."
    },
    {
      title: "Clinical Validation Required",
      desc: "All health insights and trends are designed to assist healthcare workers and users. Full clinical validation is required before medical deployment."
    },
    {
      title: "Responsible AI & Explainability",
      desc: "No unexplained black-box risk scores. NOVA maps every observation change directly to its underlying input data points for professional review."
    },
    {
      title: "Strict Data Governance",
      desc: "Data privacy is a foundational pillar. We enforce rigorous security standards, strict data segregation, and anonymization pathways for research metrics."
    }
  ];

  return (
    <section className="section trust-section">
      <div className="container">
        <div className="trust-header">
          <span className="eyebrow">RESPONSIBLE AI</span>
          <h2 className="section-title">Designed for trust. Built for collaboration.</h2>
          <p className="section-desc">
            Health technology demands the highest standards of safety, scientific rigor, and privacy. NOVA is built around a non-diagnostic, human-in-the-loop architecture.
          </p>
        </div>

        <div className="trust-grid">
          {trustPoints.map((pt, i) => (
            <div key={i} className="trust-card">
              <div className="trust-card-indicator"></div>
              <h3 className="trust-card-title">{pt.title}</h3>
              <p className="trust-card-desc">{pt.desc}</p>
            </div>
          ))}
        </div>

        <div className="trust-disclaimer-box">
          <span className="disclaimer-badge">IMPORTANT SAFETY NOTICE</span>
          <p className="disclaimer-text">
            NOVA is a health intelligence decision-support platform designed to help users identify longitudinal patterns in personal health records. It does not replace professional clinical judgment, diagnosis, or treatment. Users must consult with qualified healthcare professionals regarding any changes in health status or clinical decisions.
          </p>
        </div>
      </div>
    </section>
  );
}
