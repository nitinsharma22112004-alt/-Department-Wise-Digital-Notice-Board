import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  ShieldCheck, 
  CheckCircle, 
  Users, 
  Building2, 
  Award, 
  ArrowRight 
} from 'lucide-react';

export default function About() {
  return (
    <div className="about-page-root">
      <section className="page-header-banner">
        <div className="banner-container">
          <h1 className="banner-title">About CampusNotice</h1>
          <p className="banner-desc">
            Empowering students and faculty through centralized, transparent, and instant academic communication.
          </p>
        </div>
      </section>

      <div className="about-content-container">
        {/* Mission & Vision */}
        <div className="about-grid-two">
          <div className="about-card">
            <div className="about-icon-box" style={{ background: 'rgba(37, 99, 235, 0.12)', color: '#2563eb' }}>
              <GraduationCap size={28} />
            </div>
            <h3 className="about-card-title">Our Institutional Mission</h3>
            <p className="about-card-text">
              The Department-Wise Digital Notice Board was engineered to eliminate paper bottlenecks, notice misplacement, and fragmented group notifications. We provide a single source of truth for all college circulars, exam schedules, and placement opportunities.
            </p>
          </div>

          <div className="about-card">
            <div className="about-icon-box" style={{ background: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}>
              <Award size={28} />
            </div>
            <h3 className="about-card-title">Academic Excellence & Governance</h3>
            <p className="about-card-text">
              Built in accordance with accreditation guidelines (NAAC & AICTE), our platform enforces strict audit trails for examination decrees, official administrative holidays, and urgent departmental instructions.
            </p>
          </div>
        </div>

        {/* Key Pillars */}
        <div className="about-pillars-section">
          <h2 className="section-title text-center mb-4">Core Architectural Pillars</h2>
          <div className="pillars-grid">
            <div className="pillar-item">
              <CheckCircle size={20} color="#2563eb" />
              <div>
                <h4>Zero-Latency Broadcast</h4>
                <p>Urgent circulars reach enrolled students within seconds of administrative authorization.</p>
              </div>
            </div>

            <div className="pillar-item">
              <CheckCircle size={20} color="#2563eb" />
              <div>
                <h4>Departmental Precision</h4>
                <p>Target specific semesters, branches, or general collegiate bodies without noise.</p>
              </div>
            </div>

            <div className="pillar-item">
              <CheckCircle size={20} color="#2563eb" />
              <div>
                <h4>Verified Documents</h4>
                <p>Eliminate rumors with authentic PDF attachments issued directly from dean offices.</p>
              </div>
            </div>

            <div className="pillar-item">
              <CheckCircle size={20} color="#2563eb" />
              <div>
                <h4>100% Eco-Friendly</h4>
                <p>Eliminate thousands of printed physical notice sheets each academic semester.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
