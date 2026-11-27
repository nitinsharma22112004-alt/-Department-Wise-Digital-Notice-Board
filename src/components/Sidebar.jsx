import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Calendar, 
  Coffee, 
  BookOpen, 
  Briefcase, 
  User, 
  LogOut, 
  PlusCircle, 
  Layers, 
  Building2, 
  Settings, 
  X,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast('You have been safely logged out.', 'info');
    navigate('/login');
  };

  const isAdmin = user?.role === 'admin';

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && <div className="sidebar-mobile-backdrop" onClick={onClose} />}

      <aside className={`dashboard-sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        {/* Sidebar Brand Header */}
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="logo-icon-box small">
              <GraduationCap size={20} />
            </div>
            <div>
              <span className="sidebar-title">CampusNotice</span>
              <span className="sidebar-subtitle">{isAdmin ? 'Admin Console' : 'Student Hub'}</span>
            </div>
          </div>
          <button className="sidebar-close-mobile" onClick={onClose} aria-label="Close sidebar">
            <X size={18} />
          </button>
        </div>

        {/* User Mini Profile Banner */}
        <div className="sidebar-user-card">
          <img 
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'} 
            alt={user?.name} 
            className="user-avatar-circle"
          />
          <div className="user-details">
            <h4 className="user-display-name">{user?.name}</h4>
            <span className="user-role-badge">{isAdmin ? 'Administrator' : user?.department?.split(' ')[0] || 'Student'}</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="sidebar-nav-container">
          <div className="sidebar-section-label">MAIN MENU</div>
          <nav className="sidebar-nav-list">
            {isAdmin ? (
              /* Admin Navigation Links */
              <>
                <NavLink 
                  to="/admin/dashboard" 
                  end
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <LayoutDashboard size={18} />
                  <span>Dashboard</span>
                </NavLink>

                <NavLink 
                  to="/admin/manage-notices" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <FileText size={18} />
                  <span>Manage Notices</span>
                </NavLink>

                <NavLink 
                  to="/admin/create-notice" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <PlusCircle size={18} />
                  <span>Create Notice</span>
                </NavLink>

                <div className="sidebar-section-label">ORGANIZATION</div>

                <NavLink 
                  to="/admin/departments" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <Building2 size={18} />
                  <span>Departments</span>
                </NavLink>

                <NavLink 
                  to="/admin/categories" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <Layers size={18} />
                  <span>Categories</span>
                </NavLink>

                <div className="sidebar-section-label">ACCOUNT</div>

                <NavLink 
                  to="/admin/profile" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <User size={18} />
                  <span>My Profile</span>
                </NavLink>
              </>
            ) : (
              /* Student Navigation Links */
              <>
                <NavLink 
                  to="/student/dashboard" 
                  end
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <LayoutDashboard size={18} />
                  <span>Dashboard</span>
                </NavLink>

                <NavLink 
                  to="/student/notices" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <FileText size={18} />
                  <span>All Notices</span>
                </NavLink>

                <div className="sidebar-section-label">CATEGORIES</div>

                <NavLink 
                  to="/student/notices?category=Examination" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <FileText size={18} />
                  <span>Examination</span>
                </NavLink>

                <NavLink 
                  to="/student/notices?category=Events" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <Calendar size={18} />
                  <span>Events</span>
                </NavLink>

                <NavLink 
                  to="/student/notices?category=Holidays" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <Coffee size={18} />
                  <span>Holidays</span>
                </NavLink>

                <NavLink 
                  to="/student/notices?category=Academic" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <BookOpen size={18} />
                  <span>Academic Notices</span>
                </NavLink>

                <NavLink 
                  to="/student/notices?category=Placement" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <Briefcase size={18} />
                  <span>Placement</span>
                </NavLink>

                <div className="sidebar-section-label">ACCOUNT</div>

                <NavLink 
                  to="/student/profile" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <User size={18} />
                  <span>My Profile</span>
                </NavLink>
              </>
            )}
          </nav>
        </div>

        {/* Sidebar Footer / Logout */}
        <div className="sidebar-footer">
          <button className="sidebar-logout-btn" onClick={handleLogout}>
            <LogOut size={17} />
            <span>Logout Session</span>
          </button>
        </div>
      </aside>
    </>
  );
}
