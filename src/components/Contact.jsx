import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    // Very simple email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
    setError('');
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        
        <div className="contact-info">
          <span className="eyebrow">CONNECT</span>
          <h2 className="section-title">Inquiries & Partnerships</h2>
          <p className="contact-info-text">
            NOVA is actively collaborating with clinical researchers, institutions, and health platforms to validate longitudinal health logic.
          </p>
          <p className="contact-info-text">
            For collaborative research opportunities, technical integration inquiries, or general product questions, please submit your information through the secure portal.
          </p>
        </div>

        <div className="contact-form-container">
          {submitted ? (
            <div className="contact-success-state animate-fade-in-up">
              <div className="success-icon-circle">
                <svg viewBox="0 0 24 24" className="success-svg" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3>Message Received</h3>
              <p>Thank you for reaching out. A NOVA representative will respond to your inquiry via the provided email address.</p>
              <button className="btn btn-secondary" onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', message: '' }); }}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              {error && <div className="form-error-banner">{error}</div>}
              
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">Name</label>
                <input 
                  type="text" 
                  id="contact-name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange}
                  className="form-control" 
                  placeholder="Your Full Name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">Email Address</label>
                <input 
                  type="email" 
                  id="contact-email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange}
                  className="form-control" 
                  placeholder="you@institution.org"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">Message</label>
                <textarea 
                  id="contact-message" 
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange}
                  className="form-control" 
                  placeholder="Detail your collaborative inquiry or product questions..."
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-submit">
                Connect with NOVA
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
