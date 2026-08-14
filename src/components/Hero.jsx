import React, { useState } from 'react';
import './Hero.css';

export default function Hero() {
  const [activePoint, setActivePoint] = useState('elevated');

  return (
    <header id="hero" className="hero-section">
      <div className="container hero-grid">
        
        {/* Left Content Column */}
        <div className="hero-content">
          <div className="hero-brand-title">
            <span className="hero-giant-logo">
              N<span className="hero-o-accent">O</span>VA
            </span>
          </div>

          <h1 className="hero-headline">
            <span className="headline-dark">AI-Powered Multimodal</span>
            <span className="headline-blue">Health Intelligence</span>
          </h1>

          <p className="hero-desc">
            We combine your lab reports, symptoms and health history to detect meaningful changes early—so you can take informed action, sooner.
          </p>

          <div className="hero-ctas">
            <a href="#/dashboard" className="btn btn-primary hero-btn">
              Get Started <span className="btn-arrow">→</span>
            </a>
            <a href="#about" className="btn btn-secondary hero-btn">
              Learn More <span className="btn-arrow">→</span>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="hero-trust-badges">
            <div className="trust-badge-item">
              <svg className="badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>Privacy First</span>
            </div>
            <div className="trust-badge-item">
              <svg className="badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span>Secure & Encrypted</span>
            </div>
            <div className="trust-badge-item">
              <svg className="badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <span>Human Oversight</span>
            </div>
          </div>
        </div>

        {/* Right Visual Column with Brand Striped Backdrop */}
        <div className="hero-visual-wrapper">
          
          {/* Vertical Striped Backdrop from reference */}
          <div className="brand-stripe-backdrop">
            <div className="stripe stripe-red"></div>
            <div className="stripe stripe-navy"></div>
            <div className="stripe stripe-blue"></div>
            <div className="stripe stripe-grey"></div>
            <div className="stripe stripe-white"></div>
            
            {/* Concentric watermark circles */}
            <div className="watermark-concentric-circles">
              <div className="circle circle-1"></div>
              <div className="circle circle-2"></div>
              <div className="circle circle-3"></div>
            </div>
          </div>

          {/* Floating Health Overview Card */}
          <div className="health-overview-card">
            
            {/* Card Header */}
            <div className="card-top-bar">
              <span className="card-title">Health Overview</span>
              <div className="status-pill pill-elevated">
                <span className="status-dot"></span>
                <span>Elevated Risk</span>
              </div>
            </div>

            {/* Risk Trend Chart */}
            <div className="chart-container">
              <div className="chart-subhead">Risk Trend</div>
              
              <svg className="overview-curve-svg" viewBox="0 0 380 110" fill="none">
                {/* Horizontal guide */}
                <line x1="20" y1="85" x2="360" y2="85" stroke="#f1f5f9" strokeWidth="1.5" />
                
                {/* Gradient background under trajectory */}
                <defs>
                  <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="50%" stopColor="#385399" />
                    <stop offset="100%" stopColor="#ED1B24" />
                  </linearGradient>
                </defs>

                {/* Trajectory line */}
                <path 
                  d="M 30 75 C 100 70, 160 55, 230 45 T 350 20" 
                  stroke="url(#riskGradient)" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  fill="none" 
                />

                {/* Points */}
                <circle cx="30" cy="75" r="4.5" fill="#38bdf8" />
                <circle cx="130" cy="65" r="4.5" fill="#60a5fa" />
                <circle cx="230" cy="45" r="5" fill="#ef4444" />
                <circle cx="350" cy="20" r="6" fill="#ED1B24" />
                <circle cx="350" cy="20" r="10" stroke="#ED1B24" strokeWidth="1.5" opacity="0.4" className="pulse-point" />
              </svg>

              {/* Axis Labels */}
              <div className="chart-axis-labels">
                <span>Low</span>
                <span>Moderate</span>
                <span>Elevated</span>
              </div>
            </div>

            {/* Bottom Split Factors & Recommendation */}
            <div className="card-lower-split">
              
              {/* Left: Top Contributing Factors */}
              <div className="factors-col">
                <span className="col-heading">Top Contributing Factors</span>
                <div className="factor-row">
                  <div className="factor-name-group">
                    <span className="factor-circle-icon icon-blue"></span>
                    <span className="factor-text">Declining Vitamin D</span>
                  </div>
                  <span className="factor-badge badge-red">-32% ↘</span>
                </div>

                <div className="factor-row">
                  <div className="factor-name-group">
                    <span className="factor-circle-icon icon-blue"></span>
                    <span className="factor-text">Hemoglobin Trend</span>
                  </div>
                  <span className="factor-badge badge-red">-12% ↘</span>
                </div>

                <div className="factor-row">
                  <div className="factor-name-group">
                    <span className="factor-circle-icon icon-heart"></span>
                    <span className="factor-text">Symptom Frequency</span>
                  </div>
                  <span className="factor-badge badge-red">+18% ↗</span>
                </div>
              </div>

              {/* Right: Recommendation */}
              <div className="recommendation-col">
                <span className="col-heading">Recommendation</span>
                <p className="rec-text">
                  Consider discussing these trends with a healthcare professional.
                </p>
                <a href="#/dashboard" className="btn-view-details">
                  View Details
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </header>
  );
}
