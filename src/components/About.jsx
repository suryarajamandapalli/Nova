import React from 'react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        
        {/* Left Side: Circular Multimodal Diagram */}
        <div className="about-visual-side">
          <div className="multimodal-circle-diagram">
            
            {/* Center Brain Core Node */}
            <div className="center-brain-node">
              <svg viewBox="0 0 24 24" className="brain-svg" fill="none" stroke="#23408E" strokeWidth="1.6">
                <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.04z" />
                <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.04z" />
              </svg>
            </div>

            {/* Dotted Connection Lines */}
            <svg className="radial-connectors-svg" viewBox="0 0 340 340">
              <line x1="170" y1="170" x2="60" y2="60" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="170" y1="170" x2="280" y2="60" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="170" y1="170" x2="60" y2="280" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="170" y1="170" x2="280" y2="280" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
            </svg>

            {/* Surrounding Nodes */}
            {/* Top Left: Lab Reports */}
            <div className="satellite-node node-lab">
              <div className="node-icon-circle">
                <svg viewBox="0 0 24 24" className="node-svg" fill="none" stroke="#23408E" strokeWidth="2">
                  <path d="M9 3h6M10 3v5a4 4 0 0 1-.8 2.4L5 18a2 2 0 0 0 1.6 3h10.8a2 2 0 0 0 1.6-3L14.8 10.4A4 4 0 0 1 14 8V3" />
                </svg>
              </div>
              <span className="node-text">Lab Reports</span>
            </div>

            {/* Top Right: Symptoms */}
            <div className="satellite-node node-symptoms">
              <div className="node-icon-circle">
                <svg viewBox="0 0 24 24" className="node-svg svg-red" fill="#ED1B24" stroke="#ED1B24" strokeWidth="1">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <span className="node-text">Symptoms</span>
            </div>

            {/* Bottom Left: Medical History */}
            <div className="satellite-node node-history">
              <div className="node-icon-circle">
                <svg viewBox="0 0 24 24" className="node-svg" fill="none" stroke="#23408E" strokeWidth="2">
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                  <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                  <line x1="9" y1="12" x2="15" y2="12" />
                  <line x1="9" y1="16" x2="15" y2="16" />
                </svg>
              </div>
              <span className="node-text">Medical History</span>
            </div>

            {/* Bottom Right: Contextual Data */}
            <div className="satellite-node node-context">
              <div className="node-icon-circle">
                <svg viewBox="0 0 24 24" className="node-svg" fill="none" stroke="#23408E" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <span className="node-text">Contextual Data</span>
            </div>

          </div>
        </div>

        {/* Right Side: Content */}
        <div className="about-content-side">
          <span className="eyebrow">ABOUT NOVA</span>
          <h2 className="section-title">
            Turning Fragmented Data into Meaningful Health Insights
          </h2>
          <p className="about-lead">
            NOVA integrates diverse health information and analyzes how your health indicators change over time. Our AI identifies early warning signals, explains what's driving the change, and suggests appropriate next steps—always with human oversight.
          </p>

          <div className="about-features-list">
            
            <div className="about-feature-item">
              <div className="feature-item-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="#23408E" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
              </div>
              <div className="feature-item-text">
                <h3>Explainable AI</h3>
                <p>We show why the risk is changing, not just a score.</p>
              </div>
            </div>

            <div className="about-feature-item">
              <div className="feature-item-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="#23408E" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="feature-item-text">
                <h3>For Everyone</h3>
                <p>Designed for individuals, caregivers and healthcare providers.</p>
              </div>
            </div>

            <div className="about-feature-item">
              <div className="feature-item-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="#23408E" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <div className="feature-item-text">
                <h3>Secure & Private</h3>
                <p>Your data stays protected with privacy by design.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
