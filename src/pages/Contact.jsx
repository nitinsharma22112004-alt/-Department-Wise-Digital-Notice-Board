import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Building2 
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function Contact() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rollNumber: '',
    department: 'Computer Science & Engineering',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Your inquiry has been logged with the Academic Support Desk.', 'success');
  };

  return (
    <div className="contact-page-root">
      <section className="page-header-banner">
        <div className="banner-container">
          <h1 className="banner-title">Contact & Helpdesk</h1>
          <p className="banner-desc">
            Need assistance with a departmental notice or have an academic inquiry? Reach out to our campus office.
          </p>
        </div>
      </section>

      <div className="contact-content-container">
        <div className="contact-grid">
          {/* Information Column */}
          <div className="contact-info-col">
            <h2 className="contact-col-title">Campus Administration Office</h2>
            <p className="contact-col-desc">
              For general circular inquiries, examination grievances, or departmental communications, contact us through the channels below.
            </p>

            <div className="contact-details-list">
              <div className="contact-card-box">
                <MapPin size={20} color="#2563eb" />
                <div>
                  <h4>Campus Location</h4>
                  <p>Central Administrative Block, Room 104, Tech Knowledge Campus</p>
                </div>
              </div>

              <div className="contact-card-box">
                <Phone size={20} color="#2563eb" />
                <div>
                  <h4>Telephone & Extension</h4>
                  <p>+1 (800) 244-8900 / Ext: 402 (Examination), 405 (Placements)</p>
                </div>
              </div>

              <div className="contact-card-box">
                <Mail size={20} color="#2563eb" />
                <div>
                  <h4>Official Email</h4>
                  <p>bulletin.support@campusnotice.edu</p>
                </div>
              </div>

              <div className="contact-card-box">
                <Clock size={20} color="#2563eb" />
                <div>
                  <h4>Office Hours</h4>
                  <p>Monday &ndash; Friday: 08:30 AM &ndash; 05:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact-form-col">
            <div className="form-wrapper-card">
              <h3 className="form-card-title">Submit a Student Inquiry</h3>
              <p className="form-card-subtitle">Fill in the form to direct your query to the appropriate dean.</p>

              {submitted ? (
                <div className="inquiry-success-box">
                  <CheckCircle2 size={40} color="#10b981" />
                  <h4>Inquiry Received</h4>
                  <p>Ticket #TKT-{Date.now().toString().slice(-5)} has been logged. An academic counselor will review your submission shortly.</p>
                  <button 
                    className="btn-hero-primary mt-3"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        rollNumber: '',
                        department: 'Computer Science & Engineering',
                        subject: '',
                        message: ''
                      });
                    }}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="student-contact-form">
                  <div className="form-grid-two">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input 
                        type="text" 
                        required
                        className="form-input"
                        placeholder="e.g. Aarav Sharma"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">College Email *</label>
                      <input 
                        type="email" 
                        required
                        className="form-input"
                        placeholder="e.g. student@campusnotice.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-grid-two">
                    <div className="form-group">
                      <label className="form-label">Roll Number</label>
                      <input 
                        type="text" 
                        className="form-input"
                        placeholder="e.g. 23CS1084"
                        value={formData.rollNumber}
                        onChange={e => setFormData({ ...formData, rollNumber: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Department *</label>
                      <select 
                        className="form-select"
                        value={formData.department}
                        onChange={e => setFormData({ ...formData, department: e.target.value })}
                      >
                        <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                        <option value="Information Technology">Information Technology</option>
                        <option value="Electronics & Communication Engineering">Electronics & Communication</option>
                        <option value="Mechanical Engineering">Mechanical Engineering</option>
                        <option value="Civil Engineering">Civil Engineering</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Subject *</label>
                    <input 
                      type="text" 
                      required
                      className="form-input"
                      placeholder="e.g. Question regarding CAT-2 seating arrangement"
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Message Details *</label>
                    <textarea 
                      required
                      className="form-textarea"
                      rows={4}
                      placeholder="Explain your inquiry in detail..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn-hero-primary full-width">
                    <Send size={15} />
                    <span>Send Message to Academic Desk</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
