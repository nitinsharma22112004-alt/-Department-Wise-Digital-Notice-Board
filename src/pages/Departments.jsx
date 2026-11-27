import React, { useState } from 'react';
import { Building2, Plus, Edit, Trash2, Mail, Users, AlertTriangle } from 'lucide-react';
import { useNotices } from '../context/NoticeContext';
import { useToast } from '../context/ToastContext';
import Modal from '../components/Modal';

export default function Departments() {
  const { departments, addDepartment, updateDepartment, deleteDepartment, notices } = useNotices();
  const { showToast } = useToast();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingDept, setEditingDept] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    head: '',
    email: '',
    totalStudents: 300
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.code.trim()) {
      showToast('Department name and code are required.', 'error');
      return;
    }
    addDepartment(formData);
    showToast(`Department "${formData.name}" added successfully.`, 'success');
    setIsAddOpen(false);
    setFormData({ name: '', code: '', head: '', email: '', totalStudents: 300 });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!editingDept.name.trim() || !editingDept.code.trim()) {
      showToast('Name and code are required.', 'error');
      return;
    }
    updateDepartment(editingDept.id, editingDept);
    showToast(`Department updated.`, 'success');
    setEditingDept(null);
  };

  const confirmDelete = () => {
    if (deletingId) {
      deleteDepartment(deletingId);
      showToast('Department deleted.', 'info');
      setDeletingId(null);
    }
  };

  return (
    <div className="departments-page-root">
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-main-title">Department Divisions</h1>
          <p className="admin-main-sub">
            Configure academic branches, assign division heads, and monitor student counts.
          </p>
        </div>
        <button className="btn-hero-primary" onClick={() => setIsAddOpen(true)}>
          <Plus size={16} />
          <span>Add Department</span>
        </button>
      </div>

      {/* Department Cards Grid */}
      <div className="depts-management-grid">
        {departments.map((dept) => {
          const deptNoticeCount = notices.filter(n => n.department === dept.name).length;

          return (
            <div key={dept.id} className="dept-mgmt-card">
              <div className="dept-mgmt-head">
                <div className="dept-badge-circle">
                  <span>{dept.code}</span>
                </div>
                <div className="dept-actions">
                  <button 
                    className="action-icon-btn" 
                    title="Edit Department"
                    onClick={() => setEditingDept({ ...dept })}
                  >
                    <Edit size={14} />
                  </button>
                  <button 
                    className="action-icon-btn delete" 
                    title="Delete Department"
                    onClick={() => setDeletingId(dept.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <h3 className="dept-mgmt-title">{dept.name}</h3>

              <div className="dept-mgmt-details">
                <div className="mgmt-detail-row">
                  <span className="detail-label">Head of Dept:</span>
                  <span className="detail-value">{dept.head || 'To be appointed'}</span>
                </div>
                <div className="mgmt-detail-row">
                  <span className="detail-label">Contact Email:</span>
                  <span className="detail-value">{dept.email || 'dept@campusnotice.edu'}</span>
                </div>
                <div className="mgmt-detail-row">
                  <span className="detail-label">Students Enrolled:</span>
                  <span className="detail-value">{dept.totalStudents}</span>
                </div>
                <div className="mgmt-detail-row">
                  <span className="detail-label">Active Notices:</span>
                  <span className="detail-value font-bold text-blue">{deptNoticeCount}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Department Modal */}
      <Modal 
        isOpen={isAddOpen} 
        onClose={() => setIsAddOpen(false)}
        title="Add New Academic Department"
        maxWidth="540px"
      >
        <form onSubmit={handleCreate} className="modal-inner-form">
          <div className="form-group">
            <label className="form-label">Department Name *</label>
            <input 
              type="text" 
              required
              className="form-input"
              placeholder="e.g. Electrical & Electronics Engineering"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-grid-two">
            <div className="form-group">
              <label className="form-label">Code / Abbreviation *</label>
              <input 
                type="text" 
                required
                className="form-input"
                placeholder="e.g. EEE"
                value={formData.code}
                onChange={e => setFormData({ ...formData, code: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Total Enrolled Students</label>
              <input 
                type="number" 
                className="form-input"
                value={formData.totalStudents}
                onChange={e => setFormData({ ...formData, totalStudents: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Head of Department (HOD)</label>
            <input 
              type="text" 
              className="form-input"
              placeholder="e.g. Dr. Robert Franklin"
              value={formData.head}
              onChange={e => setFormData({ ...formData, head: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Departmental Email</label>
            <input 
              type="email" 
              className="form-input"
              placeholder="e.g. eee.dept@campusnotice.edu"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
            <button type="button" className="btn-action-cancel" onClick={() => setIsAddOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-hero-primary">
              Create Department
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Department Modal */}
      {editingDept && (
        <Modal 
          isOpen={true} 
          onClose={() => setEditingDept(null)}
          title={`Edit Department: ${editingDept.code}`}
          maxWidth="540px"
        >
          <form onSubmit={handleUpdate} className="modal-inner-form">
            <div className="form-group">
              <label className="form-label">Department Name *</label>
              <input 
                type="text" 
                required
                className="form-input"
                value={editingDept.name}
                onChange={e => setEditingDept({ ...editingDept, name: e.target.value })}
              />
            </div>

            <div className="form-grid-two">
              <div className="form-group">
                <label className="form-label">Code / Abbreviation *</label>
                <input 
                  type="text" 
                  required
                  className="form-input"
                  value={editingDept.code}
                  onChange={e => setEditingDept({ ...editingDept, code: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Total Enrolled Students</label>
                <input 
                  type="number" 
                  className="form-input"
                  value={editingDept.totalStudents}
                  onChange={e => setEditingDept({ ...editingDept, totalStudents: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Head of Department (HOD)</label>
              <input 
                type="text" 
                className="form-input"
                value={editingDept.head || ''}
                onChange={e => setEditingDept({ ...editingDept, head: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Departmental Email</label>
              <input 
                type="email" 
                className="form-input"
                value={editingDept.email || ''}
                onChange={e => setEditingDept({ ...editingDept, email: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
              <button type="button" className="btn-action-cancel" onClick={() => setEditingDept(null)}>
                Cancel
              </button>
              <button type="submit" className="btn-hero-primary">
                Save Changes
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirmation */}
      <Modal 
        isOpen={!!deletingId} 
        onClose={() => setDeletingId(null)}
        title="Confirm Department Deletion"
        maxWidth="460px"
      >
        <div className="confirm-delete-modal-body">
          <AlertTriangle size={36} color="#dc2626" className="mx-auto" />
          <h4 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0.75rem 0 0.5rem', textAlign: 'center' }}>
            Delete this department?
          </h4>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '1.5rem' }}>
            Associated notices will remain in the database under general classification.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <button className="btn-action-cancel" onClick={() => setDeletingId(null)}>
              Cancel
            </button>
            <button className="btn-action-delete-confirm" onClick={confirmDelete}>
              Yes, Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
