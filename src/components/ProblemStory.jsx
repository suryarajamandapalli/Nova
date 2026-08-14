import React, { useState, useEffect } from 'react';
import './ProblemStory.css';

export default function ProblemStory() {
  const [activeStep, setActiveStep] = useState(0);

  const sentences = [
    { text: "Healthcare is fragmented.", emphasis: "fragmented", highlight: false },
    { text: "Medical reports live in one place.", emphasis: "one place", highlight: false },
    { text: "Wearables live somewhere else.", emphasis: "somewhere else", highlight: false },
    { text: "Lifestyle is ignored.", emphasis: "ignored", highlight: false },
    { text: "Doctors see snapshots.", emphasis: "snapshots", highlight: false },
    { text: "People need the whole story.", emphasis: "whole story", highlight: false },
    { text: "NOVA changes everything.", emphasis: "everything", highlight: true }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % sentences.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [sentences.length]);

  return (
    <section id="problem" className="problem-story-section">
      <div className="container story-inner-container">
        
        <div className="story-eyebrow">
          <span className="eyebrow-red-dot"></span>
          <span>THE FUNDAMENTAL PROBLEM</span>
        </div>

        <div className="story-cascade-wrapper">
          {sentences.map((item, index) => {
            const isPassed = index <= activeStep;
            const isCurrent = index === activeStep;
            return (
              <div 
                key={index} 
                className={`story-phrase-row ${isPassed ? 'visible' : 'muted'} ${isCurrent ? 'active-glow' : ''} ${item.highlight ? 'nova-climax' : ''}`}
                onClick={() => setActiveStep(index)}
              >
                {index > 0 && <div className="story-arrow-down">↓</div>}
                <div className="story-sentence">
                  {item.highlight ? (
                    <span className="sentence-nova-highlight">
                      <span className="nova-brand-styled">N<span className="text-red">O</span>VA</span> changes everything.
                    </span>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Step Controller dots */}
        <div className="story-stepper-dots">
          {sentences.map((_, idx) => (
            <button 
              key={idx} 
              className={`step-dot ${activeStep === idx ? 'active' : ''}`}
              onClick={() => setActiveStep(idx)}
              aria-label={`Jump to sentence ${idx + 1}`}
            ></button>
          ))}
        </div>

      </div>
    </section>
  );
}
