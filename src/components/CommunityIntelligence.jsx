import React, { useState } from 'react';
import './CommunityIntelligence.css';

export default function CommunityIntelligence() {
  const [activeCluster, setActiveCluster] = useState(0);

  const communityInsights = [
    {
      title: "Student Sleep Deficit During Exam Weeks",
      location: "University Health Clusters",
      sampleSize: "14,820 Anonymized Twins",
      metric: "-38% Deep Sleep",
      trend: "Rising Stress Index",
      desc: "Aggregated behavioral data reveals severe circadian phase delays and 42% screen time surge past midnight among university student clusters during midterms.",
      solution: "Enables campus wellness centers to trigger targeted sleep hygiene and stress-alleviation workshops before burnout occurs."
    },
    {
      title: "Seasonal Vitamin D Deficiency Surge",
      location: "Northern Metro Corridors",
      sampleSize: "86,400 Anonymized Twins",
      metric: "-24% Mean Serum 25(OH)D",
      trend: "Winter Metabolic Dip",
      desc: "Longitudinal lab reports detect a population-wide 24% decline in vitamin D levels between November and February, coinciding with reported low energy symptoms.",
      solution: "Allows public health organizations and healthcare providers to recommend timely preventive screening and supplementation guidance."
    },
    {
      title: "Sedentary Workday Heart Rate Elevation",
      location: "Technology & Financial Districts",
      sampleSize: "32,150 Anonymized Twins",
      metric: "+8 BPM Resting HR",
      trend: "Prolonged Inactivity",
      desc: "Wearable integrations indicate a 4.5-hour continuous seated stretch with resting heart rate spikes during afternoon deadline intervals.",
      solution: "Empowers corporate health initiatives to deploy micro-movement pacing and ergonomic active recovery alerts."
    }
  ];

  return (
    <section id="community" className="community-section">
      <div className="container">
        
        {/* Massive Impact Typography Header */}
        <div className="community-hero-header">
          <div className="community-eyebrow">
            <span className="community-live-dot"></span>
            <span>PRIVACY-PRESERVING COMMUNITY INTELLIGENCE NETWORK</span>
          </div>

          <h2 className="community-big-statement">
            One person's health tells a story.
            <span className="community-blue-highlight">
              Millions of anonymous health journeys can help protect entire communities.
            </span>
          </h2>

          <p className="community-lead-desc">
            With explicit consent, NOVA aggregates zero-knowledge, de-identified health trends to help researchers, educational institutions, and public health organizations identify emerging community wellness patterns before they become systemic crises.
          </p>
        </div>

        {/* Interactive Global Heatmap & Cluster Stage */}
        <div className="community-stage-card">
          
          {/* Top Interactive Map Simulation */}
          <div className="heatmap-viewport">
            
            {/* SVG Interactive Globe / Heatmap Matrix */}
            <svg className="globe-mesh-svg" viewBox="0 0 800 360" fill="none">
              {/* World Grid Lines */}
              <defs>
                <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.06)" strokeWidth="1" />
                </pattern>
                <radialGradient id="hotspotRed" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ED1B24" stopOpacity="0.8" />
                  <stop offset="60%" stopColor="#ED1B24" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#ED1B24" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="hotspotBlue" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                  <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="800" height="360" fill="url(#gridPattern)" />

              {/* Geographic abstract landmass curves */}
              <path d="M 120 100 Q 200 80, 240 140 T 320 220" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" strokeDasharray="6 6" fill="none" />
              <path d="M 450 90 Q 550 70, 620 150 T 700 240" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" strokeDasharray="6 6" fill="none" />
              <path d="M 280 200 Q 360 260, 420 300" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" strokeDasharray="6 6" fill="none" />

              {/* Hotspot 1: Exam Week Cluster */}
              <circle cx="220" cy="130" r="45" fill="url(#hotspotRed)" className="heatmap-pulse" />
              <circle cx="220" cy="130" r="8" fill="#ED1B24" />
              <circle cx="220" cy="130" r="16" stroke="#ED1B24" strokeWidth="1.5" className="pulse-point" />

              {/* Hotspot 2: Vitamin D Cluster */}
              <circle cx="560" cy="120" r="55" fill="url(#hotspotBlue)" className="heatmap-pulse" />
              <circle cx="560" cy="120" r="8" fill="#38bdf8" />
              <circle cx="560" cy="120" r="16" stroke="#38bdf8" strokeWidth="1.5" className="pulse-point" />

              {/* Hotspot 3: Sedentary Tech Corridor */}
              <circle cx="380" cy="240" r="40" fill="url(#hotspotRed)" className="heatmap-pulse" />
              <circle cx="380" cy="240" r="7" fill="#ED1B24" />
              <circle cx="380" cy="240" r="14" stroke="#ED1B24" strokeWidth="1.5" className="pulse-point" />

              {/* Connecting Anonymous Data Corridors */}
              <path d="M 220 130 Q 390 80, 560 120" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
              <path d="M 220 130 Q 300 190, 380 240" stroke="rgba(237, 27, 36, 0.4)" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
              <path d="M 380 240 Q 480 180, 560 120" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            </svg>

            {/* Floating Live Indicator Badge */}
            <div className="heatmap-status-badge">
              <span className="live-signal-beacon"></span>
              <span>137,370+ Anonymous Health Signals Aggregated</span>
            </div>

          </div>

          {/* Bottom Interactive Insights Selector */}
          <div className="community-insights-shelf">
            <div className="insight-tabs-row">
              {communityInsights.map((insight, idx) => (
                <button
                  key={idx}
                  className={`community-tab-btn ${activeCluster === idx ? 'active' : ''}`}
                  onClick={() => setActiveCluster(idx)}
                >
                  <span className="tab-loc">{insight.location}</span>
                  <span className="tab-topic">{insight.title}</span>
                </button>
              ))}
            </div>

            {/* Active Insight Details Box */}
            <div className="active-insight-display">
              <div className="insight-metric-header">
                <div className="metric-tag-group">
                  <span className="sample-badge">👥 {communityInsights[activeCluster].sampleSize}</span>
                  <span className="location-badge">📍 {communityInsights[activeCluster].location}</span>
                </div>
                <div className="metric-score-group">
                  <span className="score-val">{communityInsights[activeCluster].metric}</span>
                  <span className="score-trend">{communityInsights[activeCluster].trend}</span>
                </div>
              </div>

              <h4 className="insight-focus-title">{communityInsights[activeCluster].title}</h4>
              <p className="insight-focus-desc">{communityInsights[activeCluster].desc}</p>
              
              <div className="insight-action-box">
                <span className="action-tag">ACTIONABLE PUBLIC HEALTH IMPACT</span>
                <p className="action-text">{communityInsights[activeCluster].solution}</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
