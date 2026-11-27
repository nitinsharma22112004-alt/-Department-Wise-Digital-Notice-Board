import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  GraduationCap, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  LogIn, 
  Check, 
  AlertCircle, 
  KeyRound, 
  Sparkles 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Login() {
  const [role, setRole] = useState('student'); // 'student' | 'admin'
  const [email, setEmail] = useState('student@campusnotice.com');
  const [password, setPassword] = useState('student123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  // Role toggle handler
  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setErrorMsg('');
    if (newRole === 'admin') {
      setEmail('admin@campusnotice.com');
      setPassword('admin123');
    } else {
      setEmail('student@campusnotice.com');
      setPassword('student123');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    setTimeout(() => {
      const result = login(email, password, role);
      setIsSubmitting(false);

      if (result.success) {
        showToast(`Welcome back, ${result.user.name}!`, 'success');
        const from = location.state?.from?.pathname;
        if (from) {
          navigate(from, { replace: true });
        } else {
          navigate(role === 'admin' ? '/admin/dashboard' : '/student/dashboard', { replace: true });
        }
      } else {
        setErrorMsg(result.message);
      }
    }, 400);
  };

  return (
    <div className="login-page-root">
      <div className="login-card-container">
        {/* Brand Header */}
        <div className="login-header-group">
          <div className="logo-icon-box mx-auto mb-2">
            <GraduationCap size={26} />
          </div>
          <h2 className="login-main-title">CampusNotice Portal</h2>
          <p className="login-subtitle">Sign in to access your customized academic dashboard</p>
        </div>

        {/* Role Toggle Selector */}
        <div className="login-role-tabs">
          <button
            type="button"
            className={`login-role-tab ${role === 'student' ? 'active' : ''}`}
            onClick={() => handleRoleChange('student')}
          >
            <GraduationCap size={16} />
            <span>Student Portal</span>
          </button>
          <button
            type="button"
            className={`login-role-tab ${role === 'admin' ? 'active' : ''}`}
            onClick={() => handleRoleChange('admin')}
          >
            <ShieldCheck size={16} />
            <span>Admin Portal</span>
          </button>
        </div>

        {/* Demo Credentials Quick-Filler Card */}
        <div className="demo-credentials-banner">
          <div className="demo-badge-row">
            <Sparkles size={14} color="#2563eb" />
            <span style={{ fontWeight: 700, fontSize: '0.75rem', color: 'var(--accent-blue)' }}>
              SIMULATED DEMO CREDENTIALS
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0.5rem' }}>
            Click below to auto-fill verified test credentials:
          </p>
          <div className="demo-btn-group">
            <button 
              type="button" 
              className={`demo-btn ${role === 'student' ? 'active' : ''}`}
              onClick={() => handleRoleChange('student')}
            >
              Fill Student (student@campusnotice.com / student123)
            </button>
            <button 
              type="button" 
              className={`demo-btn ${role === 'admin' ? 'active' : ''}`}
              onClick={() => handleRoleChange('admin')}
            >
              Fill Admin (admin@campusnotice.com / admin123)
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="login-error-alert">
            <AlertCircle size={16} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email"
              className="form-input"
              required
              placeholder="e.g. yourname@campusnotice.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="password-input-wrapper">
              <input 
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                required
                placeholder="Enter password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button 
                type="button" 
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="login-extra-row">
            <label className="remember-me-label">
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <a 
              href="#forgot" 
              className="forgot-password-link"
              onClick={(e) => {
                e.preventDefault();
                alert(`Demo Password Recovery: Use password "${role === 'admin' ? 'admin123' : 'student123'}"`);
              }}
            >
              Forgot password?
            </a>
          </div>

          <button 
            type="submit" 
            className="btn-login-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <LogIn size={16} />
                <span>Sign In as {role === 'admin' ? 'Administrator' : 'Student'}</span>
              </>
            )}
          </button>
        </form>

        <div className="login-footer-notice">
          <KeyRound size={14} />
          <span>Frontend Demonstration Mode &bull; Safe Local Storage State</span>
        </div>
      </div>
    </div>
  );
}
