import React from 'react';
import { Sparkles, GraduationCap, Code, Compass, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { experience } = portfolioData;

  const milestoneIcons = [
    <GraduationCap size={20} />,
    <Code size={20} />,
    <Compass size={20} />,
  ];

  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-label">
          <Sparkles size={14} /> 03 — JOURNEY & EDUCATION
        </div>

        <div className="section-header">
          <h2 className="section-title">
            The growth <span>trajectory.</span>
          </h2>
          <p className="section-subtitle">
            A milestone-driven breakdown of academic education, full-stack practical projects, and foundational engineering.
          </p>
        </div>

        {/* Milestone Cards Grid */}
        <div className="milestones-grid">
          {experience.map((item, idx) => (
            <div className="bento-card milestone-card" key={idx}>
              <div className="milestone-top">
                <div className="milestone-icon-box">
                  {milestoneIcons[idx % milestoneIcons.length]}
                </div>
                <div className="milestone-badges">
                  <span className="milestone-badge-pill">{item.badge}</span>
                  <span className="milestone-period-text">{item.period}</span>
                </div>
              </div>

              <h3 className="milestone-role">{item.role}</h3>
              <h4 className="milestone-inst">{item.institution}</h4>
              <p className="milestone-desc">{item.desc}</p>

              <div className="milestone-skills">
                {item.skills.map((sk) => (
                  <span className="milestone-skill-pill" key={sk}>
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
