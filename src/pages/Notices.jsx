import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  Layers, 
  Building2, 
  Calendar, 
  Inbox, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { useNotices } from '../context/NoticeContext';
import NoticeCard from '../components/NoticeCard';
import { ACADEMIC_YEARS } from '../data/mockData';

export default function Notices() {
  const { notices, departments, categories } = useNotices();
  const [searchParams, setSearchParams] = useSearchParams();

  // URL Query Sync
  const initialDept = searchParams.get('dept') || 'ALL';
  const initialCat = searchParams.get('category') || 'ALL';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState(initialDept);
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedYear, setSelectedYear] = useState('All Years');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'urgent'
  const [displayCount, setDisplayCount] = useState(6);

  // Filtered list
  const filteredNotices = useMemo(() => {
    return notices
      .filter(n => n.status === 'Published')
      .filter(n => {
        // Department filter
        const matchesDept = selectedDept === 'ALL' || n.department === selectedDept || n.department === 'All Departments';
        
        // Category filter
        const matchesCat = selectedCategory === 'ALL' || n.category.toLowerCase() === selectedCategory.toLowerCase();

        // Academic Year filter
        const matchesYear = selectedYear === 'All Years' || n.year === selectedYear || n.year === 'All Years';

        // Search Query
        const query = searchQuery.toLowerCase().trim();
        const matchesSearch = !query || 
          n.title.toLowerCase().includes(query) ||
          n.description.toLowerCase().includes(query) ||
          (n.fullContent && n.fullContent.toLowerCase().includes(query)) ||
          (n.author && n.author.toLowerCase().includes(query));

        return matchesDept && matchesCat && matchesYear && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'urgent') {
          if (a.priority === 'Urgent' && b.priority !== 'Urgent') return -1;
          if (a.priority !== 'Urgent' && b.priority === 'Urgent') return 1;
        } else if (sortBy === 'oldest') {
          return new Date(a.publishDate) - new Date(b.publishDate);
        }
        // Default newest first
        return new Date(b.publishDate) - new Date(a.publishDate);
      });
  }, [notices, selectedDept, selectedCategory, selectedYear, searchQuery, sortBy]);

  const displayedNotices = filteredNotices.slice(0, displayCount);

  const handleResetFilters = () => {
    setSelectedDept('ALL');
    setSelectedCategory('ALL');
    setSelectedYear('All Years');
    setSearchQuery('');
    setSortBy('newest');
    setSearchParams({});
  };

  return (
    <div className="notices-page-root">
      {/* Header Banner */}
      <section className="page-header-banner">
        <div className="banner-container">
          <div className="banner-badge">
            <Sparkles size={14} />
            <span>Official College Announcements</span>
          </div>
          <h1 className="banner-title">Campus Bulletin Board</h1>
          <p className="banner-desc">
            Explore verified notices, examinations, recruitment drives, and academic schedules across all college divisions.
          </p>
        </div>
      </section>

      {/* Main Filter & Notices Section */}
      <div className="notices-main-container">
        {/* Controls Card */}
        <div className="filters-control-card">
          {/* Top Search & Sort Row */}
          <div className="filters-top-row">
            <div className="search-input-box">
              <Search size={18} className="search-ico" />
              <input 
                type="text"
                className="search-field"
                placeholder="Search circulars by keywords, topic, or department..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="sort-box">
              <SlidersHorizontal size={16} />
              <select 
                className="sort-dropdown"
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
              >
                <option value="newest">Sort: Newest First</option>
                <option value="urgent">Sort: Priority / Urgent</option>
                <option value="oldest">Sort: Oldest First</option>
              </select>
            </div>
          </div>

          {/* Dropdown Filters Row */}
          <div className="filters-dropdowns-row">
            {/* Department Filter */}
            <div className="filter-dropdown-group">
              <label className="filter-label">
                <Building2 size={13} />
                <span>Department</span>
              </label>
              <select 
                className="filter-select"
                value={selectedDept}
                onChange={e => setSelectedDept(e.target.value)}
              >
                <option value="ALL">All Departments</option>
                {departments.map(d => (
                  <option key={d.id} value={d.name}>{d.name} ({d.code})</option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div className="filter-dropdown-group">
              <label className="filter-label">
                <Layers size={13} />
                <span>Category</span>
              </label>
              <select 
                className="filter-select"
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
              >
                <option value="ALL">All Categories</option>
                {categories.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Academic Year Filter */}
            <div className="filter-dropdown-group">
              <label className="filter-label">
                <Calendar size={13} />
                <span>Academic Year</span>
              </label>
              <select 
                className="filter-select"
                value={selectedYear}
                onChange={e => setSelectedYear(e.target.value)}
              >
                {ACADEMIC_YEARS.map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            {/* Reset Button */}
            <div className="filter-reset-group">
              <button 
                type="button" 
                className="btn-reset-filters"
                onClick={handleResetFilters}
                title="Reset all search and dropdown filters"
              >
                <RotateCcw size={14} />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Counter Bar */}
        <div className="results-counter-bar">
          <span>Showing <strong>{displayedNotices.length}</strong> of <strong>{filteredNotices.length}</strong> published notices</span>
          {(selectedDept !== 'ALL' || selectedCategory !== 'ALL' || selectedYear !== 'All Years' || searchQuery) && (
            <span className="active-filters-tag">Filtered results active</span>
          )}
        </div>

        {/* Notices Cards Grid */}
        {displayedNotices.length > 0 ? (
          <>
            <div className="notices-cards-grid">
              {displayedNotices.map(notice => (
                <NoticeCard key={notice.id} notice={notice} />
              ))}
            </div>

            {displayCount < filteredNotices.length && (
              <div className="load-more-wrap text-center mt-5">
                <button 
                  className="btn-load-more"
                  onClick={() => setDisplayCount(prev => prev + 6)}
                >
                  Load More Circulars ({filteredNotices.length - displayCount} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-results-box">
            <div className="empty-ico-circle">
              <Inbox size={32} />
            </div>
            <h3 className="empty-title">No Notices Found</h3>
            <p className="empty-desc">
              We couldn't find any announcements matching your current filter criteria.
            </p>
            <button className="btn-hero-primary mt-3" onClick={handleResetFilters}>
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
