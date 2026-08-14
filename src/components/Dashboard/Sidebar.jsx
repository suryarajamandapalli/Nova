import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutGrid, 
  FileText, 
  Watch, 
  TrendingUp, 
  Sparkles, 
  HeartPulse, 
  FileCheck, 
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

export default function Sidebar({ onCloseMobile }) {
  const { isSidebarCollapsed, toggleSidebar } = useDashboard();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/auth/signin');
    } catch (e) {
      console.warn(e);
    }
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutGrid, end: true },
    { path: '/dashboard/reports', label: 'Lab Reports', icon: FileText },
    { path: '/dashboard/wearables', label: 'Wearables', icon: Watch },
    { path: '/dashboard/timeline', label: 'Health Timeline', icon: TrendingUp },
    { path: '/dashboard/insights', label: 'Health Insights', icon: Sparkles },
    { path: '/dashboard/lifestyle', label: 'Lifestyle', icon: HeartPulse },
    { path: '/dashboard/doctor-summary', label: 'Doctor Summary', icon: FileCheck },
    { path: '/dashboard/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className={`dashboard-sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
      
      {/* Brand Header */}
      <div className="sidebar-brand-header">
        <NavLink to="/" className="sidebar-brand-link">
          <div className="brand-logo-wrap">
            <span className="brand-logo-text">
              N<span className="brand-o-accent">O</span>VA
            </span>
          </div>
        </NavLink>
        <button 
          className="sidebar-collapse-toggle" 
          onClick={toggleSidebar} 
          aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isSidebarCollapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-nav-container">
        <div className="nav-links-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onCloseMobile}
                className={({ isActive }) => `sidebar-nav-link ${isActive ? 'active' : ''}`}
                title={isSidebarCollapsed ? item.label : undefined}
              >
                <div className="nav-icon-container">
                  <Icon size={18} />
                </div>
                {!isSidebarCollapsed && <span className="nav-link-label">{item.label}</span>}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Logout Action at Bottom */}
      <div className="sidebar-bottom-action">
        <button 
          className="sidebar-nav-link btn-sidebar-logout" 
          onClick={handleLogout}
          title={isSidebarCollapsed ? "Log Out" : undefined}
        >
          <div className="nav-icon-container">
            <LogOut size={18} />
          </div>
          {!isSidebarCollapsed && <span className="nav-link-label">Log Out</span>}
        </button>
      </div>

    </aside>
  );
}
