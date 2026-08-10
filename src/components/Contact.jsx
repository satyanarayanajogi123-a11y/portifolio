import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email format';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message content is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 1000);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="section-subtitle">
          <Mail size={15} /> // 08. Get In Touch
        </div>
        <h2 className="section-title">Contact & Communication</h2>
        <p className="section-desc">
          Feel free to reach out directly for job opportunities, entry-level software developer hiring, or technical inquiries.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: '24px',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Direct Contact Info Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
            <div className="glass-card" style={{ padding: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    color: 'var(--primary-emerald)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Mail size={20} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <span className="mono-tag" style={{ fontSize: '0.75rem' }}>Email Address</span>
                  <a
                    href="mailto:satyanarayanajogi123@gmail.com"
                    style={{
                      display: 'block',
                      color: 'var(--text-main)',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      textDecoration: 'none',
                      marginTop: '2px',
                      wordBreak: 'break-all',
                    }}
                  >
                    satyanarayanajogi123@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'rgba(6, 182, 212, 0.1)',
                    color: 'var(--primary-cyan)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Phone size={20} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <span className="mono-tag" style={{ fontSize: '0.75rem' }}>Phone Number</span>
                  <a
                    href="tel:+919573508213"
                    style={{
                      display: 'block',
                      color: 'var(--text-main)',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      textDecoration: 'none',
                      marginTop: '2px',
                    }}
                  >
                    +91-9573508213
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'rgba(59, 130, 246, 0.1)',
                    color: 'var(--primary-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={20} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <span className="mono-tag" style={{ fontSize: '0.75rem' }}>Location</span>
                  <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '0.95rem', marginTop: '2px' }}>
                    Hyderabad, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={18} style={{ color: 'var(--primary-emerald)', flexShrink: 0 }} /> Send a Direct Message
            </h3>

            {submitted ? (
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: 'var(--radius-md)',
                  padding: '20px',
                  textAlign: 'center',
                }}
              >
                <CheckCircle2 size={36} style={{ color: 'var(--primary-emerald)', margin: '0 auto 10px' }} />
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>Message Sent Successfully!</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Thank you for reaching out. I will get back to your email shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="e.g., John Doe"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <div className="error-text"><AlertCircle size={12} /> {errors.name}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Your Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="e.g., recruiter@company.com"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <div className="error-text"><AlertCircle size={12} /> {errors.email}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    placeholder="e.g., Java Software Engineer Opportunity"
                    className="form-input"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                  {errors.subject && <div className="error-text"><AlertCircle size={12} /> {errors.subject}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Write your message here..."
                    className="form-textarea"
                    value={formData.message}
                    onChange={handleChange}
                  />
                  {errors.message && <div className="error-text"><AlertCircle size={12} /> {errors.message}</div>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '6px' }}
                >
                  {isSubmitting ? 'Sending Message...' : <><Send size={15} /> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
