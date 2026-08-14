import React from 'react';
import './CTA.css';

export default function CTA() {
  return (
    <section id="cta" className="section cta-section">
      <div className="container">
        <div className="cta-wrapper">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2 className="section-title cta-title">See health differently.</h2>
          <p className="cta-desc">
            NOVA transforms fragmented health information into a clearer picture of how health changes over time. Join us in validating the future of multimodal health intelligence.
          </p>
          <div className="cta-actions">
            <a href="#/dashboard" className="btn btn-primary cta-btn">Explore NOVA</a>
          </div>
        </div>
      </div>
    </section>
  );
}
