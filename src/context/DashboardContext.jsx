import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const DashboardContext = createContext();

export function DashboardProvider({ children }) {
  const { currentUser, userDoc } = useAuth();
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notificationsCount, setNotificationsCount] = useState(1);

  // Derive active user metadata from Firebase Auth & Firestore
  const userName = userDoc?.displayName || currentUser?.displayName || currentUser?.email?.split('@')[0] || "Member";

  const userProfile = {
    name: userName,
    email: currentUser?.email || "",
    role: userDoc?.profileCompleted ? "Active Member" : "New Member",
    healthScore: null, // Zero data - not yet calculated
    healthStatus: "Not Yet Initialized",
    setupStep: 1,
    totalSteps: 5,
    setupProgress: userDoc?.profileCompleted ? 20 : 0,
    digitalTwinStatus: userDoc?.profileCompleted ? "Initialized" : "Not Yet Created",
    connectedSources: 0,
    labReportsCount: 0,
    wearablesConnected: !!userDoc?.preferences?.wearableSync,
    lastSync: "No sources connected"
  };

  // Global Keyboard listener for Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        setIsCommandPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen]);

  const toggleCommandPalette = () => {
    setIsCommandPaletteOpen((prev) => !prev);
  };

  const closeCommandPalette = () => {
    setIsCommandPaletteOpen(false);
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev);
  };

  return (
    <DashboardContext.Provider
      value={{
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        toggleCommandPalette,
        closeCommandPalette,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        toggleSidebar,
        searchQuery,
        setSearchQuery,
        userProfile,
        notificationsCount,
        setNotificationsCount
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}
