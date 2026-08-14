import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  // 1. Loading: Wait for Firebase auth session to initialize
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#FFFFFF',
        fontFamily: 'Figtree, sans-serif'
      }}>
        <div style={{
          fontSize: '1.6rem',
          fontWeight: 800,
          color: '#304A96',
          letterSpacing: '0.08em',
          marginBottom: '0.75rem'
        }}>
          N<span style={{ color: '#ED1C24' }}>O</span>VA
        </div>
        <div style={{
          fontSize: '0.85rem',
          color: '#64748b',
          fontWeight: 500
        }}>
          Synchronizing clinical session...
        </div>
      </div>
    );
  }

  // 2. Unauthenticated: Redirect to login
  if (!currentUser) {
    return <Navigate to="/auth/signin" state={{ from: location }} replace />;
  }

  // 3. Authenticated: Render protected view
  return children;
}
