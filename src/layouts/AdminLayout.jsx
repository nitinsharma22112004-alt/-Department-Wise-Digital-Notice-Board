import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Menu, Sun, Moon, Bell, Shield, Home, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotices } from '../context/NoticeContext';

export default function AdminLayout({ isDarkMode, onToggleTheme }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const { notices } = useNotices();

  const draftCount = notices.filter(n => n.status === 'Draft').length;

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
              <span className="breadcrumb-role admin-tag">Admin Console</span>
              <span className="breadcrumb-sep">/</span>
              <span className="breadcrumb-name">Central Management</span>
            </div>
          </div>

          <div className="topbar-right">
            {/* Quick Action: Create Notice */}
            <Link to="/admin/create-notice" className="btn-quick-create">
              <Plus size={15} />
              <span>Create Notice</span>
            </Link>

            {/* Direct Link to Public Portal */}
            <Link to="/" className="topbar-link-public" title="View Public Landing Page">
              <Home size={16} />
              <span>Public Site</span>
            </Link>

            {/* Drafts Indicator */}
            {draftCount > 0 && (
              <Link to="/admin/manage-notices?status=Draft" className="topbar-notif-pill draft" title={`${draftCount} Draft notices pending review`}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{draftCount} Drafts</span>
              </Link>
            )}

            {/* Theme Toggle */}
            <button 
              className="topbar-icon-btn" 
              onClick={onToggleTheme}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Admin Profile Mini */}
            <div className="topbar-user-pill">
              <img 
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'} 
                alt={user?.name} 
                className="topbar-avatar" 
              />
              <div className="topbar-user-info">
                <span className="topbar-name">{user?.name}</span>
                <span className="topbar-role">System Administrator</span>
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
