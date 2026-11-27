import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FileText, 
  CheckCircle2, 
  Clock, 
  Building2, 
  Plus, 
  ArrowRight, 
  Eye, 
  Edit, 
  Trash2, 
  Activity, 
  Layers, 
  ShieldCheck, 
  Calendar 
} from 'lucide-react';
import { useNotices } from '../context/NoticeContext';
import { useToast } from '../context/ToastContext';
import StatCard from '../components/StatCard';

export default function AdminDashboard() {
  const { notices, departments, categories, deleteNotice } = useNotices();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Stats calculation
  const totalNotices = notices.length;
  const publishedNotices = useMemo(() => notices.filter(n => n.status === 'Published'), [notices]);
  const draftNotices = useMemo(() => notices.filter(n => n.status === 'Draft'), [notices]);
  const totalDepartments = departments.length;
  const urgentCount = notices.filter(n => n.priority === 'Urgent').length;

  const recentNotices = notices.slice(0, 5);

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete notice "${title}"?`)) {
      deleteNotice(id);
      showToast('Notice permanently deleted.', 'info');
    }
  };

  return (
    <div className="admin-dashboard-page">
      {/* Top Welcome Action Bar */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-main-title">College Administration Hub</h1>
          <p className="admin-main-sub">
            Monitor circular broadcasts, draft review cycles, and departmental allocations.
          </p>
        </div>

        <div className="admin-header-actions">
          <Link to="/admin/create-notice" className="btn-hero-primary">
            <Plus size={16} />
            <span>Create New Notice</span>
          </Link>
        </div>
      </div>

      {/* SaaS Dashboard Stat Cards */}
      <div className="dashboard-stats-grid">
        <StatCard 
          title="Total Circulars"
          value={totalNotices}
          subtitle="All records in repository"
          icon={FileText}
          color="#2563eb"
          trend={{ text: `${publishedNotices.length} Active`, isPositive: true }}
        />

        <StatCard 
          title="Published & Live"
          value={publishedNotices.length}
          subtitle="Visible on student dashboards"
          icon={CheckCircle2}
          color="#10b981"
          trend={{ text: "100% Broadcasted", isPositive: true }}
        />

        <StatCard 
          title="Draft Notices"
          value={draftNotices.length}
          subtitle="Pending administrative approval"
          icon={Clock}
          color="#f59e0b"
          trend={{ text: "Under Review", isPositive: false }}
        />

        <StatCard 
          title="Academic Divisions"
          value={totalDepartments}
          subtitle="Operational faculties"
          icon={Building2}
          color="#7c3aed"
          trend={{ text: "All Configured", isPositive: true }}
        />
      </div>

      {/* Quick Action Shortcuts Grid */}
      <div className="admin-quick-actions-card">
        <h3 className="section-subheading mb-3">Administrative Operations</h3>
        <div className="quick-actions-grid">
          <Link to="/admin/create-notice" className="quick-action-btn">
            <Plus size={18} color="#2563eb" />
            <div>
              <strong>Create Circular</strong>
              <small>Broadcast a new academic update</small>
            </div>
          </Link>

          <Link to="/admin/manage-notices" className="quick-action-btn">
            <FileText size={18} color="#10b981" />
            <div>
              <strong>Manage Notices</strong>
              <small>Edit, filter, and archive circulars</small>
            </div>
          </Link>

          <Link to="/admin/departments" className="quick-action-btn">
            <Building2 size={18} color="#7c3aed" />
            <div>
              <strong>Departments</strong>
              <small>Add, update, or remove faculties</small>
            </div>
          </Link>

          <Link to="/admin/categories" className="quick-action-btn">
            <Layers size={18} color="#f59e0b" />
            <div>
              <strong>Categories</strong>
              <small>Manage notice taxonomies</small>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Notices Table & Activity Grid */}
      <div className="admin-tables-layout-grid">
        {/* Recent Circulars Table */}
        <div className="admin-card-box">
          <div className="card-box-header">
            <div>
              <h3 className="card-box-title">Recently Added Circulars</h3>
              <p className="card-box-desc">Latest announcements registered in the system</p>
            </div>
            <Link to="/admin/manage-notices" className="link-view-more">
              <span>View All</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="table-responsive-wrapper">
            <table className="saas-data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Department</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Published</th>
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentNotices.map((notice) => (
                  <tr key={notice.id}>
                    <td style={{ maxWidth: 280 }}>
                      <div className="table-title-bold" title={notice.title}>{notice.title}</div>
                      <div className="table-desc-sub">{notice.author}</div>
                    </td>
                    <td>
                      <span className="badge-dept-table">{notice.department}</span>
                    </td>
                    <td>
                      <span className="badge-cat-table">{notice.category}</span>
                    </td>
                    <td>
                      <span className={`status-badge-pill ${notice.status === 'Published' ? 'status-published' : 'status-draft'}`}>
                        {notice.status}
                      </span>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {notice.publishDate}
                    </td>
                    <td>
                      <div className="table-action-btns">
                        <Link to={`/notices/${notice.id}`} className="action-icon-btn" title="View Circular Details">
                          <Eye size={14} />
                        </Link>
                        <Link to={`/admin/manage-notices?edit=${notice.id}`} className="action-icon-btn" title="Edit Circular">
                          <Edit size={14} />
                        </Link>
                        <button 
                          type="button"
                          className="action-icon-btn delete" 
                          title="Delete Notice"
                          onClick={() => handleDelete(notice.id, notice.title)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity & Health Sidebar Box */}
        <div className="admin-card-box">
          <div className="card-box-header">
            <div>
              <h3 className="card-box-title">Broadcast Feed Health</h3>
              <p className="card-box-desc">Audited event logs</p>
            </div>
            <Activity size={18} color="#2563eb" />
          </div>

          <div className="admin-activity-timeline">
            <div className="timeline-item">
              <div className="timeline-dot blue"></div>
              <div className="timeline-text">
                <p><strong>System Storage Synced</strong></p>
                <small>{totalNotices} circulars stored in LocalStorage</small>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot green"></div>
              <div className="timeline-text">
                <p><strong>Examination Circular Live</strong></p>
                <small>Mid-Sem timetable pushed to students</small>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot yellow"></div>
              <div className="timeline-text">
                <p><strong>Draft Pending</strong></p>
                <small>{draftNotices.length} internal circular in review</small>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot purple"></div>
              <div className="timeline-text">
                <p><strong>Department Auditing</strong></p>
                <small>6 departments active with verified HODs</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
