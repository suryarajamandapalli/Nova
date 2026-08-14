import React, { useState } from 'react';
import { 
  HelpCircle, 
  ShieldAlert, 
  ChevronDown, 
  ChevronUp, 
  Mail, 
  BookOpen, 
  Lock, 
  FileText,
  LifeBuoy
} from 'lucide-react';
import './Help.css';

export default function Help() {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: "What exactly is a Digital Health Twin?",
      a: "A Digital Health Twin is a dynamic computational model of your physiological state. Rather than treating lab reports and smartwatch readings as isolated numbers, NOVA connects them into an evolving digital baseline that tracks how your health progresses over weeks, months, and years."
    },
    {
      q: "Does NOVA provide formal medical diagnoses or prescriptions?",
      a: "No. NOVA is a proactive clinical intelligence and decision-support platform designed for early awareness, trend recognition, and physician consultation prep. It is not an autonomous diagnostic instrument and does not prescribe medication or replace emergency medical care."
    },
    {
      q: "How does NOVA protect my clinical data privacy?",
      a: "Your medical files and wearable feeds are secured with end-to-end encryption. All population-level research contributions through the Community Health Intelligence Network utilize zero-knowledge differential privacy, ensuring your individual identity can never be reverse-engineered."
    },
    {
      q: "Which wearable devices and laboratory formats are supported?",
      a: "NOVA connects with Apple HealthKit, Google Health Connect, Garmin, Fitbit, and Oura Ring. For diagnostic reports, standard PDF documents, scans, and high-resolution clinical images from major laboratories (e.g., Quest, LabCorp, Metropolis) are supported."
    }
  ];

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? -1 : idx);
  };

  return (
    <div className="help-page-container">
      
      {/* Header */}
      <div className="page-header-row">
        <div>
          <span className="micro-heading">DOCUMENTATION & SAFETY</span>
          <h1 className="page-main-title">Help & Clinical Safety Guidelines</h1>
          <p className="page-lead-desc">
            Explore platform documentation, understand our responsible clinical AI guardrails, and learn how to maximize your Digital Health Twin.
          </p>
        </div>
      </div>

      {/* Clinical Safety Notice Banner */}
      <div className="safety-warning-banner">
        <div className="safety-icon-wrap">
          <ShieldAlert size={24} className="safety-icon" />
        </div>
        <div className="safety-text-col">
          <h3 className="safety-title">Responsible Clinical AI & Guardrail Policy</h3>
          <p className="safety-desc">
            NOVA is engineered strictly as an educational and clinical decision-support ecosystem. All insights, longitudinal biomarker correlations, and habit observations are intended to facilitate informed conversations with licensed physicians, not to supersede clinical diagnosis.
          </p>
        </div>
      </div>

      {/* Documentation Grid */}
      <div className="help-resources-grid">
        <div className="resource-card">
          <BookOpen size={20} className="res-icon" />
          <h4>Digital Twin Methodology</h4>
          <p>Learn how multimodal sensor fusion constructs your living physiological baseline.</p>
        </div>
        <div className="resource-card">
          <Lock size={20} className="res-icon" />
          <h4>Zero-Knowledge Privacy</h4>
          <p>Read our technical cryptographic whitepaper on health record protection.</p>
        </div>
        <div className="resource-card">
          <FileText size={20} className="res-icon" />
          <h4>Doctor Brief Best Practices</h4>
          <p>How to share your longitudinal 1-page summary with healthcare professionals.</p>
        </div>
      </div>

      {/* FAQ Accordion Section */}
      <div className="faq-accordion-section">
        <h3 className="faq-section-title">Frequently Asked Questions</h3>
        
        <div className="faq-list-stack">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className={`faq-card-item ${isOpen ? 'open' : ''}`}>
                <button className="faq-question-btn" onClick={() => toggleFaq(idx)}>
                  <span className="faq-q-text">{faq.q}</span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {isOpen && (
                  <div className="faq-answer-body">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Support Contact Box */}
      <div className="support-contact-box">
        <div className="support-icon-circle">
          <LifeBuoy size={24} />
        </div>
        <div className="support-content">
          <h4>Need Clinical Or Technical Assistance?</h4>
          <p>Our clinical engineering team is available for platform onboarding and researcher inquiry.</p>
          <a href="mailto:support@novahealth.ai" className="btn btn-secondary btn-support-email">
            <Mail size={14} />
            <span>Contact support@novahealth.ai</span>
          </a>
        </div>
      </div>

    </div>
  );
}
