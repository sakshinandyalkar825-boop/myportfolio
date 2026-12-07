import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, Check, Copy, Sparkles, MessageSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { contact } = portfolioData;

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleCopyEmail = (email) => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      alert('Please fill out all fields before sending.');
      return;
    }

    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
      setForm({ name: '', email: '', message: '' });

      setTimeout(() => setSent(false), 5000);
    }, 600);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-label">
          <Sparkles size={14} /> 04 — DIRECT CONNECT
        </div>

        <div className="section-header">
          <h2 className="section-title">
            Let's build <span>together.</span>
          </h2>
          <p className="section-subtitle">{contact.subheading}</p>
        </div>

        <div className="bento-contact-grid">
          {/* Left Contact Card */}
          <div className="bento-card contact-reach-card">
            <div className="reach-header">
              <MessageSquare size={24} className="reach-icon" />
              <div>
                <h3 className="reach-title">Direct Reach</h3>
                <p className="reach-subtitle">Fastest ways to start a conversation</p>
              </div>
            </div>

            <div className="reach-channels">
              {contact.methods.map((m) => (
                <div className="reach-item" key={m.name}>
                  <div className="reach-meta">
                    <span className="reach-label">{m.name}</span>
                    <span className="reach-value">{m.value}</span>
                  </div>

                  {m.isCopyable ? (
                    <button
                      className="btn-reach-action"
                      onClick={() => handleCopyEmail(m.value)}
                      title="Copy email"
                    >
                      {copied ? (
                        <>
                          <Check size={14} /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={14} /> Copy
                        </>
                      )}
                    </button>
                  ) : (
                    <a
                      href={m.action}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-reach-action"
                    >
                      Open ↗
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="reach-note">
              <span>⚡</span> Typical response time: Within 24 hours
            </div>
          </div>

          {/* Right Interactive Form */}
          <div className="bento-card contact-form-bento">
            <h3 className="form-bento-title">Send a Quick Message</h3>
            <p className="form-bento-sub">
              Fill out this quick inquiry and I'll get back to you promptly.
            </p>

            <form onSubmit={handleSubmit} className="bento-form">
              <div className="form-row-2">
                <div className="bento-input-group">
                  <label htmlFor="c-name">YOUR NAME</label>
                  <input
                    id="c-name"
                    type="text"
                    name="name"
                    className="bento-input"
                    placeholder="e.g. Rahul Sharma"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="bento-input-group">
                  <label htmlFor="c-email">EMAIL ADDRESS</label>
                  <input
                    id="c-email"
                    type="email"
                    name="email"
                    className="bento-input"
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="bento-input-group">
                <div className="message-header-row">
                  <label htmlFor="c-msg">PROJECT / OPPORTUNITY MESSAGE</label>
                  <span className="char-counter">{form.message.length} chars</span>
                </div>
                <textarea
                  id="c-msg"
                  name="message"
                  className="bento-input bento-textarea"
                  placeholder="Share details about the role, project requirements or idea..."
                  value={form.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-bento-send"
                disabled={submitting}
              >
                {submitting ? 'Transmitting...' : 'Send Message'} <Send size={16} />
              </button>

              {sent && (
                <div className="bento-success-msg">
                  <Check size={18} />
                  <span>Message delivered successfully! Thank you for connecting.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
