import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

export default function SignUp() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreePrivacy, setAgreePrivacy] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');

  const { register, loginGoogle, error: authError, setError } = useAuth();
  const navigate = useNavigate();

  const handleEmailSignUp = async (e) => {
    e.preventDefault();
    setLocalError('');
    setError(null);

    if (!firstName.trim()) {
      setLocalError("Please enter your first name.");
      return;
    }
    if (!email.trim() || !password) {
      setLocalError("Please fill in all required fields.");
      return;
    }
    if (password !== confirmPassword) {
      setLocalError("Passwords do not match. Please re-enter.");
      return;
    }
    if (password.length < 6) {
      setLocalError("Password must be at least 6 characters.");
      return;
    }
    if (!agreePrivacy) {
      setLocalError("Please accept the privacy policy to continue.");
      return;
    }

    setSubmitting(true);
    try {
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
      await register(email.trim(), password, fullName);
      navigate('/onboarding', { replace: true });
    } catch (err) {
      // Error handled by AuthContext
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setLocalError('');
    setError(null);
    setSubmitting(true);
    try {
      await loginGoogle();
      navigate('/onboarding', { replace: true });
    } catch (err) {
      // Handled by context
    } finally {
      setSubmitting(false);
    }
  };

  const currentError = localError || authError;

  return (
    <div className="auth-page-content">
      
      {/* Heading */}
      <div className="auth-header-block">
        <h1 className="auth-main-title">Create Account</h1>
        <p className="auth-sub-desc">Start building your Digital Health Twin.</p>
      </div>

      {/* Error Alert */}
      {currentError && (
        <div className="auth-error-banner">
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{currentError}</span>
        </div>
      )}

      {/* Sign Up Form */}
      <form className="auth-form-stack" onSubmit={handleEmailSignUp}>
        
        <div className="form-grid-2">
          <div className="auth-input-group">
            <label className="auth-input-label">First Name</label>
            <input 
              type="text" 
              className="auth-text-input" 
              placeholder="e.g. Raja"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </div>
          <div className="auth-input-group">
            <label className="auth-input-label">Last Name</label>
            <input 
              type="text" 
              className="auth-text-input" 
              placeholder="e.g. Sharma"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>

        <div className="auth-input-group">
          <label className="auth-input-label">Email Address</label>
          <input 
            type="email" 
            className="auth-text-input" 
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>

        <div className="auth-input-group">
          <label className="auth-input-label">Password</label>
          <input 
            type="password" 
            className="auth-text-input" 
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password"
          />
        </div>

        <div className="auth-input-group">
          <label className="auth-input-label">Confirm Password</label>
          <input 
            type="password" 
            className="auth-text-input" 
            placeholder="Repeat password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            autoComplete="new-password"
          />
        </div>

        <label className="auth-checkbox-row">
          <input 
            type="checkbox" 
            checked={agreePrivacy}
            onChange={(e) => setAgreePrivacy(e.target.checked)}
          />
          <span>I agree to the <strong>Privacy Policy</strong> & terms</span>
        </label>

        <button 
          type="submit" 
          className="btn btn-primary btn-auth-submit"
          disabled={submitting}
        >
          {submitting ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <>
              <span>Create Account</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>

      </form>

      {/* Divider */}
      <div className="auth-divider-line">
        <span>OR</span>
      </div>

      {/* Google Provider Button */}
      <button 
        type="button" 
        className="btn-google-auth"
        onClick={handleGoogleSignUp}
        disabled={submitting}
      >
        <svg className="google-icon-svg" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
        </svg>
        <span>Continue with Google</span>
      </button>

      {/* Switch to Sign In */}
      <div className="auth-switch-footer">
        <span>Already have an account?</span>
        <Link to="/auth/signin">Sign In</Link>
      </div>

    </div>
  );
}
