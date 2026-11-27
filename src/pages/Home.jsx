import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Bell, 
  ArrowRight, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  ShieldCheck, 
  Users, 
  FileText, 
  CheckCircle2, 
  Clock, 
  ChevronRight,
  Building2,
  Sparkles
} from 'lucide-react';
import { useNotices } from '../context/NoticeContext';
import { useAuth } from '../context/AuthContext';
import NoticeCard from '../components/NoticeCard';

export default function Home() {
  const { notices, departments } = useNotices();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Filter latest published notices
  const latestNotices = notices.filter(n => n.status === 'Published').slice(0, 6);
  const urgentNotice = notices.find(n => n.priority === 'Urgent' || n.category === 'Examination');

  return (
    <div className="home-page-root">
      {/* Top Urgent Alert Banner */}
      {urgentNotice && (
        <div className="home-urgent-strip">
          <div className="strip-inner">
            <span className="strip-badge">CRITICAL NOTICE</span>
            <p className="strip-text">
              <strong>{urgentNotice.title}</strong> &mdash; {urgentNotice.description}
            </p>
            <Link to={`/notices/${urgentNotice.id}`} className="strip-link">
              Read Circular <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>Next-Generation College Portal</span>
            </div>

            <h1 className="hero-title">
              Stay Updated. <br />
              <span className="hero-title-highlight">Never Miss an Important Notice.</span>
            </h1>

            <p className="hero-description">
              A centralized digital platform for students and faculty to access important college announcements, examination schedules, events, holidays, and academic updates in real-time.
            </p>

            <div className="hero-cta-group">
              <Link to="/notices" className="btn-hero-primary">
                <span>Explore Notices</span>
                <ArrowRight size={17} />
              </Link>

              {isAuthenticated && user ? (
                <button 
                  className="btn-hero-secondary"
                  onClick={() => navigate(user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard')}
                >
                  <span>Go to My Dashboard</span>
                </button>
              ) : (
                <Link to="/login" className="btn-hero-secondary">
                  <span>Login to Dashboard</span>
                </Link>
              )}
            </div>

            <div className="hero-trust-badges">
              <div className="trust-item">
                <CheckCircle2 size={16} color="#10b981" />
                <span>Instant Push Alerts</span>
              </div>
              <div className="trust-item">
                <CheckCircle2 size={16} color="#10b981" />
                <span>Department-Specific Filters</span>
              </div>
              <div className="trust-item">
                <CheckCircle2 size={16} color="#10b981" />
                <span>Official Verified Documents</span>
              </div>
            </div>
          </div>

          <div className="hero-preview-visual">
            <div className="visual-card-wrapper">
              <div className="visual-top-bar">
                <span className="visual-dot red"></span>
                <span className="visual-dot yellow"></span>
                <span className="visual-dot green"></span>
                <span className="visual-title">Live Campus Broadcast Feed</span>
              </div>
              <div className="visual-body">
                {latestNotices.slice(0, 3).map((notice, idx) => (
                  <div key={notice.id} className="visual-notice-item">
                    <div className="visual-item-header">
                      <span className="visual-badge">{notice.department}</span>
                      <span className="visual-time">{notice.publishDate}</span>
                    </div>
                    <h4 className="visual-item-title">{notice.title}</h4>
                    <p className="visual-item-desc">{notice.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-number">5,200+</div>
              <div className="stat-label">Active Enrolled Students</div>
              <div className="stat-sub">Across undergraduate & masters programs</div>
            </div>

            <div className="stat-box">
              <div className="stat-number">6</div>
              <div className="stat-label">Engineering Divisions</div>
              <div className="stat-sub">Fully integrated digital workflows</div>
            </div>

            <div className="stat-box">
              <div className="stat-number">1,450+</div>
              <div className="stat-label">Official Circulars Issued</div>
              <div className="stat-sub">100% paperless notification cycle</div>
            </div>

            <div className="stat-box">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">System Availability</div>
              <div className="stat-sub">Instant zero-latency cloud access</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="section-head text-center">
            <span className="section-eyebrow">PORTAL CAPABILITIES</span>
            <h2 className="section-title">Designed Specifically for Higher Education</h2>
            <p className="section-desc">
              Eliminate paper notices and missed deadlines with our streamlined departmental broadcast architecture.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon" style={{ backgroundColor: 'rgba(37, 99, 235, 0.12)', color: '#2563eb' }}>
                <Building2 size={24} />
              </div>
              <h3 className="feature-title">Department Isolation</h3>
              <p className="feature-text">
                Students easily filter circulars specific to their course, branch, or semester without having to wade through unrelated announcements.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon" style={{ backgroundColor: 'rgba(220, 38, 38, 0.12)', color: '#dc2626' }}>
                <Bell size={24} />
              </div>
              <h3 className="feature-title">Urgent Examination Ticker</h3>
              <p className="feature-text">
                Crucial updates like revised exam timetables, seating arrangements, and hall ticket cutoffs are permanently pinned for maximum visibility.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon" style={{ backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}>
                <FileText size={24} />
              </div>
              <h3 className="feature-title">Verified PDF Attachments</h3>
              <p className="feature-text">
                Every official decree and circular contains verified PDF downloads with digital stamps, ready for printing or offline record-keeping.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon" style={{ backgroundColor: 'rgba(124, 58, 237, 0.12)', color: '#7c3aed' }}>
                <ShieldCheck size={24} />
              </div>
              <h3 className="feature-title">Role-Based Control Center</h3>
              <p className="feature-text">
                Authorized college administrators and department heads can create, edit, draft, and broadcast notices securely within seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Notices Grid */}
      <section className="latest-notices-section">
        <div className="notices-section-container">
          <div className="section-head flex-between">
            <div>
              <span className="section-eyebrow">RECENT ANNOUNCEMENTS</span>
              <h2 className="section-title">Latest Campus Circulars</h2>
            </div>
            <Link to="/notices" className="btn-view-all">
              <span>View All Circulars</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-notices-grid">
            {latestNotices.map(notice => (
              <NoticeCard key={notice.id} notice={notice} />
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="departments-section">
        <div className="departments-container">
          <div className="section-head text-center">
            <span className="section-eyebrow">ACADEMIC DIVISIONS</span>
            <h2 className="section-title">Browse By Department</h2>
            <p className="section-desc">
              Explore specialized academic news, research workshops, and semester schedules by faculty.
            </p>
          </div>

          <div className="departments-grid">
            {departments.map((dept) => (
              <Link 
                to={`/notices?dept=${encodeURIComponent(dept.name)}`}
                key={dept.id} 
                className="dept-showcase-card"
              >
                <div className="dept-code-pill">{dept.code}</div>
                <h3 className="dept-card-name">{dept.name}</h3>
                <p className="dept-card-head">HOD: {dept.head}</p>
                <div className="dept-card-foot">
                  <span>{dept.totalStudents} Students Enrolled</span>
                  <ChevronRight size={16} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
