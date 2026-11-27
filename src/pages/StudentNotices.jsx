import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useNotices } from '../context/NoticeContext';
import NoticeCard from '../components/NoticeCard';
import { Layers, FileText } from 'lucide-react';

export default function StudentNotices() {
  const { notices } = useNotices();
  const [searchParams] = useSearchParams();

  const categoryFilter = searchParams.get('category');
  const isUrgentFilter = searchParams.get('filter') === 'urgent';

  const filteredNotices = useMemo(() => {
    return notices
      .filter(n => n.status === 'Published')
      .filter(n => {
        if (isUrgentFilter) return n.priority === 'Urgent' || n.category === 'Examination';
        if (categoryFilter) return n.category.toLowerCase() === categoryFilter.toLowerCase();
        return true;
      });
  }, [notices, categoryFilter, isUrgentFilter]);

  return (
    <div className="student-notices-page">
      <div className="section-head mb-4">
        <h2 className="panel-title">
          {categoryFilter ? `${categoryFilter} Announcements` : isUrgentFilter ? 'Urgent & Important Notices' : 'All College Notices'}
        </h2>
        <p className="section-desc">
          {filteredNotices.length} active announcements found in this stream.
        </p>
      </div>

      {filteredNotices.length > 0 ? (
        <div className="student-notices-grid">
          {filteredNotices.map(notice => (
            <NoticeCard key={notice.id} notice={notice} />
          ))}
        </div>
      ) : (
        <div className="empty-results-box">
          <FileText size={36} color="var(--text-muted)" />
          <h3 className="empty-title">No Circulars Found</h3>
          <p className="empty-desc">There are currently no circulars in this category.</p>
        </div>
      )}
    </div>
  );
}
