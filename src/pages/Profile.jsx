import React, { useState } from 'react';
import { User, Mail, Building2, Save, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useNotices } from '../context/NoticeContext';
import { ACADEMIC_YEARS } from '../data/mockData';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { departments } = useNotices();
  const { showToast } = useToast();

  const isAdmin = user?.role === 'admin';

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    rollNumber: user?.rollNumber || '',
    department: user?.department || 'Computer Science & Engineering',
    year: user?.year || '3rd Year',
    phone: user?.phone || '+1 (555) 234-8900',
    employeeId: user?.employeeId || 'ADM-2018-09'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    showToast('Profile information successfully saved to local storage.', 'success');
  };

  return (
    <div className="profile-page-root">
      <div className="profile-card-container">
        {/* Banner */}
        <div className="profile-banner-top">
          <div className="profile-avatar-large">
            <img 
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'} 
              alt={user?.name} 
            />
          </div>
          <div className="profile-banner-info">
            <h2 className="profile-user-name">{user?.name}</h2>
            <div className="profile-role-pill">
              {isAdmin ? <ShieldCheck size={14} /> : <User size={14} />}
              <span>{isAdmin ? 'System Administrator' : 'Enrolled Student'}</span>
            </div>
            <p className="profile-meta-text">
              {isAdmin ? `Staff ID: ${formData.employeeId}` : `Roll Number: ${formData.rollNumber} • ${formData.year}`}
            </p>
          </div>
        </div>

        {/* Profile Edit Form */}
        <form onSubmit={handleSubmit} className="profile-form-body">
          <div className="profile-form-section-head">
            <h3>Personal & Academic Credentials</h3>
            <p>Update your simulated profile details for this session.</p>
          </div>

          <div className="profile-form-grid">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                required
                className="form-input"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                required
                className="form-input"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            {isAdmin ? (
              <>
                <div className="form-group">
                  <label className="form-label">Employee ID</label>
                  <input 
                    type="text" 
                    className="form-input"
                    value={formData.employeeId}
                    onChange={e => setFormData({ ...formData, employeeId: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Administrative Department</label>
                  <input 
                    type="text" 
                    className="form-input"
                    value={formData.department}
                    onChange={e => setFormData({ ...formData, department: e.target.value })}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="form-group">
                  <label className="form-label">College Roll Number</label>
                  <input 
                    type="text" 
                    className="form-input"
                    value={formData.rollNumber}
                    onChange={e => setFormData({ ...formData, rollNumber: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Enrolled Department</label>
                  <select 
                    className="form-select"
                    value={formData.department}
                    onChange={e => setFormData({ ...formData, department: e.target.value })}
                  >
                    {departments.map(d => (
                      <option key={d.id} value={d.name}>{d.name} ({d.code})</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Academic Year</label>
                  <select 
                    className="form-select"
                    value={formData.year}
                    onChange={e => setFormData({ ...formData, year: e.target.value })}
                  >
                    {ACADEMIC_YEARS.filter(y => y !== 'All Years').map(y => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div className="form-group">
              <label className="form-label">Contact Phone</label>
              <input 
                type="text" 
                className="form-input"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="profile-form-footer">
            <button type="submit" className="btn-save-profile">
              <Save size={16} />
              <span>Save Changes to Local Storage</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
