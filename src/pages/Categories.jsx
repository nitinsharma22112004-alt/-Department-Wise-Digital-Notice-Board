import React, { useState } from 'react';
import { Layers, Plus, Edit, Trash2, Tag, AlertTriangle } from 'lucide-react';
import { useNotices } from '../context/NoticeContext';
import { useToast } from '../context/ToastContext';
import Modal from '../components/Modal';

export default function Categories() {
  const { categories, addCategory, updateCategory, deleteCategory, notices } = useNotices();
  const { showToast } = useToast();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    color: '#2563eb',
    description: ''
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast('Category name is required.', 'error');
      return;
    }
    addCategory(formData);
    showToast(`Category "${formData.name}" added successfully.`, 'success');
    setIsAddOpen(false);
    setFormData({ name: '', color: '#2563eb', description: '' });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!editingCat.name.trim()) {
      showToast('Name is required.', 'error');
      return;
    }
    updateCategory(editingCat.id, editingCat);
    showToast('Category updated.', 'success');
    setEditingCat(null);
  };

  const confirmDelete = () => {
    if (deletingId) {
      deleteCategory(deletingId);
      showToast('Category deleted.', 'info');
      setDeletingId(null);
    }
  };

  return (
    <div className="categories-page-root">
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-main-title">Notice Categories</h1>
          <p className="admin-main-sub">
            Organize notice taxonomy to allow students to filter exams, events, and circulars accurately.
          </p>
        </div>
        <button className="btn-hero-primary" onClick={() => setIsAddOpen(true)}>
          <Plus size={16} />
          <span>Add Category</span>
        </button>
      </div>

      {/* Categories Grid */}
      <div className="categories-mgmt-grid">
        {categories.map((cat) => {
          const catCount = notices.filter(n => n.category.toLowerCase() === cat.name.toLowerCase()).length;

          return (
            <div key={cat.id} className="cat-mgmt-card">
              <div className="cat-mgmt-head">
                <div 
                  className="cat-badge-dot" 
                  style={{ backgroundColor: cat.color || '#2563eb' }}
                />
                <span className="cat-pill-name" style={{ color: cat.color || '#2563eb' }}>
                  {cat.name}
                </span>

                <div className="dept-actions" style={{ marginLeft: 'auto' }}>
                  <button 
                    className="action-icon-btn" 
                    title="Edit Category"
                    onClick={() => setEditingCat({ ...cat })}
                  >
                    <Edit size={14} />
                  </button>
                  <button 
                    className="action-icon-btn delete" 
                    title="Delete Category"
                    onClick={() => setDeletingId(cat.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <p className="cat-mgmt-desc">
                {cat.description || 'General notice taxonomy grouping.'}
              </p>

              <div className="cat-mgmt-foot">
                <Tag size={13} />
                <span><strong>{catCount}</strong> Notices Tagged</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Category Modal */}
      <Modal 
        isOpen={isAddOpen} 
        onClose={() => setIsAddOpen(false)}
        title="Add New Notice Category"
        maxWidth="500px"
      >
        <form onSubmit={handleCreate} className="modal-inner-form">
          <div className="form-group">
            <label className="form-label">Category Name *</label>
            <input 
              type="text" 
              required
              className="form-input"
              placeholder="e.g. Sports & Athletics"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Theme Color</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <input 
                type="color" 
                className="color-picker-input"
                value={formData.color}
                onChange={e => setFormData({ ...formData, color: e.target.value })}
              />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{formData.color}</span>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea 
              rows={3}
              className="form-textarea"
              placeholder="Describe what announcements fall into this category..."
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
            <button type="button" className="btn-action-cancel" onClick={() => setIsAddOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-hero-primary">
              Save Category
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Category Modal */}
      {editingCat && (
        <Modal 
          isOpen={true} 
          onClose={() => setEditingCat(null)}
          title={`Edit Category: ${editingCat.name}`}
          maxWidth="500px"
        >
          <form onSubmit={handleUpdate} className="modal-inner-form">
            <div className="form-group">
              <label className="form-label">Category Name *</label>
              <input 
                type="text" 
                required
                className="form-input"
                value={editingCat.name}
                onChange={e => setEditingCat({ ...editingCat, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Theme Color</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <input 
                  type="color" 
                  className="color-picker-input"
                  value={editingCat.color || '#2563eb'}
                  onChange={e => setEditingCat({ ...editingCat, color: e.target.value })}
                />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{editingCat.color}</span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea 
                rows={3}
                className="form-textarea"
                value={editingCat.description || ''}
                onChange={e => setEditingCat({ ...editingCat, description: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
              <button type="button" className="btn-action-cancel" onClick={() => setEditingCat(null)}>
                Cancel
              </button>
              <button type="submit" className="btn-hero-primary">
                Update Category
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirmation */}
      <Modal 
        isOpen={!!deletingId} 
        onClose={() => setDeletingId(null)}
        title="Confirm Category Deletion"
        maxWidth="460px"
      >
        <div className="confirm-delete-modal-body">
          <AlertTriangle size={36} color="#dc2626" className="mx-auto" />
          <h4 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0.75rem 0 0.5rem', textAlign: 'center' }}>
            Delete this category?
          </h4>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '1.5rem' }}>
            Existing notices tagged with this category will default to General.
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
