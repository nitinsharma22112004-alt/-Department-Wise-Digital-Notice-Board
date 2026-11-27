import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Trash2, 
  Edit, 
  Eye, 
  Plus, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Building2, 
  Layers, 
  FileText 
} from 'lucide-react';
import { useNotices } from '../context/NoticeContext';
import { useToast } from '../context/ToastContext';
import Modal from '../components/Modal';
import { ACADEMIC_YEARS } from '../data/mockData';

export default function ManageNotices() {
  const { notices, departments, categories, updateNotice, deleteNotice } = useNotices();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || 'ALL');

  // Modal states
  const [deletingId, setDeletingId] = useState(null);
  const [editingNotice, setEditingNotice] = useState(null);

  // Check if URL has ?edit=id
  useEffect(() => {
    const editId = searchParams.get('edit');
    if (editId) {
      const target = notices.find(n => n.id === editId);
      if (target) setEditingNotice(target);
    }
  }, [searchParams, notices]);

  // Filtered List
  const filteredNotices = useMemo(() => {
    return notices.filter(n => {
      const matchesSearch = !searchQuery || 
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.author?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDept = selectedDept === 'ALL' || n.department === selectedDept;
      const matchesCat = selectedCategory === 'ALL' || n.category === selectedCategory;
      const matchesStatus = selectedStatus === 'ALL' || n.status === selectedStatus;

      return matchesSearch && matchesDept && matchesCat && matchesStatus;
    });
  }, [notices, searchQuery, selectedDept, selectedCategory, selectedStatus]);

  // Delete Action
  const confirmDelete = () => {
    if (deletingId) {
      deleteNotice(deletingId);
      showToast('Notice has been deleted from repository.', 'info');
      setDeletingId(null);
    }
  };

  // Edit Action
  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingNotice.title.trim()) {
      showToast('Title is required.', 'error');
      return;
    }
    updateNotice(editingNotice.id, editingNotice);
    showToast('Notice successfully updated.', 'success');
    setEditingNotice(null);
  };

  return (
    <div className="manage-notices-page">
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-main-title">Manage College Announcements</h1>
          <p className="admin-main-sub">
            Review, edit, publish, or purge circular records across all departments.
          </p>
        </div>
        <Link to="/admin/create-notice" className="btn-hero-primary">
          <Plus size={16} />
          <span>New Notice</span>
        </Link>
      </div>

      {/* Filter Toolbar Card */}
      <div className="manage-toolbar-card">
        <div className="toolbar-search-box">
          <Search size={16} className="search-ico" />
          <input 
            type="text"
            className="search-input"
            placeholder="Search circulars by title or issuing author..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="toolbar-filters-group">
          {/* Department Filter */}
          <select 
            className="toolbar-select"
            value={selectedDept}
            onChange={e => setSelectedDept(e.target.value)}
          >
            <option value="ALL">All Departments</option>
            {departments.map(d => (
              <option key={d.id} value={d.name}>{d.code} - {d.name}</option>
            ))}
          </select>

          {/* Category Filter */}
          <select 
            className="toolbar-select"
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
          >
            <option value="ALL">All Categories</option>
            {categories.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>

          {/* Status Filter */}
          <select 
            className="toolbar-select"
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="Published">Published Only</option>
            <option value="Draft">Drafts Only</option>
          </select>
        </div>
      </div>

      {/* Main Data Table */}
      <div className="admin-table-container-card">
        <div className="table-status-bar">
          <span>Showing <strong>{filteredNotices.length}</strong> of <strong>{notices.length}</strong> announcements</span>
        </div>

        <div className="table-responsive-wrapper">
          <table className="saas-data-table full">
            <thead>
              <tr>
                <th>Notice Title</th>
                <th>Category</th>
                <th>Department</th>
                <th>Publish Date</th>
                <th>Status</th>
                <th>Priority</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredNotices.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '3.5rem', color: 'var(--text-muted)' }}>
                    <FileText size={36} className="mx-auto mb-2 opacity-40" />
                    <p style={{ fontWeight: 600 }}>No announcements found matching the selected filters.</p>
                  </td>
                </tr>
              ) : (
                filteredNotices.map((notice) => (
                  <tr key={notice.id}>
                    <td style={{ maxWidth: 320 }}>
                      <div className="table-title-bold" title={notice.title}>{notice.title}</div>
                      <div className="table-desc-sub">{notice.author || 'Dean Office'}</div>
                    </td>

                    <td>
                      <span className="badge-cat-table">{notice.category}</span>
                    </td>

                    <td>
                      <span className="badge-dept-table">{notice.department}</span>
                    </td>

                    <td style={{ whiteSpace: 'nowrap', fontSize: '0.85rem' }}>
                      {notice.publishDate}
                    </td>

                    <td>
                      <span className={`status-badge-pill ${notice.status === 'Published' ? 'status-published' : 'status-draft'}`}>
                        {notice.status}
                      </span>
                    </td>

                    <td>
                      {notice.priority === 'Urgent' ? (
                        <span className="priority-tag-urgent">Urgent</span>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{notice.priority}</span>
                      )}
                    </td>

                    <td>
                      <div className="table-action-btns">
                        <Link 
                          to={`/notices/${notice.id}`} 
                          className="action-icon-btn" 
                          title="View Notice Details"
                        >
                          <Eye size={15} />
                        </Link>

                        <button 
                          type="button"
                          className="action-icon-btn" 
                          title="Edit Notice"
                          onClick={() => setEditingNotice({ ...notice })}
                        >
                          <Edit size={15} />
                        </button>

                        <button 
                          type="button"
                          className="action-icon-btn delete" 
                          title="Delete Notice"
                          onClick={() => setDeletingId(notice.id)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal 
        isOpen={!!deletingId} 
        onClose={() => setDeletingId(null)}
        title="Confirm Notice Deletion"
        maxWidth="480px"
      >
        <div className="confirm-delete-modal-body">
          <div className="delete-icon-alert">
            <AlertTriangle size={32} color="#dc2626" />
          </div>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0.75rem 0 0.5rem', textAlign: 'center' }}>
            Are you sure you want to delete this notice?
          </h4>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '1.5rem' }}>
            This action cannot be undone. The circular will be permanently removed from all departmental views.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <button className="btn-action-cancel" onClick={() => setDeletingId(null)}>
              Cancel
            </button>
            <button className="btn-action-delete-confirm" onClick={confirmDelete}>
              Yes, Delete Notice
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Notice Modal */}
      {editingNotice && (
        <Modal 
          isOpen={true} 
          onClose={() => setEditingNotice(null)}
          title={`Edit Notice: ${editingNotice.title}`}
          maxWidth="640px"
        >
          <form onSubmit={handleSaveEdit} className="edit-modal-form">
            <div className="form-group">
              <label className="form-label">Notice Title *</label>
              <input 
                type="text" 
                required
                className="form-input"
                value={editingNotice.title}
                onChange={e => setEditingNotice({ ...editingNotice, title: e.target.value })}
              />
            </div>

            <div className="form-grid-two">
              <div className="form-group">
                <label className="form-label">Department</label>
                <select 
                  className="form-select"
                  value={editingNotice.department}
                  onChange={e => setEditingNotice({ ...editingNotice, department: e.target.value })}
                >
                  <option value="All Departments">All Departments</option>
                  {departments.map(d => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select 
                  className="form-select"
                  value={editingNotice.category}
                  onChange={e => setEditingNotice({ ...editingNotice, category: e.target.value })}
                >
                  {categories.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-grid-two">
              <div className="form-group">
                <label className="form-label">Status</label>
                <select 
                  className="form-select"
                  value={editingNotice.status}
                  onChange={e => setEditingNotice({ ...editingNotice, status: e.target.value })}
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Priority</label>
                <select 
                  className="form-select"
                  value={editingNotice.priority}
                  onChange={e => setEditingNotice({ ...editingNotice, priority: e.target.value })}
                >
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Short Description</label>
              <input 
                type="text" 
                required
                className="form-input"
                value={editingNotice.description}
                onChange={e => setEditingNotice({ ...editingNotice, description: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Detailed Content</label>
              <textarea 
                rows={4}
                className="form-textarea"
                value={editingNotice.fullContent || ''}
                onChange={e => setEditingNotice({ ...editingNotice, fullContent: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
              <button type="button" className="btn-action-cancel" onClick={() => setEditingNotice(null)}>
                Cancel
              </button>
              <button type="submit" className="btn-hero-primary">
                Update Notice
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
