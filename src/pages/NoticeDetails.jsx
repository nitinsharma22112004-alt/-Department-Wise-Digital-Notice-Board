import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Building2, 
  Layers, 
  Paperclip, 
  Download, 
  Printer, 
  Share2, 
  AlertCircle,
  FileCheck2,
  Clock
} from 'lucide-react';
import { useNotices } from '../context/NoticeContext';
import { useToast } from '../context/ToastContext';

export default function NoticeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notices } = useNotices();
  const { showToast } = useToast();

  const notice = notices.find(n => n.id === id);

  if (!notice) {
    return (
      <div className="notice-not-found-container">
        <AlertCircle size={48} color="#ef4444" />
        <h2>Circular Not Found</h2>
        <p>The announcement you are looking for may have been archived or removed by administration.</p>
        <button className="btn-hero-primary mt-3" onClick={() => navigate('/notices')}>
          <ArrowLeft size={16} />
          <span>Back to All Notices</span>
        </button>
      </div>
    );
  }

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Circular link copied to clipboard!', 'info');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    showToast(`Downloading verified attachment: ${notice.attachmentName || 'Official_Circular.pdf'}`, 'success');
  };

  const isUrgent = notice.priority === 'Urgent' || notice.category === 'Examination' || notice.pinned;

  return (
    <div className="notice-details-root">
      <div className="details-container">
        {/* Back navigation */}
        <button className="btn-back-link" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          <span>Back to Announcements</span>
        </button>

        {/* Main Notice Document Card */}
        <article className="notice-document-card">
          {/* Header */}
          <div className="document-header">
            <div className="document-badges">
              <span className="badge-dept">
                <Building2 size={13} />
                {notice.department}
              </span>
              <span className="badge-category">
                <Layers size={13} />
                {notice.category}
              </span>
              {notice.year && (
                <span className="badge-year">{notice.year}</span>
              )}
              {isUrgent && (
                <span className="badge-urgent">
                  <AlertCircle size={13} />
                  High Priority
                </span>
              )}
            </div>

            <h1 className="document-title">{notice.title}</h1>

            {/* Meta Row */}
            <div className="document-meta-grid">
              <div className="meta-box">
                <User size={15} color="#2563eb" />
                <div>
                  <span className="meta-label">Issued Authority</span>
                  <span className="meta-val">{notice.author || 'Office of Academic Affairs'}</span>
                </div>
              </div>

              <div className="meta-box">
                <Calendar size={15} color="#2563eb" />
                <div>
                  <span className="meta-label">Publish Date</span>
                  <span className="meta-val">{notice.publishDate}</span>
                </div>
              </div>

              {notice.expiryDate && (
                <div className="meta-box">
                  <Clock size={15} color="#2563eb" />
                  <div>
                    <span className="meta-label">Expiry Date</span>
                    <span className="meta-val">{notice.expiryDate}</span>
                  </div>
                </div>
              )}

              <div className="meta-box">
                <FileCheck2 size={15} color="#10b981" />
                <div>
                  <span className="meta-label">Status</span>
                  <span className="meta-val" style={{ color: '#10b981', fontWeight: 700 }}>{notice.status || 'Published'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description Excerpt Callout */}
          <div className="document-summary-callout">
            <p>{notice.description}</p>
          </div>

          {/* Body Content */}
          <div className="document-body">
            <h3 className="section-subheading">Announcement Details & Instructions</h3>
            <div className="body-text-content">
              {notice.fullContent || notice.description}
            </div>
          </div>

          {/* Attachment Box */}
          {notice.attachmentName && (
            <div className="document-attachment-box">
              <div className="attachment-left">
                <div className="pdf-icon-badge">
                  <Paperclip size={20} />
                </div>
                <div>
                  <h4 className="attachment-title">{notice.attachmentName}</h4>
                  <p className="attachment-sub">Verified College PDF Document &bull; {notice.attachmentSize || '1.2 MB'}</p>
                </div>
              </div>

              <button className="btn-download-pdf" onClick={handleDownload}>
                <Download size={15} />
                <span>Download Attachment</span>
              </button>
            </div>
          )}

          {/* Footer Action Bar */}
          <div className="document-actions-footer">
            <button className="btn-doc-action" onClick={handleShare}>
              <Share2 size={15} />
              <span>Share Link</span>
            </button>
            <button className="btn-doc-action" onClick={handlePrint}>
              <Printer size={15} />
              <span>Print Circular</span>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
