import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Clock,
  MapPin,
  Sparkles,
  CheckCircle,
  FileText,
  Github,
  Linkedin,
  Radio,
  Award
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import DeveloperShowcaseCard from './DeveloperShowcaseCard';

export default function Hero({ onOpenResume }) {
  const { personal, stats } = portfolioData;

  // Live IST Clock
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTimeStr(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-bento-section" id="home">
      {/* Background Aurora Ambient Lights */}
      <div className="aurora-glow-1"></div>
      <div className="aurora-glow-2"></div>
      <div className="aurora-glow-3"></div>

      <div className="container">
        {/* The Bento Grid Container */}
        <div className="bento-hero-grid">
          {/* 1. Main Bio Bento Card */}
          <div className="bento-card bento-hero-main">
            {/* Executive Status Badge */}
            <div className="bento-tag">
              <span className="pulse-dot"></span>
              <span>Available for Full-Time Roles & Tech Internships</span>
            </div>

            <h1 className="bento-hero-title">
              Hi, I'm <span className="hero-name-highlight">Sakshi Nandyalkar</span>
            </h1>

            <div className="hero-subtitle-bar">
              <span className="hero-role-title">Full Stack Web Developer & MCA Scholar</span>
            </div>

            <p className="bento-hero-text">
              Master of Computer Applications student passionate about engineering robust, responsive, and performance-driven web applications. Skilled in building dynamic frontends with React.js, clean RESTful architectures, and scalable database systems.
            </p>

            {/* Structured Skill Focus Badges */}
            <div className="hero-core-competencies">
              <div className="competency-badge">
                <span className="comp-dot cyan"></span>
                <span>React.js & JavaScript (ES6+)</span>
              </div>
              <div className="competency-badge">
                <span className="comp-dot indigo"></span>
                <span>Java & REST APIs</span>
              </div>
              <div className="competency-badge">
                <span className="comp-dot emerald"></span>
                <span>SQL & Relational DBs</span>
              </div>
              <div className="competency-badge">
                <span className="comp-dot amber"></span>
                <span>Modern Responsive UI/UX</span>
              </div>
            </div>

            {/* Hero Executive Actions */}
            <div className="bento-hero-actions">
              <a href="#projects" className="btn-bento-primary">
                <span>Explore Projects</span>
                <ArrowRight size={16} />
              </a>

              {onOpenResume && (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="btn-bento-resume"
                  title="View Sakshi's Resume PDF"
                >
                  <FileText size={16} />
                  <span>Resume (PDF)</span>
                </button>
              )}

              <a href="#contact" className="btn-bento-secondary">
                <span>Contact Me</span>
              </a>

              {/* Social Links Dock */}
              <div className="hero-social-dock">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link github"
                  title="GitHub Profile"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link linkedin"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* 2. Interactive Web Developer Showcase Card */}
          <div className="bento-card bento-hero-terminal">
            <DeveloperShowcaseCard />
          </div>

          {/* 3. Live Status & Local Time Card */}
          <div className="bento-card bento-status-card">
            <div className="status-header">
              <div className="status-badge-live">
                <Radio size={13} className="radio-pulse-icon" />
                <span>Live in Maharashtra</span>
              </div>
              <span className="status-loc">
                <MapPin size={14} /> {personal.location}
              </span>
            </div>

            <div className="status-clock-box">
              <div className="clock-icon-wrapper">
                <Clock size={20} className="clock-icon" />
              </div>
              <div className="clock-info">
                <span className="clock-text">{timeStr || '12:00:00 PM'}</span>
                <span className="clock-label">Indian Standard Time (IST)</span>
              </div>
            </div>

            <div className="status-footer">
              <CheckCircle size={15} color="var(--success-color)" />
              <span>MCA Scholar • Open for Roles & Internships</span>
            </div>
          </div>

          {/* 4. Quick Metrics Bento Card */}
          <div className="bento-card bento-stats-card">
            <div className="bento-metrics-grid">
              {stats.map((st, idx) => (
                <div className="bento-metric-item" key={idx}>
                  <div className="bento-metric-val text-gradient">{st.value}</div>
                  <div className="bento-metric-label">{st.label}</div>
                  <div className="bento-metric-sub">{st.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
