import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Upload, 
  Watch, 
  TrendingUp, 
  Sparkles, 
  FileCheck, 
  Settings, 
  HelpCircle, 
  HeartPulse, 
  Moon,
  CornerDownLeft
} from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import './CommandPalette.css';

export default function CommandPalette() {
  const { isCommandPaletteOpen, closeCommandPalette } = useDashboard();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const commands = [
    { id: 'overview', title: 'Dashboard Overview', category: 'Navigation', icon: HeartPulse, path: '/dashboard' },
    { id: 'reports', title: 'Lab Reports', category: 'Biomarkers', icon: Upload, path: '/dashboard/reports' },
    { id: 'wearables', title: 'Wearables Ecosystem', category: 'Sensors', icon: Watch, path: '/dashboard/wearables' },
    { id: 'timeline', title: 'Health Timeline', category: 'Trajectory', icon: TrendingUp, path: '/dashboard/timeline' },
    { id: 'insights', title: 'Health Insights', category: 'Intelligence', icon: Sparkles, path: '/dashboard/insights' },
    { id: 'lifestyle', title: 'Lifestyle & Routines', category: 'Habits', icon: Moon, path: '/dashboard/lifestyle' },
    { id: 'doctor', title: 'Doctor Summary Brief', category: 'Clinical', icon: FileCheck, path: '/dashboard/doctor-summary' },
    { id: 'settings', title: 'Account Settings', category: 'Preferences', icon: Settings, path: '/dashboard/settings' },
    { id: 'help', title: 'Help & Safety Guidelines', category: 'Safety', icon: HelpCircle, path: '/dashboard/help' },
  ];

  const filteredCommands = query.trim() === ''
    ? commands
    : commands.filter(c => c.title.toLowerCase().includes(query.toLowerCase()) || c.category.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isCommandPaletteOpen]);

  const handleSelect = (cmd) => {
    closeCommandPalette();
    if (cmd.path) {
      navigate(cmd.path);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
    } else if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
      e.preventDefault();
      handleSelect(filteredCommands[selectedIndex]);
    } else if (e.key === 'Escape') {
      closeCommandPalette();
    }
  };

  if (!isCommandPaletteOpen) return null;

  return (
    <div className="command-palette-backdrop" onClick={closeCommandPalette}>
      <div 
        className="command-palette-modal" 
        onClick={(e) => e.stopPropagation()} 
        onKeyDown={handleKeyDown}
      >
        
        {/* Search Input Bar */}
        <div className="palette-input-bar">
          <Search size={18} className="palette-search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="palette-search-input"
            placeholder="Type a command or search workspace..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
          />
          <kbd className="palette-esc-badge" onClick={closeCommandPalette}>ESC</kbd>
        </div>

        {/* Results List */}
        <div className="palette-results-list">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = selectedIndex === idx;
              return (
                <div
                  key={cmd.id}
                  className={`palette-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelect(cmd)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                >
                  <div className="palette-item-left">
                    <div className="palette-item-icon-box">
                      <Icon size={16} />
                    </div>
                    <span className="palette-item-title">{cmd.title}</span>
                  </div>
                  <div className="palette-item-right">
                    <span className="palette-item-cat">{cmd.category}</span>
                    {isSelected && <CornerDownLeft size={13} className="palette-enter-indicator" />}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="palette-no-results">
              <span>No commands found matching "{query}"</span>
            </div>
          )}
        </div>

        {/* Palette Footer Shortcuts */}
        <div className="palette-footer-hint">
          <div className="footer-hint-group">
            <kbd className="key-kbd">↑</kbd>
            <kbd className="key-kbd">↓</kbd>
            <span>to navigate</span>
          </div>
          <div className="footer-hint-group">
            <kbd className="key-kbd">↵</kbd>
            <span>to select</span>
          </div>
          <div className="footer-hint-group">
            <kbd className="key-kbd">ESC</kbd>
            <span>to close</span>
          </div>
        </div>

      </div>
    </div>
  );
}
