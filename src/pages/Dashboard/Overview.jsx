import React, { useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import './Overview.css';

export default function Overview() {
  const { userProfile } = useDashboard();
  const userName = userProfile?.name || 'Member';

  // Dynamic time-aware & contextual greeting
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      return `Good morning, ${userName}.`;
    } else if (hour >= 12 && hour < 17) {
      return `Good afternoon, ${userName}.`;
    } else if (hour >= 17 && hour < 22) {
      return `Good evening, ${userName}.`;
    } else {
      return `Welcome back, ${userName}.`;
    }
  }, [userName]);

  return (
    <div className="dashboard-clean-workspace">
      <h1 className="dashboard-title">{greeting}</h1>
      <p className="dashboard-welcome-msg">Welcome to NOVA.</p>
    </div>
  );
}
