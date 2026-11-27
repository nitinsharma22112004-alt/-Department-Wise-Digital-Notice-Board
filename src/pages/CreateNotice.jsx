import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  PlusCircle, 
  Save, 
  Eye, 
  X, 
  Upload, 
  Paperclip, 
  CheckCircle, 
  Building2, 
  Layers, 
  Calendar 
} from 'lucide-react';
import { useNotices } from '../context/NoticeContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { ACADEMIC_YEARS } from '../data/mockData';
import Modal from '../components/Modal';

export default function CreateNotice() {
  const { addNotice, departments, categories } = useNotices();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    fullContent: '',
    category: 'Examination',
    department: 'All Departments',
    year: 'All Years',
    publishDate: new Date().toISOString().split('T')[0],
    expiryDate: '',
    attachmentName: '',
    status: 'Published',
    priority: 'Normal',
    author: user?.name ? `${user.name} (Admin)` : 'Dean Office'
  });

  const [simulatedFileName, setSimulatedFileName] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Title is required';
    if (!formData.description.trim()) errs.description = 'Short description is required';
    if (!formData.fullContent.trim()) errs.fullContent = 'Detailed instructions/content are required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSimulatedFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSimulatedFileName(file.name);
      setFormData(prev => ({ ...prev, attachmentName: file.name }));
      showToast(`Attached file: ${file.name}`, 'info');
    }
  };

  const handleSubmit = (statusToSave) => {
    if (!validate()) {
      showToast('Please correct the highlighted fields.', 'error');
      return;
    }

    const newNotice = addNotice({
      ...formData,
      status: statusToSave,
      attachmentSize: simulatedFileName ? '1.4 MB' : ''
    });

    showToast(
      statusToSave === 'Published' 
        ? 'Notice successfully published and visible across student portal!' 
        : 'Notice saved as draft for administrative review.',
      'success'
    );
    navigate('/admin/manage-notices');
  };

  return (
    <div className="create-notice-page-root">
      <div className="create-notice-card">
        {/* Header */}
        <div className="create-card-header">
          <div className="header-badge">
            <PlusCircle size={15} />
            <span>Official Academic Decree</span>
          </div>
          <h1 className="create-card-title">Compose College Circular</h1>
          <p className="create-card-desc">
            Broadcast examination schedules, event invitations, holiday declarations, or departmental alerts.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={e => e.preventDefault()} className="create-form-content">
          {/* Notice Title */}
          <div className="form-group">
            <label className="form-label">Notice Title *</label>
            <input 
              type="text"
              className={`form-input ${errors.title ? 'input-error' : ''}`}
              placeholder="e.g. Schedule for End-Semester Practical Examinations"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />
            {errors.title && <span className="field-error-text">{errors.title}</span>}
          </div>

          {/* Form Two Column Row */}
          <div className="form-grid-two">
            <div className="form-group">
              <label className="form-label">Target Department *</label>
              <select 
                className="form-select"
                value={formData.department}
                onChange={e => setFormData({ ...formData, department: e.target.value })}
              >
                <option value="All Departments">All Departments (General Campus)</option>
                {departments.map(d => (
                  <option key={d.id} value={d.name}>{d.name} ({d.code})</option>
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
                {categories.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Academic Year & Priority */}
          <div className="form-grid-two">
            <div className="form-group">
              <label className="form-label">Academic Year</label>
              <select 
                className="form-select"
                value={formData.year}
                onChange={e => setFormData({ ...formData, year: e.target.value })}
              >
                {ACADEMIC_YEARS.map(y => (
                  <option key={y} value={y}>{y}</option>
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
                <option value="Urgent">Urgent (Flashing Notice Alert)</option>
              </select>
            </div>
          </div>

          {/* Dates & Issuing Authority */}
          <div className="form-grid-two">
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
              <label className="form-label">Expiry Date (Optional)</label>
              <input 
                type="date"
                className="form-input"
                value={formData.expiryDate}
                onChange={e => setFormData({ ...formData, expiryDate: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Issuing Authority / Author</label>
            <input 
              type="text"
              className="form-input"
              placeholder="e.g. Controller of Examinations"
              value={formData.author}
              onChange={e => setFormData({ ...formData, author: e.target.value })}
            />
          </div>

          {/* Short Description */}
          <div className="form-group">
            <label className="form-label">Short Summary (Preview on Cards) *</label>
            <input 
              type="text"
              className={`form-input ${errors.description ? 'input-error' : ''}`}
              placeholder="A concise 1-2 sentence overview for the cards"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
            {errors.description && <span className="field-error-text">{errors.description}</span>}
          </div>

          {/* Full Instructions */}
          <div className="form-group">
            <label className="form-label">Full Announcement Content *</label>
            <textarea 
              rows={6}
              className={`form-textarea ${errors.fullContent ? 'input-error' : ''}`}
              placeholder="Write the complete instructions, rules, venues, timing shifts, or registration links..."
              value={formData.fullContent}
              onChange={e => setFormData({ ...formData, fullContent: e.target.value })}
            />
            {errors.fullContent && <span className="field-error-text">{errors.fullContent}</span>}
          </div>

          {/* Simulated PDF Upload UI */}
          <div className="form-group">
            <label className="form-label">Attachment (PDF Circular / Timetable)</label>
            <div className="file-upload-dropzone">
              <Upload size={28} color="#2563eb" />
              <div className="dropzone-text">
                <label className="file-upload-trigger">
                  <span>Click to select PDF document</span>
                  <input 
                    type="file" 
                    accept=".pdf,.doc,.docx"
                    className="file-hidden-input"
                    onChange={handleSimulatedFileUpload}
                  />
                </label>
                <p>Supported formats: PDF, DOCX (Max 10MB simulated)</p>
              </div>
            </div>

            {simulatedFileName && (
              <div className="attached-file-pill">
                <Paperclip size={14} />
                <span>{simulatedFileName}</span>
                <button 
                  type="button" 
                  className="remove-file-btn"
                  onClick={() => {
                    setSimulatedFileName('');
                    setFormData(prev => ({ ...prev, attachmentName: '' }));
                  }}
                >
                  <X size={13} />
                </button>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="form-action-bar">
            <button 
              type="button" 
              className="btn-action-cancel"
              onClick={() => navigate('/admin/manage-notices')}
            >
              Cancel
            </button>

            <button 
              type="button" 
              className="btn-action-preview"
              onClick={() => setIsPreviewOpen(true)}
            >
              <Eye size={15} />
              <span>Preview</span>
            </button>

            <button 
              type="button" 
              className="btn-action-draft"
              onClick={() => handleSubmit('Draft')}
            >
              <Save size={15} />
              <span>Save as Draft</span>
            </button>

            <button 
              type="button" 
              className="btn-action-publish"
              onClick={() => handleSubmit('Published')}
            >
              <CheckCircle size={15} />
              <span>Publish Notice</span>
            </button>
          </div>
        </form>
      </div>

      {/* Live Preview Modal */}
      <Modal 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)}
        title="Notice Broadcast Preview"
        maxWidth="680px"
      >
        <div className="preview-modal-body">
          <div className="document-badges mb-2">
            <span className="badge-dept">{formData.department}</span>
            <span className="badge-category">{formData.category}</span>
            <span className="badge-year">{formData.year}</span>
          </div>

          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            {formData.title || 'Untitled Notice'}
          </h2>

          <div style={{ background: 'var(--bg-subtle)', padding: '0.75rem 1rem', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            <span><strong>Author:</strong> {formData.author} &bull; <strong>Date:</strong> {formData.publishDate}</span>
          </div>

          <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
            {formData.description || 'No summary entered yet.'}
          </p>

          <div style={{ whiteSpace: 'pre-line', fontSize: '0.875rem', lineHeight: 1.6, color: 'var(--text-primary)' }}>
            {formData.fullContent || 'Full notice text will appear here.'}
          </div>

          {formData.attachmentName && (
            <div style={{ marginTop: '1.25rem', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
              <Paperclip size={15} color="#2563eb" />
              <span><strong>Attached:</strong> {formData.attachmentName}</span>
            </div>
          )}

          <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
            <button className="btn-hero-primary" onClick={() => setIsPreviewOpen(false)}>
              Back to Form
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
