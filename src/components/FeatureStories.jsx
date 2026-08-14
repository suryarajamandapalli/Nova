import React, { useState } from 'react';
import './FeatureStories.css';

export default function FeatureStories() {
  const [activeTab, setActiveTab] = useState(0);

  const stories = [
    {
      id: "lab",
      tag: "FEATURE 01",
      title: "AI Lab Report Intelligence",
      headline: "From static PDF sheets to instant longitudinal intelligence.",
      desc: "Drop in any medical report. NOVA's advanced clinical OCR and multimodal NLP instantly parses biomarkers, normalizes units, maps historical trends, and highlights subtle shifts before they compound.",
      bulletPoints: [
        "Automated OCR extraction across standard & complex diagnostic labs",
        "Biomarker unit normalization (e.g. mg/dL vs mmol/L conversion)",
        "Instant longitudinal mapping against personal baseline boundaries"
      ],
      interactiveType: "lab"
    },
    {
      id: "wearable",
      tag: "FEATURE 02",
      title: "Wearable Health Integration",
      headline: "Every heartbeat and sleep cycle seamlessly integrated.",
      desc: "Connect Apple Health, Garmin, Oura, or Google Health Connect. Continuous biometric streams—resting heart rate, sleep architecture, VO2 max, and active calories—are processed automatically without manual logging.",
      bulletPoints: [
        "Continuous 24/7 background telemetry synchronization",
        "Sleep stage classification (Deep, REM, Light, Awake durations)",
        "Real-time autonomic nervous recovery indexing (HRV & RHR)"
      ],
      interactiveType: "wearable"
    },
    {
      id: "lifestyle",
      tag: "FEATURE 03",
      title: "Lifestyle & Behavioral Intelligence",
      headline: "Hydration, nutrition and movement working in unison.",
      desc: "Health is more than medical visits. NOVA identifies daily behavioral routines—water intake, exercise timing, and nutrition consistency—and calculates their direct physiological impact.",
      bulletPoints: [
        "Circadian rhythm alignment tracking across sleep & meals",
        "Hydration vs. blood pressure correlation modeling",
        "Personalized behavioral momentum scoring"
      ],
      interactiveType: "lifestyle"
    },
    {
      id: "digital",
      tag: "FEATURE 04",
      title: "Digital Wellness & Phone Addiction Intelligence",
      headline: "Understanding why late-night scrolling destroys your next day.",
      desc: "Traditional screen time apps just say 'Screen Time = 7h'. NOVA explains the exact physiological causal chain: how midnight phone usage suppresses melatonin, disrupts deep sleep, and reduces morning HRV recovery.",
      bulletPoints: [
        "Late-night screen sunset correlation with deep sleep deficit",
        "Actionable causal explanations instead of empty time counters",
        "Dopamine loop habit pacing to preserve night regeneration"
      ],
      interactiveType: "digital"
    },
    {
      id: "doctor",
      tag: "FEATURE 05",
      title: "Smart Doctor Visit Summary",
      headline: "One click. A structured clinical brief ready for your physician.",
      desc: "Never struggle to remember symptoms or past test dates again. In one click, NOVA generates a clinician-ready medical brief summarizing recent symptoms, lab trends, wearable observations, and suggested discussion questions.",
      bulletPoints: [
        "Structured clinical timeline saving valuable consultation minutes",
        "Prioritized symptom & biomarker shift breakdown",
        "Clear, non-diagnostic discussion prompts for your doctor"
      ],
      interactiveType: "doctor"
    }
  ];

  return (
    <section id="feature-stories" className="feature-stories-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="stories-section-header">
          <span className="eyebrow">INTELLIGENCE MODULES</span>
          <h2 className="section-title">Deep Product Storytelling</h2>
          <p className="section-desc">
            Explore how NOVA connects disparate health dimensions into a coherent, lifelong preventive story.
          </p>
        </div>

        {/* Feature Story Chapters Tabs */}
        <div className="story-nav-tabs">
          {stories.map((story, idx) => (
            <button
              key={story.id}
              className={`story-tab-btn ${activeTab === idx ? 'active' : ''}`}
              onClick={() => setActiveTab(idx)}
            >
              <span className="tab-tag">{story.tag}</span>
              <span className="tab-title">{story.title}</span>
            </button>
          ))}
        </div>

        {/* Active Story Showcase Panel */}
        <div className="story-showcase-panel">
          
          {/* Left Narrative Column */}
          <div className="story-narrative-col">
            <span className="story-tag-badge">{stories[activeTab].tag}</span>
            <h3 className="story-main-title">{stories[activeTab].title}</h3>
            <h4 className="story-headline">{stories[activeTab].headline}</h4>
            <p className="story-paragraph">{stories[activeTab].desc}</p>
            
            <div className="story-bullets-list">
              {stories[activeTab].bulletPoints.map((point, pIdx) => (
                <div key={pIdx} className="story-bullet-item">
                  <span className="bullet-check">✓</span>
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="story-cta-row">
              <a href="#/dashboard" className="btn btn-primary story-btn">
                Experience in Dashboard →
              </a>
            </div>
          </div>

          {/* Right Visual Simulation Stage */}
          <div className="story-visual-stage">
            
            {/* Simulation 1: AI Lab Intelligence */}
            {stories[activeTab].interactiveType === 'lab' && (
              <div className="simulation-box lab-sim">
                <div className="sim-header">
                  <span className="sim-dot dot-red"></span>
                  <span className="sim-dot dot-yellow"></span>
                  <span className="sim-dot dot-green"></span>
                  <span className="sim-title">CLINICAL OCR & BIOMARKER PARSER</span>
                </div>
                
                <div className="lab-pdf-sheet">
                  <div className="pdf-scanner-beam"></div>
                  
                  <div className="pdf-header-row">
                    <span className="pdf-doc-title">Comprehensive Metabolic Panel (CMP)</span>
                    <span className="pdf-status-badge">OCR Parsed</span>
                  </div>

                  <div className="biomarker-extracted-table">
                    <div className="bm-row">
                      <span className="bm-name">Hemoglobin A1c</span>
                      <span className="bm-val">5.4 %</span>
                      <span className="bm-tag optimal">Optimal</span>
                    </div>
                    <div className="bm-row">
                      <span className="bm-name">Vitamin D (25-OH)</span>
                      <span className="bm-val">34 ng/mL</span>
                      <span className="bm-tag alert">-18% Shift</span>
                    </div>
                    <div className="bm-row">
                      <span className="bm-name">hs-CRP (Inflammation)</span>
                      <span className="bm-val">0.8 mg/L</span>
                      <span className="bm-tag optimal">Normal</span>
                    </div>
                    <div className="bm-row">
                      <span className="bm-name">Lymphocytes</span>
                      <span className="bm-val">1.9 K/uL</span>
                      <span className="bm-tag optimal">Optimal</span>
                    </div>
                  </div>

                  <div className="pdf-timeline-sync">
                    <span>⚡ Automatically mapped to 12-month Digital Health Twin baseline</span>
                  </div>
                </div>
              </div>
            )}

            {/* Simulation 2: Wearable Intelligence */}
            {stories[activeTab].interactiveType === 'wearable' && (
              <div className="simulation-box wearable-sim">
                <div className="smartwatch-frame">
                  <div className="watch-screen">
                    <div className="watch-top-time">09:41 AM</div>
                    
                    <div className="watch-ring-cluster">
                      <svg viewBox="0 0 100 100" className="watch-rings-svg">
                        <circle cx="50" cy="50" r="40" stroke="#1e293b" strokeWidth="8" fill="none" />
                        <circle cx="50" cy="50" r="40" stroke="#ED1B24" strokeWidth="8" fill="none" strokeDasharray="250" strokeDashoffset="45" />
                        
                        <circle cx="50" cy="50" r="28" stroke="#1e293b" strokeWidth="8" fill="none" />
                        <circle cx="50" cy="50" r="28" stroke="#3b82f6" strokeWidth="8" fill="none" strokeDasharray="175" strokeDashoffset="35" />
                        
                        <circle cx="50" cy="50" r="16" stroke="#1e293b" strokeWidth="8" fill="none" />
                        <circle cx="50" cy="50" r="16" stroke="#10b981" strokeWidth="8" fill="none" strokeDasharray="100" strokeDashoffset="15" />
                      </svg>
                    </div>

                    <div className="watch-metrics-grid">
                      <div className="w-metric">
                        <span className="w-label">Heart Rate</span>
                        <span className="w-val">68 BPM</span>
                      </div>
                      <div className="w-metric">
                        <span className="w-label">Sleep Score</span>
                        <span className="w-val">94%</span>
                      </div>
                      <div className="w-metric">
                        <span className="w-label">Active Steps</span>
                        <span className="w-val">10,420</span>
                      </div>
                      <div className="w-metric">
                        <span className="w-label">Recovery</span>
                        <span className="w-val">Peak</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Simulation 3: Lifestyle & Behavioral */}
            {stories[activeTab].interactiveType === 'lifestyle' && (
              <div className="simulation-box lifestyle-sim">
                <div className="lifestyle-matrix-card">
                  <span className="sim-title-sub">CIRCADIAN LIFESTYLE CO-DEPENDENCE</span>
                  
                  <div className="lifestyle-metrics-flow">
                    <div className="ls-card">
                      <span className="ls-icon">💧</span>
                      <span className="ls-title">Hydration Pacing</span>
                      <span className="ls-val">2.8 L / Day</span>
                      <span className="ls-impact">+14% Kidney metric stability</span>
                    </div>

                    <div className="ls-card">
                      <span className="ls-icon">🏃‍♂️</span>
                      <span className="ls-title">Zone 2 Aerobic</span>
                      <span className="ls-val">45 Mins</span>
                      <span className="ls-impact">Lowers RHR baseline</span>
                    </div>

                    <div className="ls-card">
                      <span className="ls-icon">🥗</span>
                      <span className="ls-title">Nutritional Window</span>
                      <span className="ls-val">10h Fasting</span>
                      <span className="ls-impact">Blood glucose stabilized</span>
                    </div>
                  </div>

                  <div className="ls-summary-bar">
                    <span>Compounding Effect: Autonomic recovery score elevated to 96%</span>
                  </div>
                </div>
              </div>
            )}

            {/* Simulation 4: Phone Addiction Intelligence */}
            {stories[activeTab].interactiveType === 'digital' && (
              <div className="simulation-box digital-sim">
                <div className="causal-chain-card">
                  <div className="causal-header">
                    <span className="causal-icon">📱</span>
                    <span className="causal-heading">NOVA Causal Chain Analysis</span>
                  </div>

                  <div className="chain-steps-vertical">
                    <div className="chain-step step-red">
                      <span className="chain-dot"></span>
                      <div className="chain-content">
                        <strong>Late-Night Scrolling Detected</strong>
                        <p>11:30 PM – 1:15 AM active screen luminescence</p>
                      </div>
                    </div>

                    <div className="chain-arrow-v">↓</div>

                    <div className="chain-step step-blue">
                      <span className="chain-dot"></span>
                      <div className="chain-content">
                        <strong>Melatonin & Sleep Architecture Deficit</strong>
                        <p>Deep restorative sleep reduced by <strong>28%</strong></p>
                      </div>
                    </div>

                    <div className="chain-arrow-v">↓</div>

                    <div className="chain-step step-dark">
                      <span className="chain-dot"></span>
                      <div className="chain-content">
                        <strong>Morning HRV & Cognitive Readiness Impact</strong>
                        <p>Autonomic recovery drops by <strong>34%</strong></p>
                      </div>
                    </div>
                  </div>

                  <div className="nova-verdict-box">
                    <strong>NOVA Explainable Insight:</strong>
                    <p>"Your late-night phone usage between 11:30 PM - 1:15 AM has consistently reduced your deep sleep quality and morning physical recovery."</p>
                  </div>
                </div>
              </div>
            )}

            {/* Simulation 5: Smart Doctor Visit Summary */}
            {stories[activeTab].interactiveType === 'doctor' && (
              <div className="simulation-box doctor-sim">
                <div className="clinical-brief-card">
                  <div className="brief-header">
                    <div className="brief-logo">NOVA CLINICAL SUMMARY BRIEF</div>
                    <span className="brief-ready-pill">Ready for Physician</span>
                  </div>

                  <div className="brief-section-block">
                    <span className="brief-label">PRIMARY OBSERVATION PERIOD</span>
                    <span className="brief-value">90-Day Longitudinal Multimodal Baseline</span>
                  </div>

                  <div className="brief-grid-sections">
                    <div className="brief-mini-box">
                      <strong>Recent Symptoms</strong>
                      <p>Intermittent afternoon fatigue recorded in weeks 4 & 7.</p>
                    </div>
                    <div className="brief-mini-box">
                      <strong>Laboratory Shift</strong>
                      <p>Vitamin D reduced by 18%; HbA1c stable at 5.4%.</p>
                    </div>
                    <div className="brief-mini-box">
                      <strong>Wearable Metrics</strong>
                      <p>Average RHR: 64 bpm; Sleep consistency: 8.2 hrs.</p>
                    </div>
                    <div className="brief-mini-box">
                      <strong>Suggested Discussion</strong>
                      <p>Review Vitamin D supplementation and seasonal baseline.</p>
                    </div>
                  </div>

                  <div className="brief-download-btn">
                    <span>📄 Export Doctor Summary Brief (PDF)</span>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
