import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LabReportProvider } from './context/LabReportContext';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import AuthLayout from './components/Auth/AuthLayout';

// Pages
import LandingPage from './pages/LandingPage';
import SignIn from './pages/Auth/SignIn';
import SignUp from './pages/Auth/SignUp';
import VerifyEmail from './pages/Auth/VerifyEmail';
import ForgotPassword from './pages/Auth/ForgotPassword';
import Onboarding from './pages/Auth/Onboarding';

// Dashboard Pages
import DashboardLayout from './components/Dashboard/DashboardLayout';
import Overview from './pages/Dashboard/Overview';
import Reports from './pages/Dashboard/Reports';
import LabReportProcessing from './pages/Dashboard/LabReportProcessing';
import ExtractionReview from './pages/Dashboard/ExtractionReview';
import Wearables from './pages/Dashboard/Wearables';
import Timeline from './pages/Dashboard/Timeline';
import Insights from './pages/Dashboard/Insights';
import Lifestyle from './pages/Dashboard/Lifestyle';
import DoctorSummary from './pages/Dashboard/DoctorSummary';
import Settings from './pages/Dashboard/Settings';
import Help from './pages/Dashboard/Help';

function App() {
  return (
    <AuthProvider>
      <LabReportProvider>
        <HashRouter>
          <Routes>
            {/* Public Landing Page */}
            <Route path="/" element={<LandingPage />} />

            {/* Authentication Routes */}
            <Route path="/auth" element={<AuthLayout />}>
              <Route index element={<Navigate to="/auth/signin" replace />} />
              <Route path="signin" element={<SignIn />} />
              <Route path="signup" element={<SignUp />} />
              <Route path="verify-email" element={<VerifyEmail />} />
              <Route path="forgot-password" element={<ForgotPassword />} />
            </Route>

            {/* Onboarding Wizard (Guarded) */}
            <Route 
              path="/onboarding" 
              element={
                <ProtectedRoute>
                  <Onboarding />
                </ProtectedRoute>
              } 
            />

            {/* Protected Dashboard Operating System */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Overview />} />
              
              {/* Clinical Document Intelligence Engine Routes */}
              <Route path="reports" element={<Reports />} />
              <Route path="reports/process" element={<LabReportProcessing />} />
              <Route path="reports/review" element={<ExtractionReview />} />

              <Route path="wearables" element={<Wearables />} />
              <Route path="timeline" element={<Timeline />} />
              <Route path="insights" element={<Insights />} />
              <Route path="lifestyle" element={<Lifestyle />} />
              <Route path="doctor-summary" element={<DoctorSummary />} />
              <Route path="settings" element={<Settings />} />
              <Route path="help" element={<Help />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </HashRouter>
      </LabReportProvider>
    </AuthProvider>
  );
}

export default App;
