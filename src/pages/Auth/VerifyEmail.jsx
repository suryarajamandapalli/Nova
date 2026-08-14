import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

export default function VerifyEmail() {
  const { currentUser, verifyEmail } = useAuth();
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const navigate = useNavigate();

  const handleResend = async () => {
    setResending(true);
    setResent(false);
    try {
      await verifyEmail();
      setResent(true);
    } catch (err) {
      console.warn(err);
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="auth-page-content auth-success-state">
      
      {/* Mail Icon */}
      <div className="auth-success-icon-wrap">
        <Mail size={32} />
      </div>

      <h1 className="auth-main-title">Verify your email</h1>
      <p className="auth-sub-desc" style={{ maxWidth: '360px' }}>
        We've sent a verification link to <strong>{currentUser?.email || 'your email'}</strong>. Please check your inbox.
      </p>

      {resent && (
        <div style={{
          marginTop: '1rem',
          fontSize: '0.82rem',
          color: '#16a34a',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem'
        }}>
          <CheckCircle2 size={15} />
          <span>Verification email resent successfully.</span>
        </div>
      )}

      <div className="success-state-actions">
        <button 
          className="btn btn-primary"
          style={{ width: '100%' }}
          onClick={() => navigate('/onboarding')}
        >
          <span>Continue to Health Setup</span>
          <ArrowRight size={16} />
        </button>

        <button 
          className="btn btn-secondary"
          style={{ width: '100%' }}
          onClick={handleResend}
          disabled={resending}
        >
          {resending ? <Loader2 size={16} className="animate-spin" /> : 'Resend Email'}
        </button>
      </div>

      <div className="auth-switch-footer" style={{ marginTop: '1.5rem' }}>
        <Link to="/dashboard">Skip for now</Link>
      </div>

    </div>
  );
}
