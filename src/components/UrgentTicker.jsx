import React, { useState } from 'react';
import { AlertCircle, ChevronRight, X } from 'lucide-react';

export default function UrgentTicker({ notices, onSelectNotice }) {
  const [dismissed, setDismissed] = useState(false);
  const urgentNotices = notices.filter(n => n.priority === 'Urgent' || n.pinned);

  if (dismissed || urgentNotices.length === 0) return null;

  const currentNotice = urgentNotices[0];

  return (
    <div className="urgent-banner">
      <div className="urgent-content">
        <span className="urgent-badge">Urgent Circular</span>
        <AlertCircle size={16} className="pulse-indicator" />
        <span 
          className="urgent-text" 
          onClick={() => onSelectNotice(currentNotice)}
          title="Click to view announcement details"
        >
          {currentNotice.title} &mdash; <span style={{ opacity: 0.9 }}>{currentNotice.summary}</span>
        </span>
      </div>

      <div className="urgent-actions">
        <button 
          className="urgent-btn"
          onClick={() => onSelectNotice(currentNotice)}
        >
          View Details
          <ChevronRight size={13} style={{ display: 'inline', marginLeft: 2 }} />
        </button>
        <button 
          className="urgent-close"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss banner"
          title="Dismiss banner"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
