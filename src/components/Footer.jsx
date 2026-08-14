import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-dark">
      <div className="container footer-main-grid">
        
        {/* Brand Column */}
        <div className="footer-brand-col">
          <div className="footer-logo">
            N<span className="footer-o-red">O</span>VA
          </div>
          <p className="footer-brand-desc">
            AI-powered multimodal health intelligence for early insight, preventive action and better health outcomes.
          </p>
          <div className="footer-social-links">
            {/* LinkedIn */}
            <a href="#hero" className="social-icon-box" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25c-.95 0-1.72.77-1.72 1.72s.77 1.73 1.72 1.73 1.73-.78 1.73-1.73-.78-1.72-1.73-1.72z" />
              </svg>
            </a>
            {/* Twitter */}
            <a href="#hero" className="social-icon-box" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
              </svg>
            </a>
            {/* Instagram */}
            <a href="#hero" className="social-icon-box" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Company Column */}
        <div className="footer-nav-col">
          <h4>Company</h4>
          <a href="#about" className="footer-link">About Us</a>
          <a href="#about" className="footer-link">Careers</a>
          <a href="#about" className="footer-link">Privacy Policy</a>
          <a href="#about" className="footer-link">Terms of Service</a>
        </div>

        {/* Services Column */}
        <div className="footer-nav-col">
          <h4>Services</h4>
          <a href="#services" className="footer-link">Health Analysis</a>
          <a href="#services" className="footer-link">Risk Insights</a>
          <a href="#services" className="footer-link">Preventive Guidance</a>
          <a href="#services" className="footer-link">Research Intelligence</a>
        </div>

        {/* Support Column */}
        <div className="footer-nav-col">
          <h4>Support</h4>
          <a href="#contact" className="footer-link">Contact Us</a>
          <a href="#/dashboard" className="footer-link">Help Center</a>
          <a href="#/dashboard" className="footer-link">FAQs</a>
        </div>

        {/* Contact Column */}
        <div className="footer-nav-col footer-contact-col">
          <h4>Contact</h4>
          <div className="footer-contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <span>hello@novahealth.ai</span>
          </div>

          <div className="footer-contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>+91 98765 43210</span>
          </div>

          <div className="footer-contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>India</span>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="footer-copyright-bar">
        <div className="container copyright-text">
          © 2025 NOVA Health Intelligence. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
