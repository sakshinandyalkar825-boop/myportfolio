import React from 'react';
import {
  Sparkles,
  BookOpen,
  GraduationCap,
  Award,
  Code2,
  Layout,
  Database,
  Zap,
  Rocket,
  Layers,
  Terminal,
  CheckCircle2,
  ArrowRight,
  UserCheck,
  Compass,
  Laptop
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Dynamic icon helper
const renderIcon = (iconName, size = 18, className = '') => {
  switch (iconName) {
    case 'GraduationCap':
      return <GraduationCap size={size} className={className} />;
    case 'Award':
      return <Award size={size} className={className} />;
    case 'Code2':
      return <Code2 size={size} className={className} />;
    case 'Sparkles':
      return <Sparkles size={size} className={className} />;
    case 'Layout':
      return <Layout size={size} className={className} />;
    case 'Database':
      return <Database size={size} className={className} />;
    case 'Zap':
      return <Zap size={size} className={className} />;
    case 'Rocket':
      return <Rocket size={size} className={className} />;
    case 'Layers':
      return <Layers size={size} className={className} />;
    case 'Terminal':
      return <Terminal size={size} className={className} />;
    case 'Laptop':
      return <Laptop size={size} className={className} />;
    default:
      return <Sparkles size={size} className={className} />;
  }
};

export default function About() {
  const { bentoAbout, personal } = portfolioData;

  return (
    <section className="section about-section" id="about">
      <div className="container">
        {/* Section Header */}
        <div className="section-label">
          <Sparkles size={14} /> 00 — ABOUT SAKSHI
        </div>

        <div className="section-header">
          <h2 className="section-title">
            Passionate Scholar. <span>Dedicated Web Engineer.</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive look into my academic journey in MCA, core web development pillars, and engineering approach.
          </p>
        </div>

        {/* Bento About Grid */}
        <div className="bento-about-grid">
          {/* 1. Main Story Card (Spans 2 rows on left) */}
          <div className="bento-card bento-about-story">
            <div className="bento-card-glow-bg"></div>
            
            <div className="bento-card-top">
              <div className="about-card-badge">
                <BookOpen size={15} /> {bentoAbout.story.badge}
              </div>
              <span className="live-status-pill">
                <span className="live-pulse-dot"></span> Available for Web Dev Roles
              </span>
            </div>

            <div className="about-story-body">
              <h3 className="bento-card-title story-heading">
                {bentoAbout.story.title}
              </h3>
              <p className="story-subtitle-callout">
                {bentoAbout.story.subtitle}
              </p>
              <p className="bento-card-text">
                {bentoAbout.story.text}
              </p>
            </div>

            {/* Interactive 4 Highlight Stat Cards */}
            <div className="about-highlights-grid">
              {bentoAbout.story.highlights.map((item, idx) => (
                <div className="about-highlight-card" key={idx}>
                  <div className="highlight-icon-box">
                    {renderIcon(item.icon, 20)}
                  </div>
                  <div className="highlight-info">
                    <span className="highlight-label">{item.label}</span>
                    <span className="highlight-sub">{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Story Card Footer / CTA */}
            <div className="story-card-footer">
              <a href="#projects" className="about-cta-link">
                <span>View Web Projects</span>
                <ArrowRight size={15} className="cta-arrow" />
              </a>
              <a href="#contact" className="about-secondary-link">
                <span>Let's Connect</span>
              </a>
            </div>
          </div>

          {/* 2. Core Pillars Card (Top Right) */}
          <div className="bento-card bento-about-pillars">
            <div className="bento-card-glow-bg"></div>
            <div className="bento-card-top">
              <div className="about-card-badge">
                <Layers size={15} /> Core Engineering Pillars
              </div>
              <span className="badge-micro">4 Key Focus Areas</span>
            </div>

            <h3 className="bento-card-subheading">What I Bring to the Table</h3>

            <div className="pillars-list">
              {bentoAbout.pillars.map((pillar, idx) => (
                <div className="pillar-item-card" key={idx}>
                  <div className="pillar-icon-box">
                    {renderIcon(pillar.icon, 18)}
                  </div>
                  <div className="pillar-content">
                    <div className="pillar-header-row">
                      <h4 className="pillar-title">{pillar.title}</h4>
                      <span className="pillar-tag">{pillar.tag}</span>
                    </div>
                    <p className="pillar-desc">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Academic & Profile Specs Matrix (Bottom Right) */}
          <div className="bento-card bento-about-specs">
            <div className="bento-card-glow-bg"></div>
            <div className="bento-card-top">
              <div className="about-card-badge">
                <Terminal size={15} /> Academic & Profile Specs
              </div>
              <span className="badge-micro">Overview</span>
            </div>

            <div className="specs-modern-list">
              {bentoAbout.quickSpecs.map((spec, idx) => (
                <div className="spec-modern-item" key={idx}>
                  <div className="spec-label-group">
                    <span className="spec-bullet"></span>
                    <span className="spec-modern-label">{spec.label}</span>
                  </div>
                  <div className="spec-val-group">
                    <span className="spec-modern-val">{spec.value}</span>
                    {spec.tag && <span className="spec-tag-pill">{spec.tag}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

