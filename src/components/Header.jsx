import React from 'react';
import { 
  Building2, 
  GraduationCap, 
  ShieldCheck, 
  Sun, 
  Moon, 
  BellRing 
} from 'lucide-react';

export default function Header({ 
  currentRole, 
  onRoleChange, 
  isDarkMode, 
  onToggleTheme,
  urgentCount 
}) {
  return (
    <header className="app-header">
      <div className="header-inner">
        {/* Brand Identity */}
        <div className="brand-section" onClick={() => onRoleChange('student')}>
          <div className="brand-logo">
            <GraduationCap size={26} strokeWidth={2.2} />
          </div>
          <div className="brand-title-wrap">
            <h1>
              Campus Bulletin
              <span style={{ fontSize: '0.65rem', background: '#3b82f6', color: '#fff', padding: '2px 6px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                LIVE
              </span>
            </h1>
            <p>Department-Wise Digital Notice Board</p>
          </div>
        </div>

        {/* Actions & Role Switcher */}
        <div className="header-actions">
          {/* Urgent Notices Indicator */}
          {urgentCount > 0 && (
            <div 
              title={`${urgentCount} Urgent Notice(s) Active`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.75rem',
                fontWeight: '700',
                color: 'var(--danger)',
                background: 'var(--danger-subtle)',
                padding: '0.35rem 0.75rem',
                borderRadius: 'var(--radius-full)'
              }}
            >
              <BellRing size={14} className="pulse-indicator" />
              <span>{urgentCount} Urgent</span>
            </div>
          )}

          {/* Role Switcher Pill */}
          <div className="role-switcher">
            <button
              className={`role-btn ${currentRole === 'student' ? 'active' : ''}`}
              onClick={() => onRoleChange('student')}
            >
              <Building2 size={15} />
              <span>Student View</span>
            </button>
            <button
              className={`role-btn ${currentRole === 'admin' ? 'active' : ''}`}
              onClick={() => onRoleChange('admin')}
            >
              <ShieldCheck size={15} />
              <span>Admin Portal</span>
            </button>
          </div>

          {/* Theme Toggle */}
          <button 
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label="Toggle Dark/Light Mode"
            title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
