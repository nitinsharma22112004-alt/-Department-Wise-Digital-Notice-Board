import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';
import { DEPARTMENTS, CATEGORIES } from '../data/constants';

export default function NoticeFormModal({ 
  isOpen, 
  onClose, 
  onSave, 
  editingNotice 
}) {
  const [formData, setFormData] = useState({
    title: '',
    department: 'ALL',
    category: 'EXAM',
    priority: 'Normal',
    author: 'Office of Academic Affairs',
    targetAudience: 'All Semesters',
    publishDate: new Date().toISOString().split('T')[0],
    summary: '',
    content: '',
    attachmentName: '',
    pinned: false,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingNotice) {
      setFormData(editingNotice);
    } else {
      setFormData({
        title: '',
        department: 'ALL',
        category: 'EXAM',
        priority: 'Normal',
        author: 'Office of Academic Affairs',
        targetAudience: 'All Semesters',
        publishDate: new Date().toISOString().split('T')[0],
        summary: '',
        content: '',
        attachmentName: '',
        pinned: false,
      });
    }
    setErrors({});
  }, [editingNotice, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Title is required';
    if (!formData.summary.trim()) errs.summary = 'Summary is required';
    if (!formData.content.trim()) errs.content = 'Notice body content is required';
    if (!formData.author.trim()) errs.author = 'Author / Issuing Body is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      ...formData,
      id: editingNotice ? editingNotice.id : `notif-${Date.now()}`,
      pinned: formData.priority === 'Urgent' || formData.pinned
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h3 className="modal-title">
            {editingNotice ? 'Edit Announcement' : 'Create New College Notice'}
          </h3>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group full-width">
            <label className="form-label">Notice Title *</label>
            <input 
              type="text"
              className="form-input"
              placeholder="e.g. End-Sem Practical Examination Schedule"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />
            {errors.title && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.title}</span>}
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Department *</label>
              <select 
                className="form-select"
                value={formData.department}
                onChange={e => setFormData({ ...formData, department: e.target.value })}
              >
                {DEPARTMENTS.map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Category *</label>
              <select 
                className="form-select"
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
              >
                {CATEGORIES.filter(c => c.id !== 'ALL').map(c => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Priority Level</label>
              <select 
                className="form-select"
                value={formData.priority}
                onChange={e => setFormData({ ...formData, priority: e.target.value })}
              >
                <option value="Normal">Normal</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent (Flashing Alert)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Publication Date</label>
              <input 
                type="date"
                className="form-input"
                value={formData.publishDate}
                onChange={e => setFormData({ ...formData, publishDate: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Issuing Authority / Author *</label>
              <input 
                type="text"
                className="form-input"
                placeholder="e.g. Dean of Academic Affairs"
                value={formData.author}
                onChange={e => setFormData({ ...formData, author: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Target Audience</label>
              <input 
                type="text"
                className="form-input"
                placeholder="e.g. 3rd & 4th Year B.Tech"
                value={formData.targetAudience}
                onChange={e => setFormData({ ...formData, targetAudience: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label className="form-label">Brief Summary (Card Preview) *</label>
            <input 
              type="text"
              className="form-input"
              placeholder="A short 1-2 sentence preview for student cards"
              value={formData.summary}
              onChange={e => setFormData({ ...formData, summary: e.target.value })}
            />
            {errors.summary && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.summary}</span>}
          </div>

          <div className="form-group full-width">
            <label className="form-label">Full Notice Text *</label>
            <textarea 
              className="form-textarea"
              placeholder="Write the complete notice instructions, venue, schedules, and details..."
              rows={5}
              value={formData.content}
              onChange={e => setFormData({ ...formData, content: e.target.value })}
            />
            {errors.content && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.content}</span>}
          </div>

          <div className="form-group full-width">
            <label className="form-label">Attach File / Document Name (Optional)</label>
            <input 
              type="text"
              className="form-input"
              placeholder="e.g. Circular_Timetable_Ref_904.pdf"
              value={formData.attachmentName}
              onChange={e => setFormData({ ...formData, attachmentName: e.target.value })}
            />
          </div>

          {/* Footer Submit */}
          <div className="modal-footer" style={{ margin: '1rem -1.5rem -1.5rem', padding: '1rem 1.5rem' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              <Save size={15} />
              {editingNotice ? 'Update Announcement' : 'Publish Notice'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
