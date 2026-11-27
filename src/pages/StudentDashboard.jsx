import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Bell, 
  Calendar, 
  CheckCircle, 
  FileText, 
  Search, 
  SlidersHorizontal, 
  Building2, 
  Layers, 
  Sparkles,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotices } from '../context/NoticeContext';
import StatCard from '../components/StatCard';
import NoticeCard from '../components/NoticeCard';
import { ACADEMIC_YEARS } from '../data/mockData';

export default function StudentDashboard() {
  const { user } = useAuth();
  const { notices, departments, categories } = useNotices();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState(user?.department || 'ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedYear, setSelectedYear] = useState(user?.year || 'All Years');
  const [sortBy, setSortBy] = useState('newest');

  // Metrics
  const publishedNotices = useMemo(() => notices.filter(n => n.status === 'Published'), [notices]);
  const totalNotices = publishedNotices.length;
  const urgentCount = publishedNotices.filter(n => n.priority === 'Urgent' || n.category === 'Examination').length;
  const deptNoticesCount = publishedNotices.filter(n => n.department === user?.department || n.department === 'All Departments').length;
  const eventsCount = publishedNotices.filter(n => n.category === 'Events').length;

  // Filtered list
  const filteredList = useMemo(() => {
    return publishedNotices
      .filter((n) => {
        const matchesDept = selectedDept === 'ALL' || n.department === selectedDept || n.department === 'All Departments';
        const matchesCat = selectedCategory === 'ALL' || n.category.toLowerCase() === selectedCategory.toLowerCase();
        const matchesYear = selectedYear === 'All Years' || n.year === selectedYear || n.year === 'All Years';
        
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch = !q || 
          n.title.toLowerCase().includes(q) ||
          n.description.toLowerCase().includes(q) ||
          (n.author && n.author.toLowerCase().includes(q));

        return matchesDept && matchesCat && matchesYear && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'urgent') {
          if (a.priority === 'Urgent' && b.priority !== 'Urgent') return -1;
          if (a.priority !== 'Urgent' && b.priority === 'Urgent') return 1;
        }
        return new Date(b.publishDate) - new Date(a.publishDate);
      });
  }, [publishedNotices, selectedDept, selectedCategory, selectedYear, searchQuery, sortBy]);

  return (
    <div className="student-dashboard-root">
      {/* Personalized Welcome Banner */}
      <div className="student-welcome-banner">
        <div className="welcome-left">
          <div className="welcome-tag">
            <Sparkles size={14} />
            <span>Active Student Portal Session</span>
          </div>
          <h1 className="welcome-title">Welcome back, {user?.name}!</h1>
          <p className="welcome-subtitle">
            Roll No: <strong>{user?.rollNumber || '23CS1084'}</strong> &bull; {user?.department} &bull; {user?.year}
          </p>
        </div>

        <div className="welcome-right">
          <Link to="/student/profile" className="btn-edit-student-profile">
            Edit Student Details
          </Link>
        </div>
      </div>

      {/* SaaS Dashboard Stat Cards Grid */}
      <div className="dashboard-stats-grid">
        <StatCard 
          title="Total Announcements"
          value={totalNotices}
          subtitle="All active college broadcasts"
          icon={FileText}
          color="#2563eb"
          trend={{ text: "Active Cycle", isPositive: true }}
        />

        <StatCard 
          title="Urgent & Examinations"
          value={urgentCount}
          subtitle="Critical timetable notices"
          icon={Bell}
          color="#dc2626"
          trend={{ text: "Needs Attention", isPositive: false }}
        />

        <StatCard 
          title="My Department Notices"
          value={deptNoticesCount}
          subtitle={`Notices for ${user?.department?.split(' ')[0] || 'My Branch'}`}
          icon={Building2}
          color="#7c3aed"
          trend={{ text: "Filtered for you", isPositive: true }}
        />

        <StatCard 
          title="Campus Events & Fests"
          value={eventsCount}
          subtitle="Competitions & Hackathons"
          icon={Calendar}
          color="#10b981"
          trend={{ text: "Upcoming", isPositive: true }}
        />
      </div>

      {/* Main Filter & Search Control Panel */}
      <div className="student-filters-panel">
        <div className="panel-header-row">
          <h2 className="panel-title">Department Announcements Feed</h2>
          <span className="panel-counter">Showing {filteredList.length} circulars</span>
        </div>

        {/* Filter Inputs Grid */}
        <div className="filters-inputs-grid">
          {/* Search Box */}
          <div className="search-field-box">
            <Search size={16} className="search-ico" />
            <input 
              type="text" 
              className="search-input"
              placeholder="Search circulars, subjects, exams..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Department Filter */}
          <div className="filter-select-box">
            <Building2 size={15} />
            <select 
              className="dashboard-select"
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
          <div className="filter-select-box">
            <Layers size={15} />
            <select 
              className="dashboard-select"
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
            >
              <option value="ALL">All Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Year Filter */}
          <div className="filter-select-box">
            <BookOpen size={15} />
            <select 
              className="dashboard-select"
              value={selectedYear}
              onChange={e => setSelectedYear(e.target.value)}
            >
              {ACADEMIC_YEARS.map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="filter-select-box">
            <SlidersHorizontal size={15} />
            <select 
              className="dashboard-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="newest">Sort: Newest First</option>
              <option value="urgent">Sort: Urgent First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notice Cards Grid */}
      {filteredList.length > 0 ? (
        <div className="student-notices-grid">
          {filteredList.map(notice => (
            <NoticeCard key={notice.id} notice={notice} />
          ))}
        </div>
      ) : (
        <div className="empty-results-box">
          <p className="empty-title">No notices found</p>
          <p className="empty-desc">Try resetting your department or category filters.</p>
          <button 
            className="btn-hero-primary mt-3"
            onClick={() => {
              setSelectedDept('ALL');
              setSelectedCategory('ALL');
              setSelectedYear('All Years');
              setSearchQuery('');
            }}
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
