import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Menu, Sun, Moon, Bell, GraduationCap, Home } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotices } from '../context/NoticeContext';

export default function StudentLayout({ isDarkMode, onToggleTheme }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const { notices } = useNotices();

  const urgentCount = notices.filter(n => n.priority === 'Urgent' || n.category === 'Examination').length;

  return (
    <div className="dashboard-layout-root">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Area */}
      <div className="dashboard-main-wrapper">
        {/* Top Header Bar */}
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <button 
              className="topbar-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar menu"
            >
              <Menu size={20} />
            </button>
            <div className="topbar-breadcrumbs">
              <span className="breadcrumb-role">Student Dashboard</span>
              <span className="breadcrumb-sep">/</span>
              <span className="breadcrumb-name">{user?.department || 'Engineering Division'}</span>
            </div>
          </div>

          <div className="topbar-right">
            {/* Direct Link to Public Portal */}
            <Link to="/" className="topbar-link-public" title="View Public Landing Page">
              <Home size={16} />
              <span>Public Site</span>
            </Link>

            {/* Notifications Pill */}
            <Link to="/student/notices?filter=urgent" className="topbar-notif-pill">
              <Bell size={16} />
              <span className="notif-count-badge">{urgentCount}</span>
            </Link>

            {/* Theme Toggle */}
            <button 
              className="topbar-icon-btn" 
              onClick={onToggleTheme}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* User Profile Mini */}
            <div className="topbar-user-pill">
              <img 
                src={user?.avatar || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150'} 
                alt={user?.name} 
                className="topbar-avatar" 
              />
              <div className="topbar-user-info">
                <span className="topbar-name">{user?.name}</span>
                <span className="topbar-role">{user?.rollNumber || 'Roll No: 23CS1084'}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Dynamic View */}
        <div className="dashboard-page-container">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
