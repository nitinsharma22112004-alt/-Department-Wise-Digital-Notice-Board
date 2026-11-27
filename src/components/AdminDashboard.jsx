import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit, 
  Eye, 
  BellRing, 
  FileText, 
  CheckCircle2,
  Building
} from 'lucide-react';
import { DEPARTMENTS, CATEGORIES } from '../data/constants';

export default function AdminDashboard({ 
  notices, 
  onAddNewNotice, 
  onEditNotice, 
  onDeleteNotice,
  onViewNotice 
}) {
  const [adminSearch, setAdminSearch] = useState('');
  const [selectedAdminDept, setSelectedAdminDept] = useState('ALL');

  // Stats
  const totalNotices = notices.length;
  const urgentCount = notices.filter(n => n.priority === 'Urgent').length;
  const examCount = notices.filter(n => n.category === 'EXAM').length;
  const placementCount = notices.filter(n => n.category === 'PLACEMENT').length;

  // Filtered list
  const filteredList = notices.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(adminSearch.toLowerCase()) ||
                          item.author.toLowerCase().includes(adminSearch.toLowerCase());
    const matchesDept = selectedAdminDept === 'ALL' || item.department === selectedAdminDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="admin-container">
      {/* Top Banner Row */}
      <div className="admin-header-row">
        <div className="admin-title-wrap">
          <h2>Administrative Control Center</h2>
          <p>Manage, authorize, edit, and broadcast college circulars across all departments.</p>
        </div>
        <button className="btn-primary" onClick={onAddNewNotice}>
          <Plus size={16} />
          <span>Publish New Notice</span>
        </button>
      </div>

      {/* Quick Metrics Cards */}
      <div className="admin-stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(37, 99, 235, 0.12)', color: '#2563eb' }}>
            <FileText size={24} />
          </div>
          <div className="stat-info">
            <h3>{totalNotices}</h3>
            <p>Total Active Notices</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(239, 68, 68, 0.12)', color: '#ef4444' }}>
            <BellRing size={24} />
          </div>
          <div className="stat-info">
            <h3>{urgentCount}</h3>
            <p>Urgent / Pinned</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}>
            <CheckCircle2 size={24} />
          </div>
          <div className="stat-info">
            <h3>{examCount}</h3>
            <p>Exam Schedules</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.12)', color: '#f59e0b' }}>
            <Building size={24} />
          </div>
          <div className="stat-info">
            <h3>{placementCount}</h3>
            <p>Placements & Drives</p>
          </div>
        </div>
      </div>

      {/* Management Table Container */}
      <div className="admin-table-container">
        <div className="table-toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: 260 }}>
            <div className="search-box-wrap" style={{ minWidth: 220 }}>
              <Search size={16} className="search-icon" />
              <input 
                type="text"
                className="search-input"
                style={{ padding: '0.55rem 0.85rem 0.55rem 2.4rem', fontSize: '0.85rem' }}
                placeholder="Search by title or author..."
                value={adminSearch}
                onChange={e => setAdminSearch(e.target.value)}
              />
            </div>

            <select
              className="custom-select"
              style={{ padding: '0.55rem 0.85rem', fontSize: '0.85rem' }}
              value={selectedAdminDept}
              onChange={e => setSelectedAdminDept(e.target.value)}
            >
              {DEPARTMENTS.map(d => (
                <option key={d.id} value={d.id}>{d.code} - {d.name}</option>
              ))}
            </select>
          </div>

          <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            Showing <strong>{filteredList.length}</strong> of {totalNotices} announcements
          </div>
        </div>

        {/* Responsive Table */}
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Title & Topic</th>
                <th>Department</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Publish Date</th>
                <th>Issued By</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    No announcements found matching the criteria.
                  </td>
                </tr>
              ) : (
                filteredList.map((notice) => {
                  const dept = DEPARTMENTS.find(d => d.id === notice.department) || { code: 'ALL', color: '#4f46e5' };
                  const cat = CATEGORIES.find(c => c.id === notice.category) || { label: notice.category, color: '#6b7280' };

                  return (
                    <tr key={notice.id}>
                      <td style={{ maxWidth: 320 }}>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {notice.title}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {notice.summary}
                        </div>
                      </td>

                      <td>
                        <span 
                          className="dept-tag"
                          style={{
                            background: `${dept.color}15`,
                            color: dept.color,
                            border: `1px solid ${dept.color}30`
                          }}
                        >
                          {dept.code}
                        </span>
                      </td>

                      <td>
                        <span 
                          className="category-tag"
                          style={{
                            background: `${cat.color}15`,
                            color: cat.color
                          }}
                        >
                          {cat.label}
                        </span>
                      </td>

                      <td>
                        {notice.priority === 'Urgent' ? (
                          <span className="priority-tag-urgent" style={{ width: 'fit-content' }}>
                            Urgent
                          </span>
                        ) : (
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {notice.priority}
                          </span>
                        )}
                      </td>

                      <td style={{ whiteSpace: 'nowrap', fontSize: '0.8rem' }}>
                        {notice.publishDate}
                      </td>

                      <td style={{ fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                        {notice.author}
                      </td>

                      <td>
                        <div className="action-buttons" style={{ justifyContent: 'center' }}>
                          <button 
                            className="action-btn"
                            title="Preview Notice"
                            onClick={() => onViewNotice(notice)}
                          >
                            <Eye size={15} />
                          </button>
                          <button 
                            className="action-btn"
                            title="Edit Notice"
                            onClick={() => onEditNotice(notice)}
                          >
                            <Edit size={15} />
                          </button>
                          <button 
                            className="action-btn delete-btn"
                            title="Delete Notice"
                            onClick={() => onDeleteNotice(notice.id)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
