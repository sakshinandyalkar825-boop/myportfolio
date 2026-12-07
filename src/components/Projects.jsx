import React, { useState } from 'react';
import { ArrowUpRight, Github, Sparkles, Filter, Check, Globe, Code2, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects, projectCategories } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.categoryKey === activeCategory);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-label">
          <Sparkles size={14} /> 02 — WORK & PROJECTS
        </div>

        <div className="section-header">
          <h2 className="section-title">
            Crafted with <span>precision & code.</span>
          </h2>
          <p className="section-subtitle">
            Explore selected production, full-stack, and interface engineering projects.
          </p>
        </div>

        {/* Interactive Filter Pills */}
        <div className="project-filter-bar">
          <div className="filter-label">
            <Filter size={15} /> Filter by category:
          </div>
          <div className="filter-pills">
            {projectCategories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-pill-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
                {activeCategory === cat.id && <Check size={14} />}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((proj) => (
            <div className={`bento-card project-card-modern project-accent-${proj.categoryKey}`} key={proj.no}>
              {/* Simulated Browser Chrome Bar */}
              <div className="project-browser-bar">
                <div className="browser-dots">
                  <span className="b-dot b-dot-red"></span>
                  <span className="b-dot b-dot-yellow"></span>
                  <span className="b-dot b-dot-green"></span>
                </div>
                <div className="browser-address">
                  <Globe size={11} className="browser-globe" />
                  <span>sakshi.dev/projects/{proj.id}</span>
                </div>
                <span className="project-number-badge">#{proj.no}</span>
              </div>

              <div className="project-card-inner">
                <div className="project-card-header">
                  <span className="project-category-badge">{proj.categoryName}</span>
                </div>

                <h3 className="project-card-title">{proj.title}</h3>
                <p className="project-card-desc">{proj.description}</p>

                {/* Highlights */}
                <div className="project-highlights-box">
                  {proj.highlights?.map((hl, idx) => (
                    <div className="proj-hl-item" key={idx}>
                      <span className="hl-bullet">▹</span>
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Chips */}
                <div className="project-tech-chips">
                  {proj.tech.map((t) => (
                    <span className="tech-chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="project-card-actions">
                  <a
                    href={proj.demo}
                    className="btn-project-preview"
                    onClick={(e) => {
                      if (proj.demo === '#') {
                        e.preventDefault();
                        alert(`Interactive Preview for: "${proj.title}"\nBuilt with: ${proj.tech.join(', ')}`);
                      }
                    }}
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight size={15} />
                  </a>

                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-project-code"
                  >
                    <Github size={15} />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
