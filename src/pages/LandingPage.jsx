import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowUpRight, 
  FileText, 
  Moon, 
  Zap, 
  Salad, 
  Activity, 
  Sparkles,
  ShieldCheck,
  Check
} from 'lucide-react';
import Navbar from '../components/Navbar';
import './LandingPage.css';

export default function LandingPage() {
  const navigate = useNavigate();
  const [activePillar, setActivePillar] = useState(0);

  const pillars = [
    {
      title: "Understands",
      summary: "Reads the deep physiological context behind every biomarker.",
      detail: "Instead of treating a blood test like an isolated number on paper, NOVA contextualizes parameters alongside your metabolic history, reference ranges, and lifestyle factors."
    },
    {
      title: "Learns",
      summary: "Evolves continuously with your real daily biometric telemetry.",
      detail: "Your resting heart rate, sleep architecture, recovery index, and activity pacing dynamically train your living Digital Health Twin with zero manual estimations."
    },
    {
      title: "Explains",
      summary: "Translates complex biological trajectories into clear human reasoning.",
      detail: "No opaque risk percentages. NOVA reveals the exact causal relationships—like how late-night screen exposure shifts nocturnal HRV and deep rest."
    },
    {
      title: "Guides",
      summary: "Prepares concise clinical briefs for your healthcare provider.",
      detail: "Bridges the gap between daily lifestyle and clinical visits by synthesizing months of data into a structured 1-page summary ready for your physician."
    }
  ];

  const convergenceStreams = [
    { name: "Laboratory Reports", icon: FileText },
    { name: "Sleep Architecture", icon: Moon },
    { name: "Daily Activity", icon: Zap },
    { name: "Nutrition Pacing", icon: Salad },
    { name: "Reported Symptoms", icon: Activity }
  ];

  return (
    <div className="landing-manifesto-root">
      <Navbar />

      {/* ──────────────── Chapter 1: HERO ──────────────── */}
      <section id="hero" className="manifesto-hero-section">
        <div className="container-manifesto">
          
          <div className="hero-text-stack">
            <h1 className="hero-manifesto-headline">
              Your Health<br />
              Shouldn't Be<br />
              A Mystery.
            </h1>

            <p className="hero-manifesto-sub">
              NOVA brings together your laboratory reports, wearables, and daily lifestyle into one evolving Digital Health Twin.
            </p>

            <div className="hero-manifesto-actions">
              <a href="#how-it-works" className="btn btn-secondary btn-manifesto-lg">
                See How It Works
              </a>
              <button className="btn btn-primary btn-manifesto-lg" onClick={() => navigate('/dashboard')}>
                <span>Launch Demo</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ──────────────── Chapter 2: THE ONE SENTENCE ──────────────── */}
      <section id="vision" className="manifesto-statement-section">
        <div className="container-manifesto">
          <div className="statement-box">
            <p className="statement-lead">Healthcare is fragmented.</p>
            <p className="statement-highlight">We connect the pieces.</p>
          </div>
        </div>
      </section>

      {/* ──────────────── Chapter 3: THE CONVERGENCE STREAM ──────────────── */}
      <section id="convergence" className="manifesto-convergence-section">
        <div className="container-manifesto">
          
          <div className="convergence-header">
            <span className="manifesto-label">CONVERGENCE</span>
            <h2 className="convergence-title">Five Streams. One Evolving Twin.</h2>
          </div>

          <div className="convergence-flow-visual">
            
            {/* Input stream chips */}
            <div className="streams-row">
              {convergenceStreams.map((stream, idx) => {
                const Icon = stream.icon;
                return (
                  <div key={idx} className="stream-chip-card">
                    <Icon size={18} className="stream-chip-icon" />
                    <span className="stream-chip-name">{stream.name}</span>
                  </div>
                );
              })}
            </div>

            {/* Convergence Connector SVG */}
            <div className="convergence-connector-wrap">
              <svg className="convergence-lines-svg" viewBox="0 0 600 80" fill="none">
                <path d="M 60 0 L 300 70" stroke="#E6E6E6" strokeWidth="1.5" />
                <path d="M 180 0 L 300 70" stroke="#E6E6E6" strokeWidth="1.5" />
                <path d="M 300 0 L 300 70" stroke="#304A96" strokeWidth="2" />
                <path d="M 420 0 L 300 70" stroke="#E6E6E6" strokeWidth="1.5" />
                <path d="M 540 0 L 300 70" stroke="#E6E6E6" strokeWidth="1.5" />
              </svg>
            </div>

            {/* Unified Twin Target */}
            <div className="unified-twin-node">
              <span className="twin-node-sub">UNIFIED BIOLOGICAL MODEL</span>
              <h3 className="twin-node-title">Digital Health Twin</h3>
            </div>

          </div>

        </div>
      </section>

      {/* ──────────────── Chapter 4: THE FOUR CAPABILITIES ──────────────── */}
      <section id="pillars" className="manifesto-pillars-section">
        <div className="container-manifesto">
          
          <div className="pillars-header">
            <span className="manifesto-label">CAPABILITIES</span>
            <h2 className="pillars-main-title">Built for Real Health Understanding</h2>
          </div>

          <div className="pillars-accordion-list">
            {pillars.map((pillar, idx) => {
              const isSelected = activePillar === idx;
              return (
                <div 
                  key={idx} 
                  className={`pillar-row-item ${isSelected ? 'active' : ''}`}
                  onMouseEnter={() => setActivePillar(idx)}
                  onClick={() => setActivePillar(idx)}
                >
                  <div className="pillar-left-header">
                    <span className="pillar-index">0{idx + 1}</span>
                    <h3 className="pillar-name">{pillar.title}</h3>
                  </div>

                  <div className="pillar-right-content">
                    <p className="pillar-summary">{pillar.summary}</p>
                    {isSelected && (
                      <p className="pillar-detail-expanded">{pillar.detail}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ──────────────── Chapter 5: FULL-SCREEN MANIFESTO QUOTE ──────────────── */}
      <section className="manifesto-quote-section">
        <div className="container-manifesto">
          <blockquote className="monumental-quote">
            “The future of healthcare isn't treating disease.<br />
            <span>It's understanding people.</span>”
          </blockquote>
        </div>
      </section>

      {/* ──────────────── Chapter 6: HOW IT WORKS (3 STEPS) ──────────────── */}
      <section id="how-it-works" className="manifesto-steps-section">
        <div className="container-manifesto">
          
          <div className="steps-header">
            <span className="manifesto-label">HOW IT WORKS</span>
            <h2 className="steps-title">Three Steps to Clarity</h2>
          </div>

          <div className="three-steps-grid">
            
            <div className="step-simple-card">
              <span className="step-num-big">01</span>
              <h3 className="step-heading">Connect</h3>
              <p className="step-body">
                Upload your laboratory reports or link wearable feeds using zero-knowledge, encrypted client privacy.
              </p>
            </div>

            <div className="step-simple-card">
              <span className="step-num-big">02</span>
              <h3 className="step-heading">Understand</h3>
              <p className="step-body">
                NOVA unites fragmented records into a living, longitudinal model of your physiological state.
              </p>
            </div>

            <div className="step-simple-card">
              <span className="step-num-big">03</span>
              <h3 className="step-heading">Improve</h3>
              <p className="step-body">
                Receive transparent causal insights and concise consultation briefs ready for your physician.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ──────────────── Chapter 7: BUILT AROUND TRUTH ──────────────── */}
      <section id="truth" className="manifesto-truth-section">
        <div className="container-manifesto">
          <div className="truth-card-inner">
            <span className="manifesto-label text-red">CORE COMMITMENT</span>
            <h2 className="truth-title">Built Around Truth.</h2>
            <p className="truth-desc">
              NOVA never invents, hallucinates, or estimates placeholder medical data.<br />
              Every insight comes directly from verified laboratory reports and authenticated wearable sensors.
            </p>
            <div className="truth-badges-row">
              <span className="truth-badge-pill">
                <Check size={14} /> Zero Synthetic Data
              </span>
              <span className="truth-badge-pill">
                <Check size={14} /> Explainable Clinical Reasoning
              </span>
              <span className="truth-badge-pill">
                <Check size={14} /> Physician Decision-Support
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── Chapter 8: FUTURE VISION ──────────────── */}
      <section className="manifesto-vision-section">
        <div className="container-manifesto">
          <div className="vision-text-stack">
            <span className="vision-imagine-tag">IMAGINE</span>
            <h2 className="vision-lines">
              Every heartbeat.<br />
              Every lab report.<br />
              Every healthy choice.<br />
              <span className="vision-connected-accent">Connected. Finally.</span>
            </h2>
          </div>
        </div>
      </section>

      {/* ──────────────── Chapter 9: THE FUTURE CTA ──────────────── */}
      <section className="manifesto-cta-section">
        <div className="container-manifesto">
          <div className="cta-wrapper">
            <h2 className="cta-headline">
              The Future of Healthcare Starts With Understanding.
            </h2>
            <p className="cta-sub">
              Experience the Digital Health Twin operating system.
            </p>
            <button className="btn btn-primary btn-manifesto-cta" onClick={() => navigate('/dashboard')}>
              <span>Launch Demo</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ──────────────── Minimal Footer ──────────────── */}
      <footer className="manifesto-footer">
        <div className="container-manifesto">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="brand-logo-root">N<span className="brand-o-red">O</span>VA</span>
              <span className="footer-tag">Building a Smarter, Preventive and Connected Healthcare Ecosystem.</span>
            </div>
            <div className="footer-bottom-meta">
              <span>© 2026 NOVA Health Intelligence Platform. All rights reserved.</span>
              <span>Clinical Decision Support System • Not an Autonomous Diagnostic Instrument.</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
