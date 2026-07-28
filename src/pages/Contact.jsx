import React, { useState } from 'react';
import API from '../Api';
import { FiSend } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: null, message: '' });

    const payload = new FormData();
    Object.entries(formData).forEach(([key, value]) => payload.append(key, value));

    API.post('/contact-messages/', payload)
      .then(() => {
        setStatus({ type: 'success', message: '' });
        setFormData({ name: '', email: '', message: '' });
      })
      .catch((error) => {
        const backendMessage =
          error.response?.data?.detail ||
          error.response?.data?.message ||
          error.response?.data?.error ||
          'The server could not process your message. Please try again in a moment.';

        console.error('Error sending message:', error);
        setStatus({ type: 'error', message: backendMessage });
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <section className="page">
      <p className="eyebrow">contact</p>
      <h1 className="section-title">Let's work together</h1>
      <p className="section-sub">
        Have a project in mind, or just want to say hi? Send a message below.
      </p>

      <div className="card" style={{ maxWidth: 560 }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="font-mono" style={{ color: 'var(--text-muted)' }}>Name</span>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="font-mono" style={{ color: 'var(--text-muted)' }}>Email</span>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="font-mono" style={{ color: 'var(--text-muted)' }}>Message</span>
            <textarea
              name="message"
              placeholder="What would you like to build?"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </label>

          <button type="submit" className="btn btn-primary" disabled={submitting} style={{ alignSelf: 'flex-start' }}>
            {submitting ? 'Sending…' : 'Send message'} <FiSend />
          </button>

          {status.type === 'success' && (
            <p style={{ color: 'var(--accent-2)', margin: 0 }}>Message sent — thanks for reaching out!</p>
          )}
          {status.type === 'error' && (
            <p style={{ color: 'var(--danger)', margin: 0 }}>{status.message}</p>
          )}
        </form>
      </div>

      <p style={{ marginTop: 32 }}>
        You can also reach me on{' '}
        <a href="https://x.com/donp__1" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <FaXTwitter /> @donp__1
        </a>
      </p>
    </section>
  );
};

const inputStyle = {
  background: 'var(--surface-alt)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-sm)',
  padding: '11px 14px',
  color: 'var(--text)',
  fontSize: '0.95rem',
};

export default Contact;
