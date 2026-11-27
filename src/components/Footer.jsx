import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="public-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand-col">
            <div className="navbar-brand mb-3">
              <div className="logo-icon-box small">
                <GraduationCap size={20} />
              </div>
              <div className="brand-text-group">
                <span className="brand-name">CampusNotice</span>
                <span className="brand-tagline">Academic Broadcast System</span>
              </div>
            </div>
            <p className="footer-desc">
              The centralized, real-time digital announcement portal designed to streamline communication between department faculties, examination councils, and students.
            </p>
            <div className="accreditation-pill">
              <ShieldCheck size={14} color="#10b981" />
              <span>NAAC A++ Accredited &bull; AICTE Approved</span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Portals & Links</h4>
            <ul className="footer-list">
              <li><Link to="/">Home Overview</Link></li>
              <li><Link to="/notices">All Announcements</Link></li>
              <li><Link to="/about">About Institution</Link></li>
              <li><Link to="/contact">Student Helpdesk</Link></li>
              <li><Link to="/login">Administrative Login</Link></li>
            </ul>
          </div>

          {/* Departments */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Academic Divisions</h4>
            <ul className="footer-list">
              <li><Link to="/notices?dept=Computer Science & Engineering">Computer Science (CSE)</Link></li>
              <li><Link to="/notices?dept=Information Technology">Information Technology (IT)</Link></li>
              <li><Link to="/notices?dept=Electronics & Communication Engineering">Electronics (ECE)</Link></li>
              <li><Link to="/notices?dept=Mechanical Engineering">Mechanical (MECH)</Link></li>
              <li><Link to="/notices?dept=Civil Engineering">Civil Engineering (CIVIL)</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Campus Address</h4>
            <div className="contact-item">
              <MapPin size={15} />
              <span>450 University Boulevard, Tech Knowledge Park, Block B</span>
            </div>
            <div className="contact-item">
              <Phone size={15} />
              <span>+1 (800) 244-8900 / Ext 402</span>
            </div>
            <div className="contact-item">
              <Mail size={15} />
              <span>bulletin.desk@campusnotice.edu</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p>&copy; {new Date().getFullYear()} CampusNotice Digital Board. All Rights Reserved.</p>
          <div className="footer-legal-links">
            <a href="#privacy" onClick={e => e.preventDefault()}>Privacy Policy</a>
            <span>&bull;</span>
            <a href="#terms" onClick={e => e.preventDefault()}>Terms of Service</a>
            <span>&bull;</span>
            <a href="#status" onClick={e => e.preventDefault()}>System Status (99.9% Online)</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
