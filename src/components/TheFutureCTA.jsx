import React from 'react';
import './TheFutureCTA.css';

export default function TheFutureCTA() {
  return (
    <section className="future-cta-section">
      <div className="container future-cta-container">
        
        <div className="future-glow-backdrop"></div>

        <span className="eyebrow eyebrow-dark">START TODAY</span>
        
        <h2 className="future-headline">
          The Future of Healthcare <br />
          <span className="future-blue-text">Begins With Understanding.</span>
        </h2>

        <p className="future-subtitle">
          NOVA transforms fragmented health information into lifelong health intelligence.
        </p>

        <div className="future-actions">
          <a href="#/dashboard" className="btn btn-accent future-btn-launch">
            Launch Dashboard
            <span className="future-btn-arrow">→</span>
          </a>
        </div>

        <div className="future-footnote">
          <span>Explore NOVA's Interactive Health Intelligence Platform</span>
        </div>

      </div>
    </section>
  );
}
