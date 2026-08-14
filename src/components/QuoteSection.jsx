import React from 'react';
import './QuoteSection.css';

export default function QuoteSection() {
  return (
    <section className="quote-gradient-banner">
      <div className="container quote-content-wrapper">
        <blockquote className="quote-phrase">
          <span className="quote-mark">“</span> The best time to act on your health is before you have to. <span className="quote-mark">”</span>
        </blockquote>
        <span className="quote-author">— Unknown</span>
      </div>
    </section>
  );
}
