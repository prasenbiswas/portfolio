import React, { useState, useEffect } from 'react';
import { Code, Mail, Github, Linkedin, Server, Database, Globe, ChevronDown, ExternalLink } from 'lucide-react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    backend: ['C#', 'ASP.NET Core', 'ASP.NET Core MVC', 'Entity Framework Core', 'LINQ', 'Dapper', 'SignalR'],
    frontend: ['JavaScript', 'Blazor', 'React', 'jQuery', 'HTML', 'CSS', 'Bootstrap'],
    database: ['SQL Server', 'T-SQL'],
    tools: ['Git', 'Azure DevOps', 'Azure Key Vault', 'Azure App Services', 'RESTful APIs', 'Clean Architecture', 'N-Layer Architecture', 'JWT', 'OAuth', 'Identity', 'AutoMapper', 'Swagger', 'Postman', 'Agile/Scrum']
  };

  const projects = [
    {
      title: 'ShipLink',
      tech: 'Dot Net Core • MVC • AutoMapper • Identity • JS • jQuery  • SQL Server • Google Maps API',
      description: 'Built a logistics and order management system for parcel transportation between multiple locations. The platform supports real-time order tracking, route visualization on Google Maps, and warehouse-to-delivery workflow management.',
      highlights: [
        'Order Management System for pickup & delivery parcels',
        'Live pickup and delivery location tracking on Google Maps',
        'Admin-managed pickup & drop locations via address-based input',
        'Driver-controlled delivery priority (first/last delivery selection)'
      ],
      color: 'blue'
    },
    {
      title: 'Leisure Tides',
      tech: 'Blazor • .NET Core 8 • JWT • SQL Server • Dapper • AutoMapper',
      description: 'Implemented robust authentication using JWT and ASP.NET Core Identity. Integrated Google Maps API to display tide information and location-based notifications.',
      highlights: ['JWT Authentication', 'Google Maps Integration', 'Azure Key Vault Security', 'Location-based Services'],
      color: 'purple',
      Url: 'https://leisuretides.com/'
    },
    {
      title: 'Speaker',
      tech: 'Dot Net Core • MVC • AutoMapper • Identity • JS • SQL Server',
      description: 'Developed an Event Management Web Application with role-based access for Hosts, Speakers, and Users. Implemented automated email invitations via SMTP, responsive Booking UI, and ER Code for database interactions.',
      highlights: ['Role-based Access Control', 'SMTP Email Integration', 'Server-side Pagination', 'Quill Editor for Text Editing'],
      color: 'emerald'
    },
    {
      title: 'SMEDA',
      tech: 'Blazor • .NET Core • Dapper • SQL Server • Stored Procedures',
      description: 'Created a booking system for the Oman Government to manage public space promotions. Allowed private companies to book spaces, simplifying workflows and improving efficiency.',
      highlights: ['Government System', 'Booking Management', 'Training Programs', 'Handicraft-related Work Support'],
      color: 'blue',
    }
  ];

  const scrollToSection = (section) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-content">
            <div className="nav-brand">
              <div className="brand-icon">
                <Code className="icon-white" size={20} />
              </div>
              <span className="brand-text">.NET Developer</span>
            </div>
            <div className="nav-links">
              {['about', 'skills', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`nav-link ${activeSection === section ? 'active' : ''}`}
                >
                  {section}
                </button>
              ))}
            </div>
            <a href="#contact" className="hire-btn">
              Hire Me
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="hero-section">
        <div className="container">
          <div className="hero-grid">
            {/* Left Column - Text */}
            <div className="hero-text">
              <div className="reveal">
                <span className="welcome-badge">👋 Welcome! I'm Prasen</span>
              </div>
              <h1 className="hero-title reveal delay-100">
                Prasen Biswas
                <span className="gradient-text">Full Stack .NET Developer</span>
              </h1>
              <p className="hero-subtitle reveal delay-200">
                Full Stack .NET Developer with 3+ years of experience in building scalable web applications using C#, ASP.NET Core, Blazor, and SQL Server. Skilled in RESTful APIs, authentication (JWT, Identity), and Azure cloud deployment.
              </p>
              <div className="hero-buttons reveal delay-300">
                <a href="#contact" className="btn-primary">Get In Touch</a>
                <a href="#projects" className="btn-secondary">View Projects</a>
              </div>
              <div className="social-links reveal delay-400">
                <a href="https://github.com/prasenbiswas" className="social-icon">
                  <Github size={20} />
                </a>
                <a href="https://linkedin.com/in/prasen-biswas" className="social-icon">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:prasenbiswas25@gmail.com" className="social-icon">
                  <Mail size={20} />
                </a>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className="hero-visual">
              <div className="feature-cards">
                <div className="feature-card card-1">
                  <div className="feature-icon icon-1">
                    <Server className="icon-white" size={24} />
                  </div>
                  <div>
                    <div className="feature-title">Backend Development</div>
                    <div className="feature-desc">ASP.NET Core Expert</div>
                  </div>
                </div>
                <div className="feature-card card-2">
                  <div className="feature-icon icon-2">
                    <Globe className="icon-white" size={24} />
                  </div>
                  <div>
                    <div className="feature-title">Frontend Development</div>
                    <div className="feature-desc">React & Blazor</div>
                  </div>
                </div>
                <div className="feature-card card-3">
                  <div className="feature-icon icon-3">
                    <Database className="icon-white" size={24} />
                  </div>
                  <div>
                    <div className="feature-title">Database Design</div>
                    <div className="feature-desc">SQL Server & NoSQL</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Technical Expertise</h2>
            <p className="section-subtitle">
              Proficient in modern technologies and frameworks for building enterprise-level applications
            </p>
          </div>

          <div className="skills-grid">
            {/* Backend */}
            <div className="skill-card skill-backend">
              <div className="skill-header">
                <div className="skill-icon icon-backend">
                  <Server className="icon-white" size={28} />
                </div>
                <h3 className="skill-title">Backend</h3>
              </div>
              <div className="skill-tags">
                {skills.backend.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            {/* Frontend */}
            <div className="skill-card skill-frontend">
              <div className="skill-header">
                <div className="skill-icon icon-frontend">
                  <Globe className="icon-white" size={28} />
                </div>
                <h3 className="skill-title">Frontend</h3>
              </div>
              <div className="skill-tags">
                {skills.frontend.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            {/* Database */}
            <div className="skill-card skill-database">
              <div className="skill-header">
                <div className="skill-icon icon-database">
                  <Database className="icon-white" size={28} />
                </div>
                <h3 className="skill-title">Database</h3>
              </div>
              <div className="skill-tags">
                {skills.database.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="skill-card skill-tools">
              <div className="skill-header">
                <div className="skill-icon icon-tools">
                  <Code className="icon-white" size={28} />
                </div>
                <h3 className="skill-title">Tools & DevOps</h3>
              </div>
              <div className="skill-tags">
                {skills.tools.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Showcasing my best work in full-stack development
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className={`project-accent accent-${project.color}`}></div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-tech">{project.tech}</p>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-highlights">
                    {project.highlights.map((highlight, i) => (
                      <div key={i} className="highlight-item">
                        <div className="highlight-dot"></div>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                  {project.Url && (
                    <a
                      href={project.Url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn"
                    >
                      View Project
                      <ExternalLink size={16} />
                    </a>
                  )}

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-subtitle">
            Available for freelance projects and full-time opportunities
          </p>

          <div className="contact-cards">
            <a href="mailto:prasenbiswas25@gmail.com" className="contact-card contact-email">
              <div className="contact-icon icon-email">
                <Mail className="icon-white" size={24} />
              </div>
              <div className="contact-info">
                <div className="contact-label">Email</div>
                <div className="contact-value">prasenbiswas25@gmail.com</div>
              </div>
            </a>

            <a href="https://github.com/prasenbiswas" className="contact-card contact-github">
              <div className="contact-icon icon-github">
                <Github className="icon-white" size={24} />
              </div>
              <div className="contact-info">
                <div className="contact-label">GitHub</div>
                <div className="contact-value">github.com/prasenbiswas</div>
              </div>
            </a>

            <a href="https://linkedin.com/in/prasen-biswas" className="contact-card contact-linkedin">
              <div className="contact-icon icon-linkedin">
                <Linkedin className="icon-white" size={24} />
              </div>
              <div className="contact-info">
                <div className="contact-label">LinkedIn</div>
                <div className="contact-value">linkedin.com/in/prasen-biswas</div>
              </div>
            </a>
          </div>

          <a href="mailto:prasenbiswas25@gmail.com" className="contact-cta">
            Start a Conversation
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© 2024 Prasen Biswas - Full Stack .NET Developer. Built with React & CSS</p>
        </div>
      </footer>
    </div>
  );
}

export default App;