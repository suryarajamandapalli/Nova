import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, AlertCircle, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [localError, setLocalError] = useState('');

  const { forgotPassword, error: authError, setError } = useAuth();

  const handleReset = async (e) => {
    e.preventDefault();
    setLocalError('');
    setError(null);

    if (!email.trim()) {
      setLocalError("Please enter your email address.");
      return;
    }

    setSubmitting(true);
    try {
      await forgotPassword(email.trim());
      setSubmitted(true);
    } catch (err) {
      // Handled by context
    } finally {
      setSubmitting(false);
    }
  };

  const currentError = localError || authError;

  if (submitted) {
    return (
      <div className="auth-page-content auth-success-state">
        <div className="auth-success-icon-wrap">
          <CheckCircle2 size={32} />
        </div>
        <h1 className="auth-main-title">Check your inbox</h1>
        <p className="auth-sub-desc" style={{ maxWidth: '360px' }}>
          We've sent a password reset link to <strong>{email}</strong>. Follow the link to choose a new password.
        </p>

        <div className="success-state-actions">
          <Link to="/auth/signin" className="btn btn-primary" style={{ width: '100%' }}>
            Return to Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page-content">
      
      <div className="auth-header-block">
        <h1 className="auth-main-title">Reset Password</h1>
        <p className="auth-sub-desc">
          Enter your email and we'll send you instructions to reset your password.
        </p>
      </div>

      {currentError && (
        <div className="auth-error-banner">
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{currentError}</span>
        </div>
      )}

      <form className="auth-form-stack" onSubmit={handleReset}>
        
        <div className="auth-input-group">
          <label className="auth-input-label">Email Address</label>
          <input 
            type="email" 
            className="auth-text-input" 
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-primary btn-auth-submit"
          disabled={submitting}
        >
          {submitting ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <>
              <span>Send Reset Instructions</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>

      </form>

      <div className="auth-switch-footer">
        <span>Remembered your password?</span>
        <Link to="/auth/signin">Sign In</Link>
      </div>

    </div>
  );
}
