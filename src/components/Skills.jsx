import React from 'react';
import { Layout, Terminal, Database, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;

  const categoryIcons = {
    'Frontend Engineering': <Layout size={20} color="var(--accent-primary)" />,
    'Backend & Systems': <Terminal size={20} color="var(--accent-primary)" />,
    'Databases & Architecture': <Database size={20} color="var(--accent-primary)" />,
  };

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-label">
          <Sparkles size={14} /> {skills.sectionLabel || '01 — TECHNICAL ARSENAL'}
        </div>

        <div className="section-header">
          <h2 className="section-title">
            Engineered with <span>modern tools.</span>
          </h2>
          <p className="section-subtitle">{skills.subheading}</p>
        </div>

        <div className="skills-grid">
          {skills.categories?.map((category) => (
            <div className="skill-category-card" key={category.name}>
              <h3 className="category-title">
                {categoryIcons[category.name] || <Terminal size={20} />}
                {category.name}
              </h3>

              <div className="skill-items">
                {category.items?.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <div className="skill-item-header">
                      <div className="skill-meta-left">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-tag">{skill.tag}</span>
                      </div>
                      <span className="skill-percentage-badge">{skill.level}%</span>
                    </div>

                    <div className="progress-bar-bg">
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      >
                        <span className="progress-bar-glow-tip"></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
