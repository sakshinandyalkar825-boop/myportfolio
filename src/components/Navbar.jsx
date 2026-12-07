import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, ArrowUpRight, Send, Type, Palette } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ theme, toggleTheme, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const isManualScrolling = React.useRef(false);

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
    
    const handleScroll = () => {
      if (isManualScrolling.current) return;

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // 1. If at the very top (within first 180px), highlight Home
      if (scrollY < 180) {
        setActiveSection('home');
        return;
      }

      // 2. If scrolled near the bottom, highlight Contact
      if (windowHeight + scrollY >= document.body.offsetHeight - 80) {
        setActiveSection('contact');
        return;
      }

      // 3. Find which section occupies the viewport's middle/center trigger line
      const triggerPoint = scrollY + windowHeight * 0.35;
      let current = 'home';

      for (let i = 0; i < sections.length; i++) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (triggerPoint >= top && triggerPoint < top + height) {
            current = sections[i];
            break;
          }
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const { personal } = portfolioData;

  const handleLinkClick = (id, href, e) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(id);
    isManualScrolling.current = true;

    const targetEl = document.getElementById(id);
    if (targetEl) {
      const navHeight = 75;
      const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: id === 'home' ? 0 : targetPosition,
        behavior: 'smooth',
      });
    }

    setTimeout(() => {
      isManualScrolling.current = false;
      setActiveSection(id);
    }, 850);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand Logo */}
        <a 
          href="#home" 
          className="brand"
          onClick={(e) => handleLinkClick('home', '#home', e)}
        >
          <div className="brand-icon">{personal.initial}</div>
          <span>
            {personal.shortName}
            <span className="blue-dot">.</span>
          </span>
        </a>

        {/* Navigation Links with Immediate Active Highlighting on Click */}
        <nav className={`nav-links ${mobileOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link ${activeSection === link.id ? 'nav-link-active' : ''}`}
              onClick={(e) => handleLinkClick(link.id, link.href, e)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="nav-actions">
          {/* Theme Toggle Button */}
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Resume link trigger button */}
          <button
            onClick={onOpenResume}
            className="btn-resume"
            title="View Sakshi's Resume (PDF)"
          >
            Resume <ArrowUpRight size={14} />
          </button>

          {/* Connect button */}
          <a href="#contact" className="btn-connect">
            Connect <Send size={13} />
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
