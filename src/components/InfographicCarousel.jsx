import React, { useState } from 'react';
import './InfographicCarousel.css';

export default function InfographicCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: "Early Detection Matters",
      desc: "Early action can reduce risk of complications significantly.",
      visual: (
        <div className="infographic-donut-visual">
          <svg viewBox="0 0 100 100" className="donut-svg">
            <circle cx="50" cy="50" r="38" fill="none" stroke="#23408E" strokeWidth="9" />
            <circle 
              cx="50" 
              cy="50" 
              r="38" 
              fill="none" 
              stroke="#ED1B24" 
              strokeWidth="9" 
              strokeDasharray="238" 
              strokeDashoffset="71" 
              strokeLinecap="round" 
              transform="rotate(-90 50 50)" 
            />
            <text x="50" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">70%</text>
          </svg>
        </div>
      )
    },
    {
      title: "Fragmented Data, Missed Signals",
      desc: "Health data is scattered across reports, clinics and visits.",
      visual: (
        <div className="infographic-scatter-visual">
          <svg viewBox="0 0 140 70" className="scatter-svg">
            <line x1="10" y1="45" x2="130" y2="25" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
            {/* Scattered dots */}
            <circle cx="20" cy="52" r="3" fill="#60a5fa" />
            <circle cx="35" cy="38" r="2.5" fill="#93c5fd" />
            <circle cx="45" cy="55" r="3" fill="#3b82f6" />
            <circle cx="60" cy="30" r="2.5" fill="#ED1B24" />
            <circle cx="75" cy="42" r="3" fill="#60a5fa" />
            <circle cx="90" cy="20" r="2.5" fill="#93c5fd" />
            <circle cx="105" cy="35" r="3" fill="#ED1B24" />
            <circle cx="120" cy="22" r="3" fill="#60a5fa" />
          </svg>
        </div>
      )
    },
    {
      title: "NOVA Connects the Dots",
      desc: "We turn scattered data into a clear health trajectory.",
      visual: (
        <div className="infographic-connect-visual">
          <svg viewBox="0 0 140 70" className="connect-svg">
            <path d="M 15 55 Q 50 50, 80 35 T 125 15" fill="none" stroke="#ED1B24" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="15" cy="55" r="3" fill="#60a5fa" />
            <circle cx="50" cy="48" r="3.5" fill="#3b82f6" />
            <circle cx="80" cy="35" r="4" fill="#ED1B24" />
            <circle cx="105" cy="24" r="4" fill="#ED1B24" />
            <circle cx="125" cy="15" r="5" fill="#FFFFFF" />
            <circle cx="125" cy="15" r="8" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" className="pulse-point" />
          </svg>
        </div>
      )
    },
    {
      title: "Informed Action, Better Outcomes",
      desc: "Timely insights lead to better decisions and healthier lives.",
      visual: (
        <div className="infographic-team-visual">
          <svg viewBox="0 0 140 70" className="team-svg">
            {/* Person 1 */}
            <circle cx="35" cy="30" r="6" fill="#385399" />
            <path d="M 23 55 A 12 12 0 0 1 47 55" fill="#385399" />
            
            {/* Person 2 (Center highlight) */}
            <circle cx="70" cy="24" r="8" fill="#FFFFFF" />
            <path d="M 54 55 A 16 16 0 0 1 86 55" fill="#FFFFFF" />

            {/* Person 3 */}
            <circle cx="105" cy="30" r="6" fill="#ED1B24" />
            <path d="M 93 55 A 12 12 0 0 1 117 55" fill="#ED1B24" />
          </svg>
        </div>
      )
    }
  ];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  return (
    <section className="infographic-banner-section">
      <div className="container banner-inner">
        
        {/* Navigation Arrow Left */}
        <button className="carousel-nav-btn btn-left" onClick={handlePrev} aria-label="Previous">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* 4 Cards Grid */}
        <div className="infographic-cards-grid">
          {slides.map((slide, index) => (
            <div key={index} className={`info-card ${activeSlide === index ? 'active' : ''}`}>
              <h3 className="info-card-title">{slide.title}</h3>
              <p className="info-card-desc">{slide.desc}</p>
              <div className="info-card-visual-wrapper">
                {slide.visual}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrow Right */}
        <button className="carousel-nav-btn btn-right" onClick={handleNext} aria-label="Next">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

      </div>

      {/* Pagination Dots */}
      <div className="banner-pagination-dots">
        {slides.map((_, idx) => (
          <span 
            key={idx} 
            className={`dot ${activeSlide === idx ? 'active' : ''}`}
            onClick={() => setActiveSlide(idx)}
          ></span>
        ))}
      </div>
    </section>
  );
}
