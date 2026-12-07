import React from 'react';
import {
  Sparkles,
  Award,
  CheckCircle2,
  GraduationCap,
  Send,
  Linkedin,
  Github,
  MapPin,
  Code2,
  FileText,
  Briefcase,
  Zap,
  Star
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function DeveloperShowcaseCard() {
  const { personal } = portfolioData;

  return (
    <div className="circle-profile-hero-card">
      {/* Background Subtle Ambient Glow */}
      <div className="circle-card-ambient-glow"></div>
      <div className="card-top-accent-line"></div>

      <div className="circle-card-inner">
        {/* Top Header with Status Ribbon */}
        <div className="card-status-ribbon">
          <span className="csr-badge">
            <span className="csr-dot"></span>
            <span>Open for Roles & Internships</span>
          </span>
          <span className="csr-location">
            <MapPin size={13} className="loc-pin-icon" />
            <span>Maharashtra, India</span>
          </span>
        </div>

        {/* Clean, Unobstructed Professional Photo Frame */}
        <div className="profile-photo-wrapper">
          <div className="profile-photo-frame">
            <img
              src="/sakshi-profile.png"
              alt={personal.name}
              className="profile-photo-img"
            />
          </div>
          {/* Subtle Online Status Dot at bottom corner of frame */}
          <div className="profile-live-indicator" title="Active & Available">
            <span className="pli-dot"></span>
          </div>
        </div>

        {/* Profile Identity Details */}
        <div className="circle-profile-info">
          <div className="cpi-name-row">
            <h3 className="circle-profile-name">{personal.name}</h3>
            <span className="verified-seal" title="Verified Developer Profile">
              <CheckCircle2 size={18} className="verified-check-icon" />
            </span>
          </div>
          <div className="profile-role-pill">
            <Zap size={13} className="role-zap-icon" />
            <span>Full Stack Developer & MCA Scholar</span>
          </div>
        </div>

        {/* Tech Stack Spotlight Chips */}
        <div className="profile-stack-chips">
          <span className="stack-chip">React.js</span>
          <span className="stack-chip">JavaScript</span>
          <span className="stack-chip">Java</span>
          <span className="stack-chip">MySQL</span>
          <span className="stack-chip">REST APIs</span>
        </div>

        {/* High-Impact Stat & Credential Cards */}
        <div className="circle-stat-cards">
          <div className="circle-stat-item scholar">
            <div className="csi-icon mca">
              <GraduationCap size={20} />
            </div>
            <div className="csi-content">
              <span className="csi-label">Master's Degree</span>
              <span className="csi-title">MCA Scholar</span>
              <span className="csi-sub">D.Y. Patil University</span>
            </div>
          </div>

          <div className="circle-stat-item merit">
            <div className="csi-icon bca">
              <Award size={20} />
            </div>
            <div className="csi-content">
              <span className="csi-label">Bachelor's Merit</span>
              <span className="csi-title">8.87 CGPA</span>
              <span className="csi-sub">Graduation Distinction</span>
            </div>
          </div>
        </div>

        {/* Quick Connect & Social Actions */}
        <div className="circle-actions-row">
          <a href="#contact" className="btn-circle-contact">
            <Send size={15} />
            <span>Get In Touch</span>
          </a>

          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-circle-icon-action linkedin"
            title="Connect on LinkedIn"
          >
            <Linkedin size={17} />
          </a>

          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-circle-icon-action github"
            title="Explore GitHub Projects"
          >
            <Github size={17} />
          </a>
        </div>
      </div>
    </div>
  );
}


