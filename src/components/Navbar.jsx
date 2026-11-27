import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  LogIn, 
  LayoutDashboard, 
  Bell 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ isDarkMode, onToggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="public-navbar">
      <div className="navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand" onClick={() => setMobileMenuOpen(false)}>
          <div className="logo-icon-box">
            <GraduationCap size={24} strokeWidth={2.4} />
          </div>
          <div className="brand-text-group">
            <span className="brand-name">CampusNotice</span>
            <span className="brand-tagline">College Portal</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="nav-links-desktop">
          <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/notices" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            Notices
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            Contact
          </NavLink>
        </div>

        {/* Right Action Buttons */}
        <div className="nav-actions-desktop">
          <button 
            className="theme-btn" 
            onClick={onToggleTheme} 
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {isAuthenticated && user ? (
            <button 
              className="btn-portal-access"
              onClick={() => navigate(user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard')}
            >
              <LayoutDashboard size={16} />
              <span>{user.role === 'admin' ? 'Admin Portal' : 'My Dashboard'}</span>
            </button>
          ) : (
            <Link to="/login" className="btn-portal-login">
              <LogIn size={16} />
              <span>Login Portal</span>
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button 
          className="mobile-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer">
          <NavLink to="/" end className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/notices" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            All Notices
          </NavLink>
          <NavLink to="/about" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            About College
          </NavLink>
          <NavLink to="/contact" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Contact Us
          </NavLink>
          <div className="mobile-drawer-footer">
            <button className="theme-toggle-inline" onClick={onToggleTheme}>
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
              <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            {isAuthenticated && user ? (
              <button 
                className="btn-portal-access full" 
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate(user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
                }}
              >
                <LayoutDashboard size={16} />
                <span>Go to {user.role === 'admin' ? 'Admin' : 'Student'} Dashboard</span>
              </button>
            ) : (
              <Link to="/login" className="btn-portal-login full" onClick={() => setMobileMenuOpen(false)}>
                <LogIn size={16} />
                <span>Login to Portal</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
