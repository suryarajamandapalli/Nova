import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import CommandPalette from './CommandPalette';
import { DashboardProvider, useDashboard } from '../../context/DashboardContext';
import './DashboardLayout.css';

function DashboardInnerLayout() {
  const { isSidebarCollapsed } = useDashboard();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleMobileDrawer = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  const closeMobileDrawer = () => {
    setMobileDrawerOpen(false);
  };

  return (
    <div className="dashboard-app-container">
      
      {/* Global Command Palette (Ctrl+K) */}
      <CommandPalette />

      {/* Persistent Sidebar */}
      <div className={`sidebar-wrapper ${mobileDrawerOpen ? 'mobile-open' : ''}`}>
        <Sidebar onCloseMobile={closeMobileDrawer} />
      </div>

      {/* Mobile Backdrop Overlay */}
      {mobileDrawerOpen && (
        <div className="dashboard-mobile-backdrop" onClick={closeMobileDrawer}></div>
      )}

      {/* Main Workspace Frame */}
      <div className={`dashboard-main-frame ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Topbar onToggleMobile={toggleMobileDrawer} />
        
        <main className="dashboard-content-outlet">
          <Outlet />
        </main>
      </div>

    </div>
  );
}

export default function DashboardLayout() {
  return (
    <DashboardProvider>
      <DashboardInnerLayout />
    </DashboardProvider>
  );
}
