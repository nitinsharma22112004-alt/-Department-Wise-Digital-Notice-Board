import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  User, 
  Download, 
  Share2, 
  Printer, 
  AlertCircle,
  FileCheck,
  Check
} from 'lucide-react';
import { DEPARTMENTS, CATEGORIES } from '../data/constants';

export default function NoticeDetailModal({ notice, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!notice) return null;

  const deptInfo = DEPARTMENTS.find(d => d.id === notice.department) || {
    name: 'All Departments',
    code: 'ALL',
    color: '#4f46e5'
  };

  const catInfo = CATEGORIES.find(c => c.id === notice.category) || {
    label: notice.category,
    color: '#6b7280'
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span 
              className="dept-tag"
              style={{ 
                backgroundColor: `${deptInfo.color}18`, 
                color: deptInfo.color,
                border: `1px solid ${deptInfo.color}35`
              }}
            >
              {deptInfo.name} ({deptInfo.code})
            </span>
            <span 
              className="category-tag"
              style={{ 
                backgroundColor: `${catInfo.color}15`, 
                color: catInfo.color 
              }}
            >
              {catInfo.label}
            </span>
            {notice.priority === 'Urgent' && (
              <span className="priority-tag-urgent">
                <AlertCircle size={12} />
                High Priority
              </span>
            )}
          </div>

          <button 
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem', lineHeight: 1.35 }}>
            {notice.title}
          </h2>

          <div style={{
            background: 'var(--bg-subtle)',
            padding: '0.85rem 1rem',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '1.5rem',
            fontSize: '0.825rem',
            color: 'var(--text-secondary)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <User size={15} color="var(--accent-blue)" />
              <span><strong>Issued By:</strong> {notice.author}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Calendar size={15} color="var(--accent-blue)" />
              <span><strong>Date:</strong> {notice.publishDate}</span>
            </div>
            {notice.targetAudience && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <FileCheck size={15} color="var(--accent-blue)" />
                <span><strong>Target:</strong> {notice.targetAudience}</span>
              </div>
            )}
          </div>

          {/* Full content */}
          <div style={{
            fontSize: '0.95rem',
            lineHeight: 1.7,
            color: 'var(--text-primary)',
            whiteSpace: 'pre-line',
            marginBottom: '1.5rem'
          }}>
            {notice.content}
          </div>

          {/* Attachment Download Box */}
          {notice.attachmentName && (
            <div style={{
              border: '1px solid var(--border-color)',
              background: 'var(--bg-surface-elevated)',
              padding: '1rem',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem'
            }}>
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                  {notice.attachmentName}
                </p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Verified Official Document &bull; {notice.attachmentSize || 'PDF Circular'}
                </p>
              </div>

              <a 
                href="#download"
                onClick={(e) => {
                  e.preventDefault();
                  alert(`Downloading simulated attachment: ${notice.attachmentName}`);
                }}
                className="btn-secondary"
                style={{ fontSize: '0.8rem', padding: '0.45rem 0.85rem' }}
              >
                <Download size={14} />
                Download PDF
              </a>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="modal-footer">
          <button 
            className="btn-secondary"
            onClick={handleShare}
            style={{ fontSize: '0.825rem' }}
          >
            {copied ? <Check size={14} color="var(--success)" /> : <Share2 size={14} />}
            {copied ? 'Link Copied!' : 'Share Notice'}
          </button>
          <button 
            className="btn-secondary"
            onClick={handlePrint}
            style={{ fontSize: '0.825rem' }}
          >
            <Printer size={14} />
            Print
          </button>
          <button 
            className="btn-primary"
            onClick={onClose}
            style={{ fontSize: '0.825rem' }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
