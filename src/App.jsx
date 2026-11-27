import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NoticeProvider } from './context/NoticeContext';
import { ToastProvider } from './context/ToastContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import StudentLayout from './layouts/StudentLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Home from './pages/Home';
import Notices from './pages/Notices';
import NoticeDetails from './pages/NoticeDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';

// Student Pages
import StudentDashboard from './pages/StudentDashboard';
import StudentNotices from './pages/StudentNotices';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import ManageNotices from './pages/ManageNotices';
import CreateNotice from './pages/CreateNotice';
import Departments from './pages/Departments';
import Categories from './pages/Categories';

// Shared Pages
import Profile from './pages/Profile';

// Route Guard
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('CAMPUS_NOTICE_THEME_V2') === 'dark';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('CAMPUS_NOTICE_THEME_V2', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('CAMPUS_NOTICE_THEME_V2', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  return (
    <BrowserRouter>
      <AuthProvider>
        <NoticeProvider>
          <ToastProvider>
            <Routes>
              {/* Public Routes with MainLayout */}
              <Route element={<MainLayout isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />}>
                <Route path="/" element={<Home />} />
                <Route path="/notices" element={<Notices />} />
                <Route path="/notices/:id" element={<NoticeDetails />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
              </Route>

              {/* Student Portal (Protected, role="student") */}
              <Route 
                path="/student"
                element={
                  <ProtectedRoute allowedRole="student">
                    <StudentLayout isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/student/dashboard" replace />} />
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="notices" element={<StudentNotices />} />
                <Route path="profile" element={<Profile />} />
              </Route>

              {/* Admin Portal (Protected, role="admin") */}
              <Route 
                path="/admin"
                element={
                  <ProtectedRoute allowedRole="admin">
                    <AdminLayout isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="manage-notices" element={<ManageNotices />} />
                <Route path="create-notice" element={<CreateNotice />} />
                <Route path="departments" element={<Departments />} />
                <Route path="categories" element={<Categories />} />
                <Route path="profile" element={<Profile />} />
              </Route>

              {/* Fallback route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </ToastProvider>
        </NoticeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
