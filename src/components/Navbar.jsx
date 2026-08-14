import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="manifesto-nav">
      <div className="nav-container-inner">
        
        {/* Brand */}
        <a href="#hero" className="brand-logo-root">
          N<span className="brand-o-red">O</span>VA
        </a>

        {/* Minimal Navigation Links */}
        <nav className="nav-links-menu">
          <button className="nav-text-btn" onClick={() => scrollToSection('vision')}>Vision</button>
          <button className="nav-text-btn" onClick={() => scrollToSection('convergence')}>Convergence</button>
          <button className="nav-text-btn" onClick={() => scrollToSection('pillars')}>Capabilities</button>
          <button className="nav-text-btn" onClick={() => scrollToSection('how-it-works')}>How It Works</button>
          <button className="nav-text-btn" onClick={() => scrollToSection('truth')}>Truth</button>
        </nav>

        {/* Action Button */}
        <div className="nav-actions">
          <button className="btn btn-primary btn-nav-launch" onClick={() => navigate('/dashboard')}>
            <span>Launch Demo</span>
            <ArrowUpRight size={15} />
          </button>
        </div>

      </div>
    </header>
  );
}
