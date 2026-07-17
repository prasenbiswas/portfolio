import { useState, useEffect, useRef } from 'react';
import { Code, Mail, Github, Linkedin, Server, Database, Globe, ExternalLink, Menu, X, ArrowUpRight } from 'lucide-react';
import './App.css';

const SECTIONS = ['about', 'skills', 'projects', 'certifications', 'contact'];
const CAREER_START = new Date(2022, 6, 4); // July 4, 2022

function getYearsOfExperience(startDate = CAREER_START, now = new Date()) {
  let years = now.getFullYear() - startDate.getFullYear();
  const anniversaryPassed =
    now.getMonth() > startDate.getMonth() ||
    (now.getMonth() === startDate.getMonth() && now.getDate() >= startDate.getDate());

  if (!anniversaryPassed) {
    years -= 1;
  }

  return Math.max(0, years);
}

function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const observerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(max > 0 ? (y / max) * 100 : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const sectionEls = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.45, 0.6], rootMargin: '-20% 0px -45% 0px' }
    );

    sectionEls.forEach((el) => observerRef.current.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const skillGroups = [
    {
      title: 'Backend',
      icon: Server,
      items: ['C#', 'ASP.NET Core', 'ASP.NET Core MVC', 'Entity Framework Core', 'LINQ', 'Dapper', 'SignalR']
    },
    {
      title: 'Frontend',
      icon: Globe,
      items: ['JavaScript', 'Blazor', 'React', 'jQuery', 'HTML', 'CSS', 'Bootstrap']
    },
    {
      title: 'Database',
      icon: Database,
      items: ['SQL Server', 'T-SQL']
    },
    {
      title: 'Tools & DevOps',
      icon: Code,
      items: ['Git', 'Azure DevOps', 'Azure Key Vault', 'Azure App Services', 'RESTful APIs', 'Clean Architecture', 'N-Layer Architecture', 'JWT', 'OAuth', 'Identity', 'AutoMapper', 'Swagger', 'Postman', 'Agile/Scrum']
    }
  ];

  const projects = [
    {
      title: 'ShipLink',
      tech: 'ASP.NET Core · MVC · SQL Server · Google Maps',
      description: 'Logistics and order management for parcel transportation across multiple locations — with live tracking, route visualization, and warehouse-to-delivery workflows.',
      highlights: [
        'Pickup & delivery order management',
        'Live Google Maps location tracking',
        'Admin-managed address-based locations',
        'Driver-controlled delivery priority'
      ]
    },
    {
      title: 'Leisure Tides',
      tech: 'Blazor · .NET 8 · JWT · Dapper · Azure',
      description: 'Authentication-first coastal platform with Google Maps tide data, location notifications, and secrets secured through Azure Key Vault.',
      highlights: [
        'JWT + Identity authentication',
        'Google Maps integration',
        'Azure Key Vault security',
        'Location-based services'
      ],
      url: 'https://leisuretides.com/'
    },
    {
      title: 'Speaker',
      tech: 'ASP.NET Core · MVC · Identity · SQL Server',
      description: 'Event management app with role-based access for hosts, speakers, and users — plus SMTP invites, booking UI, and rich text editing.',
      highlights: [
        'Role-based access control',
        'SMTP email invitations',
        'Server-side pagination',
        'Quill editor integration'
      ]
    },
    {
      title: 'SMEDA',
      tech: 'Blazor · Dapper · SQL Server · Stored Procedures',
      description: 'Government booking system for Oman public space promotions, helping private companies reserve spaces and simplify workflows.',
      highlights: [
        'Government booking platform',
        'Public space management',
        'Training program support',
        'Handicraft workflow tools'
      ]
    }
  ];

  const certifications = [
    {
      title: 'Claude Certified Architect - Foundations',
      shortTitle: 'Claude Architect · Foundations',
      issuer: 'Anthropic',
      url: 'https://www.credly.com/badges/cbbbe688-35d3-4e09-b6a8-34f199f278b7/public_url'
    },
    {
      title: 'Microsoft Certified: Azure Developer Associate',
      shortTitle: 'Azure Developer Associate',
      issuer: 'Microsoft',
      url: 'https://learn.microsoft.com/api/credentials/share/en-us/PrasenBiswas-7273/19FEBFC941B1A284?sharingId=5EB98D8CF06E58B3'
    },
    {
      title: 'Microsoft Certified: Azure AI Engineer Associate',
      shortTitle: 'Azure AI Engineer Associate',
      issuer: 'Microsoft',
      url: 'https://learn.microsoft.com/api/credentials/share/en-us/PrasenBiswas-7273/3965AD2E36F42BA1?sharingId=5EB98D8CF06E58B3'
    },
    {
      title: 'Microsoft 365 Certified: Copilot and Agent Administration Fundamentals',
      shortTitle: 'Copilot & Agent Administration',
      issuer: 'Microsoft',
      url: 'https://learn.microsoft.com/api/credentials/share/en-us/PrasenBiswas-7273/981EE84D8CFA4974?sharingId=5EB98D8CF06E58B3'
    }
  ];

  const yearsExperience = getYearsOfExperience();

  const stats = [
    { value: `${yearsExperience}+`, label: 'Years experience' },
    { value: String(projects.length).padStart(2, '0'), label: 'Shipped projects' },
    { value: String(certifications.length).padStart(2, '0'), label: 'Certifications' }
  ];

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      <nav className={`nav ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <div className="nav-container">
          <div className="nav-content">
            <button type="button" className="nav-brand" onClick={() => scrollToSection('about')}>
              <span className="brand-mark">PB</span>
              <span className="brand-text">Prasen Biswas</span>
            </button>

            <div className="nav-links">
              {SECTIONS.map((section) => (
                <button
                  key={section}
                  type="button"
                  onClick={() => scrollToSection(section)}
                  className={`nav-link ${activeSection === section ? 'active' : ''}`}
                >
                  {section}
                </button>
              ))}
            </div>

            <div className="nav-actions">
              <a href="#contact" className="hire-btn" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>
                Hire Me
              </a>
              <button
                type="button"
                className="menu-toggle"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
          {SECTIONS.map((section, index) => (
            <button
              key={section}
              type="button"
              className={`mobile-link ${activeSection === section ? 'active' : ''}`}
              style={{ '--i': index }}
              onClick={() => scrollToSection(section)}
            >
              <span className="mobile-link-num">{String(index + 1).padStart(2, '0')}</span>
              <span>{section}</span>
            </button>
          ))}
        </div>
      </nav>

      <section id="about" className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-text">
              <div className="reveal">
                <span className="welcome-badge">
                  <span className="status-dot" aria-hidden="true" />
                  Available for work
                </span>
              </div>
              <h1 className="hero-title reveal delay-100">
                Prasen Biswas
                <span className="hero-role">Full Stack .NET Developer</span>
              </h1>
              <p className="hero-subtitle reveal delay-200">
                {yearsExperience}+ years building production .NET systems with C#, ASP.NET Core, Blazor, and SQL Server.
                Microsoft-certified in Azure Development and Azure AI Engineering, plus Claude Certified Architect
                and Microsoft 365 Copilot &amp; Agent Administration — ready to ship secure, cloud-ready products.
              </p>
              <div className="hero-buttons reveal delay-300">
                <a href="#contact" className="btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>
                  Get In Touch
                  <ArrowUpRight size={16} />
                </a>
                <a href="#projects" className="btn-secondary" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>
                  View Projects
                </a>
              </div>
              <div className="social-links reveal delay-400">
                <a href="https://github.com/prasenbiswas" className="social-icon" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                  <Github size={18} />
                </a>
                <a href="https://linkedin.com/in/prasen-biswas" className="social-icon" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                  <Linkedin size={18} />
                </a>
                <a href="mailto:prasenbiswas25@gmail.com" className="social-icon" aria-label="Email">
                  <Mail size={18} />
                </a>
              </div>

              <div className="hero-stats reveal delay-400">
                {stats.map((stat) => (
                  <div key={stat.label} className="hero-stat">
                    <span className="hero-stat-value">{stat.value}</span>
                    <span className="hero-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-visual reveal delay-200">
              <div className="credential-panel">
                <div className="credential-panel-top">
                  <div>
                    <p className="credential-kicker">Verified credentials</p>
                    <h2 className="credential-heading">Certifications</h2>
                  </div>
                  <span className="credential-count">
                    {String(certifications.length).padStart(2, '0')}
                  </span>
                </div>

                <ul className="credential-list">
                  {certifications.map((cert, index) => (
                    <li key={cert.url} style={{ '--i': index }}>
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="credential-row"
                      >
                        <span className="credential-index">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="credential-meta">
                          <span className="credential-issuer">{cert.issuer}</span>
                          <span className="credential-name">{cert.shortTitle}</span>
                        </span>
                        <span className="credential-action" aria-hidden="true">
                          <ExternalLink size={15} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="credential-footer-link"
                  onClick={() => scrollToSection('certifications')}
                >
                  Open full credential list
                  <span aria-hidden="true">↓</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills-section">
        <div className="container">
          <div className="section-intro" data-reveal>
            <p className="section-kicker">Capabilities</p>
            <h2 className="section-display">Technical stack</h2>
            <p className="section-lede">
              Tools and frameworks I use to ship enterprise web applications end to end.
            </p>
          </div>

          <div className="skills-ledger">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="skill-block"
                  data-reveal
                  style={{ '--i': index }}
                >
                  <div className="skill-block-head">
                    <span className="skill-block-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="skill-block-label">
                      <span className="skill-icon-wrap">
                        <Icon size={16} strokeWidth={2} />
                      </span>
                      <h3>{group.title}</h3>
                    </div>
                  </div>
                  <div className="skill-chips">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-chip">{skill}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="projects" className="projects-section">
        <div className="container">
          <div className="section-intro section-intro-light" data-reveal>
            <p className="section-kicker">Selected work</p>
            <h2 className="section-display">Featured projects</h2>
            <p className="section-lede">
              Full-stack products across logistics, government, events, and coastal platforms.
            </p>
          </div>

          <div className="projects-ledger">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="project-block"
                data-reveal
                style={{ '--i': index }}
              >
                <div className="project-block-index">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="project-block-body">
                  <div className="project-block-top">
                    <h3 className="project-block-title">{project.title}</h3>
                    <p className="project-block-tech">{project.tech}</p>
                  </div>
                  <p className="project-block-desc">{project.description}</p>
                  <ul className="project-block-highlights">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-block-link"
                    >
                      Visit live site
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="certifications-section">
        <div className="container">
          <div className="section-intro" data-reveal>
            <p className="section-kicker">Proof of skill</p>
            <h2 className="section-display">Credentials that back the work</h2>
            <p className="section-lede">
              Cloud, AI, and modern platform certifications — each link opens the official verification page.
            </p>
          </div>

          <div className="certs-ledger">
            {certifications.map((cert, index) => (
              <a
                key={cert.url}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="certs-ledger-row"
                data-reveal
                style={{ '--i': index }}
              >
                <span className="certs-ledger-num">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="certs-ledger-body">
                  <span className="certs-ledger-issuer">{cert.issuer}</span>
                  <h3 className="certs-ledger-name">{cert.title}</h3>
                </div>
                <span className="certs-ledger-verify">
                  Verify
                  <ArrowUpRight size={15} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-panel" data-reveal>
            <div className="contact-copy">
              <p className="section-kicker">Next step</p>
              <h2 className="section-display section-display-light">Let’s build something solid</h2>
              <p className="section-lede section-lede-light">
                Open to freelance projects and full-time roles. Reach out and I’ll get back quickly.
              </p>
              <a href="mailto:prasenbiswas25@gmail.com" className="btn-primary btn-coral">
                Start a Conversation
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="contact-links">
              <a href="mailto:prasenbiswas25@gmail.com" className="contact-row">
                <span className="contact-row-label">Email</span>
                <span className="contact-row-value">prasenbiswas25@gmail.com</span>
                <ArrowUpRight size={15} />
              </a>
              <a href="https://github.com/prasenbiswas" className="contact-row" target="_blank" rel="noopener noreferrer">
                <span className="contact-row-label">GitHub</span>
                <span className="contact-row-value">github.com/prasenbiswas</span>
                <ArrowUpRight size={15} />
              </a>
              <a href="https://linkedin.com/in/prasen-biswas" className="contact-row" target="_blank" rel="noopener noreferrer">
                <span className="contact-row-label">LinkedIn</span>
                <span className="contact-row-value">linkedin.com/in/prasen-biswas</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <span className="footer-brand">Prasen Biswas</span>
          <p>Full Stack .NET Developer · © {new Date().getFullYear()}</p>
          <button type="button" className="footer-top" onClick={() => scrollToSection('about')}>
            Back to top
            <ArrowUpRight size={14} />
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
