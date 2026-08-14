import React, { useState } from 'react';
import { 
  Globe, 
  ShieldCheck, 
  Lock, 
  Users, 
  CheckCircle2, 
  Info,
  Sliders
} from 'lucide-react';
import './Community.css';

export default function Community() {
  const [researchConsent, setResearchConsent] = useState(false);

  return (
    <div className="community-page-container">
      
      {/* Header */}
      <div className="page-header-row">
        <div>
          <span className="micro-heading">PUBLIC HEALTH & RESEARCH</span>
          <h1 className="page-main-title">Community Health Intelligence</h1>
          <p className="page-lead-desc">
            Community Intelligence becomes available as users voluntarily contribute anonymized, de-identified health trends. NOVA never creates fabricated population datasets or fake geographical heatmaps.
          </p>
        </div>
      </div>

      {/* Zero Knowledge Community Standby Card */}
      <div className="community-standby-hero-card">
        
        <div className="community-icon-aura">
          <Globe size={42} className="globe-icon" />
        </div>

        <h2 className="community-standby-title">Awaiting De-Identified Network Aggregation</h2>
        <p className="community-standby-desc">
          When activated by participating members, the Community Intelligence Network utilizes zero-knowledge differential privacy to spot emerging public health patterns—such as regional vitamin D shifts or campus exam fatigue—without compromising individual confidentiality.
        </p>

        <div className="community-privacy-pillars">
          <div className="pillar-item">
            <ShieldCheck size={18} className="icon-green" />
            <div>
              <strong>Differential Privacy</strong>
              <p>Cryptographic noise prevents tracing data back to any individual twin.</p>
            </div>
          </div>

          <div className="pillar-item">
            <Lock size={18} className="icon-blue" />
            <div>
              <strong>Zero-Knowledge Protocols</strong>
              <p>Computations run on encrypted datasets without revealing raw values.</p>
            </div>
          </div>

          <div className="pillar-item">
            <Sliders size={18} className="icon-purple" />
            <div>
              <strong>Explicit Opt-in Consent</strong>
              <p>You maintain full sovereign control over whether your twin contributes.</p>
            </div>
          </div>
        </div>

        {/* Consent Toggle Box */}
        <div className="consent-action-box">
          <div className="consent-text">
            <strong>Voluntary Research Participation</strong>
            <p>Contribute anonymized, de-identified statistical signals to public health research.</p>
          </div>
          <button 
            className={`btn-consent-toggle ${researchConsent ? 'active' : ''}`}
            onClick={() => setResearchConsent(!researchConsent)}
          >
            {researchConsent ? 'Consent Granted (Opted In)' : 'Enable Anonymous Contribution'}
          </button>
        </div>

      </div>

    </div>
  );
}
