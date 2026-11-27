import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout({ isDarkMode, onToggleTheme }) {
  return (
    <div className="main-layout-root">
      <Navbar isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />
      <main className="main-layout-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
