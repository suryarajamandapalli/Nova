import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Bell, 
  Menu, 
  LogOut, 
  User, 
  ChevronDown
} from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { useAuth } from '../../context/AuthContext';
import './Topbar.css';

export default function Topbar({ onToggleMobile }) {
  const { toggleCommandPalette, userProfile } = useDashboard();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  }).format(new Date());

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/auth/signin');
    } catch (e) {
      console.warn(e);
    }
  };

  const initial = userProfile?.name ? userProfile.name.charAt(0).toUpperCase() : 'U';

  return (
    <header className="dashboard-topbar">
      
      {/* Left Area: Mobile toggle & Search */}
      <div className="topbar-left-zone">
        <button 
          className="btn-mobile-menu-trigger" 
          onClick={onToggleMobile} 
          aria-label="Open Navigation"
        >
          <Menu size={20} />
        </button>

        {/* Minimal Search Bar */}
        <div className="topbar-search-trigger" onClick={toggleCommandPalette}>
          <Search size={16} className="search-icon-muted" />
          <span className="search-placeholder-text">Search...</span>
          <kbd className="search-shortcut-badge">⌘K</kbd>
        </div>
      </div>

      {/* Right Area: Date, Notifications, User Profile & Logout */}
      <div className="topbar-right-zone">
        
        {/* Current Date */}
        <div className="topbar-date-display">
          <span>{formattedDate}</span>
        </div>

        {/* Notification Icon */}
        <button className="topbar-icon-button" aria-label="Notifications">
          <Bell size={18} />
        </button>

        {/* User Avatar & Logout Menu */}
        <div className="topbar-user-dropdown-root">
          <button 
            className="topbar-user-trigger" 
            onClick={() => setShowUserMenu(!showUserMenu)}
            aria-expanded={showUserMenu}
          >
            <div className="user-avatar-circle">
              {initial}
            </div>
            <span className="user-display-name">{userProfile.name}</span>
            <ChevronDown size={14} className="user-dropdown-arrow" />
          </button>

          {showUserMenu && (
            <div className="topbar-user-menu-popover">
              <div className="user-menu-header">
                <strong>{userProfile.name}</strong>
                <span>{userProfile.email}</span>
              </div>
              <div className="user-menu-divider"></div>
              <button className="user-menu-item" onClick={() => navigate('/dashboard/settings')}>
                <User size={15} />
                <span>Settings</span>
              </button>
              <button className="user-menu-item item-danger" onClick={handleLogout}>
                <LogOut size={15} />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>

      </div>

    </header>
  );
}
