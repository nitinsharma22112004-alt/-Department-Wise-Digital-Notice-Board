import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Paperclip, ArrowRight, AlertCircle, Building2, Layers } from 'lucide-react';

export default function NoticeCard({ notice }) {
  const isUrgent = notice.priority === 'Urgent' || notice.category === 'Examination' || notice.pinned;

  return (
    <div className={`notice-card-saas ${isUrgent ? 'urgent-border' : ''}`}>
      {/* Header Tags */}
      <div className="notice-card-head">
        <div className="tags-cluster">
          <span className="badge-dept">
            <Building2 size={12} />
            {notice.department}
          </span>
          <span className="badge-category">
            <Layers size={12} />
            {notice.category}
          </span>
          {notice.year && notice.year !== 'All Years' && (
            <span className="badge-year">{notice.year}</span>
          )}
        </div>

        {isUrgent && (
          <span className="badge-urgent">
            <AlertCircle size={12} />
            Important
          </span>
        )}
      </div>

      {/* Main Content */}
      <div className="notice-card-body">
        <h3 className="notice-card-title">
          <Link to={`/notices/${notice.id}`}>{notice.title}</Link>
        </h3>
        <p className="notice-card-desc">
          {notice.description}
        </p>
      </div>

      {/* Meta details */}
      <div className="notice-card-meta">
        <div className="meta-author">
          <User size={13} />
          <span>{notice.author || 'Dean Office'}</span>
        </div>
        <div className="meta-date">
          <Calendar size={13} />
          <span>{notice.publishDate}</span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="notice-card-foot">
        {notice.attachmentName ? (
          <div className="attachment-indicator" title={notice.attachmentName}>
            <Paperclip size={13} />
            <span>{notice.attachmentName}</span>
          </div>
        ) : (
          <div className="attachment-indicator empty">
            <span>Official Circular</span>
          </div>
        )}

        <Link to={`/notices/${notice.id}`} className="btn-view-details">
          <span>View Details</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
