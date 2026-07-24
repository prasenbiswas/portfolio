import { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Menu,
  X,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  Cloud,
  Code2,
  Database,
  Bot,
} from 'lucide-react';
import './App.css';

const SECTIONS = ['about', 'skills', 'projects', 'certifications', 'contact'];
const CAREER_START = new Date(2022, 6, 4);

function getYearsOfExperience(startDate = CAREER_START, now = new Date()) {
  let years = now.getFullYear() - startDate.getFullYear();
  const anniversaryPassed =
    now.getMonth() > startDate.getMonth() ||
    (now.getMonth() === startDate.getMonth() && now.getDate() >= startDate.getDate());
  if (!anniversaryPassed) years -= 1;
  return Math.max(0, years);
}

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';
const SIMPLE = 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons';
const SIMPLE_CDN = 'https://cdn.simpleicons.org';

/** Brand icon with reliable CDN sources (no missing logos). */
function SkillIcon({ name, src, mono = false }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return <span className="skill-card-fallback">{name.charAt(0)}</span>;
  }

  return (
    <img
      src={src}
      alt=""
      className={`skill-card-icon${mono ? ' skill-card-icon-mono' : ''}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/** Counts from 0 to target once when first visible. */
function CountUpValue({ end, suffix = '', duration = 1400 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || end <= 0) {
      setValue(end);
      return undefined;
    }

    let frameId = 0;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, end, duration]);

  return (
    <span ref={ref} className="stat-value">
      {value}
      {suffix}
    </span>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectIndex, setProjectIndex] = useState(0);
  const [certIndex, setCertIndex] = useState(0);
  const [formStatus, setFormStatus] = useState('idle');
  const [roleIndex, setRoleIndex] = useState(0);
  const observerRef = useRef(null);

  const yearsExperience = getYearsOfExperience();

  const heroRoles = [
    'Full Stack .NET Developer',
    'Azure Cloud Specialist',
    'Enterprise App Engineer',
    'AI-Augmented Delivery',
  ];

  const heroOrbits = [
    { label: '.NET', x: '12%', y: '18%' },
    { label: 'Azure', x: '72%', y: '14%' },
    { label: 'Blazor', x: '78%', y: '58%' },
    { label: 'SQL', x: '18%', y: '68%' },
    { label: 'AI', x: '48%', y: '78%' },
  ];

  const skillGroups = [
    {
      title: 'Frontend',
      items: [
        { name: 'React', src: `${SIMPLE_CDN}/react` },
        { name: 'JavaScript', src: `${SIMPLE_CDN}/javascript` },
        { name: 'Blazor', src: `${SIMPLE_CDN}/blazor` },
        { name: 'jQuery', src: `${SIMPLE_CDN}/jquery` },
        { name: 'HTML5', src: `${SIMPLE_CDN}/html5` },
        { name: 'CSS3', src: `${SIMPLE_CDN}/css` },
        { name: 'Bootstrap', src: `${SIMPLE_CDN}/bootstrap` },
      ],
    },
    {
      title: 'Backend',
      items: [
        { name: 'C#', src: `${DEVICON}/csharp/csharp-original.svg` },
        { name: '.NET Core', src: `${DEVICON}/dotnetcore/dotnetcore-original.svg` },
        { name: 'ASP.NET', src: `${DEVICON}/dot-net/dot-net-original.svg` },
        { name: 'Entity Framework', src: `${DEVICON}/dotnetcore/dotnetcore-original.svg` },
        { name: 'SignalR', src: `${DEVICON}/dot-net/dot-net-original.svg` },
        { name: 'REST APIs', src: `${SIMPLE_CDN}/openapiinitiative` },
        { name: 'JWT Auth', src: `${SIMPLE_CDN}/jsonwebtokens` },
        { name: 'Dapper', src: `${DEVICON}/csharp/csharp-original.svg` },
      ],
    },
    {
      title: 'Database',
      items: [
        {
          name: 'SQL Server',
          src: `${DEVICON}/microsoftsqlserver/microsoftsqlserver-plain.svg`,
        },
        {
          name: 'T-SQL',
          src: `${DEVICON}/microsoftsqlserver/microsoftsqlserver-original.svg`,
        },
      ],
    },
    {
      title: 'Cloud & DevOps',
      items: [
        { name: 'Azure', src: `${DEVICON}/azure/azure-original.svg` },
        { name: 'Azure DevOps', src: `${DEVICON}/azuredevops/azuredevops-original.svg` },
        { name: 'Git', src: `${SIMPLE_CDN}/git` },
        { name: 'Postman', src: `${SIMPLE_CDN}/postman` },
        { name: 'Swagger', src: `${SIMPLE_CDN}/swagger` },
        { name: 'OAuth', src: `${SIMPLE_CDN}/openid` },
      ],
    },
    {
      title: 'AI & Intelligent Tools',
      items: [
        { name: 'Claude', src: `${SIMPLE}/claude.svg`, mono: true },
        { name: 'Claude Code', src: `${SIMPLE}/anthropic.svg`, mono: true },
        { name: 'Cursor', src: `${SIMPLE_CDN}/cursor` },
        {
          name: 'ChatGPT',
          src: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
        },
        { name: 'Azure AI', src: `${DEVICON}/azure/azure-original.svg` },
        { name: 'GitHub Copilot', src: `${SIMPLE}/githubcopilot.svg`, mono: true },
        { name: 'OpenAI', src: `${SIMPLE}/openai.svg`, mono: true },
        { name: 'Prompt Engineering', src: `${SIMPLE}/openai.svg`, mono: true },
        { name: 'AI Integration', src: `${SIMPLE}/anthropic.svg`, mono: true },
      ],
    },
  ];

  const projects = [
    {
      title: 'ShipLink',
      category: 'Logistics Platform',
      subtitle: 'Parcel transportation & live tracking',
      description:
        'Logistics and order management for parcel transportation across multiple locations — with live tracking, route visualization, and warehouse-to-delivery workflows.',
      tech: ['ASP.NET Core', 'MVC', 'SQL Server', 'Google Maps'],
      highlights: [
        'Pickup & delivery order management',
        'Live Google Maps location tracking',
        'Admin-managed address-based locations',
        'Driver-controlled delivery priority',
      ],
      image: '/img/projects/shiplink.jpg',
    },
    {
      title: 'Leisure Tides',
      category: 'Coastal Platform',
      subtitle: 'Auth-first tide & location services',
      description:
        'Authentication-first coastal platform with Google Maps tide data, location notifications, and secrets secured through Azure Key Vault.',
      tech: ['Blazor', '.NET 8', 'JWT', 'Dapper', 'Azure'],
      highlights: [
        'JWT + Identity authentication',
        'Google Maps integration',
        'Azure Key Vault security',
        'Location-based services',
      ],
      url: 'https://leisuretides.com/',
      image: '/img/projects/leisure-tides.jpg',
    },
    {
      title: 'Speaker',
      category: 'Event Platform',
      subtitle: 'Role-based event management',
      description:
        'Event management app with role-based access for hosts, speakers, and users — plus SMTP invites, booking UI, and rich text editing.',
      tech: ['ASP.NET Core', 'MVC', 'Identity', 'SQL Server'],
      highlights: [
        'Role-based access control',
        'SMTP email invitations',
        'Server-side pagination',
        'Quill editor integration',
      ],
      image: '/img/projects/speaker.jpg',
    },
    {
      title: 'SMEDA',
      category: 'Government Platform',
      subtitle: 'Public space booking system',
      description:
        'Government booking system for Oman public space promotions, helping private companies reserve spaces and simplify workflows.',
      tech: ['Blazor', 'Dapper', 'SQL Server', 'Stored Procedures'],
      highlights: [
        'Government booking platform',
        'Public space management',
        'Training program support',
        'Handicraft workflow tools',
      ],
      image: '/img/projects/smeda.jpg',
    },
  ];

  const certifications = [
    {
      code: 'AZ-204',
      title: 'Microsoft Certified: Azure Developer Associate',
      issuer: 'Microsoft',
      focus: 'Cloud Development',
      description:
        'Build, deploy, and maintain cloud applications and services on Microsoft Azure — compute, storage, security, and monitoring.',
      tags: ['Azure', 'App Services', 'Cloud APIs', 'Security'],
      earned: 'April 27, 2026',
      expires: 'April 28, 2027',
      credentialId: '19FEBFC941B1A284',
      url: 'https://learn.microsoft.com/api/credentials/share/en-us/PrasenBiswas-7273/19FEBFC941B1A284?sharingId=5EB98D8CF06E58B3',
      image: '/img/certs/az-204.png',
    },
    {
      code: 'AI-102',
      title: 'Microsoft Certified: Azure AI Engineer Associate',
      issuer: 'Microsoft',
      focus: 'AI Engineering',
      description:
        'Design and implement Azure AI solutions — including generative AI, computer vision, NLP, and responsible AI practices.',
      tags: ['Azure AI', 'Cognitive Services', 'Generative AI'],
      earned: 'June 10, 2026',
      expires: 'June 11, 2027',
      credentialId: '3965AD2E36F42BA1',
      url: 'https://learn.microsoft.com/api/credentials/share/en-us/PrasenBiswas-7273/3965AD2E36F42BA1?sharingId=5EB98D8CF06E58B3',
      image: '/img/certs/ai-102.png',
    },
    {
      code: 'AB-900',
      title: 'Microsoft 365 Certified: Copilot and Agent Administration Fundamentals',
      issuer: 'Microsoft',
      focus: 'Copilot & Agents',
      description:
        'Administer Microsoft 365 Copilot and agents — security, governance, and operational readiness for AI-assisted productivity.',
      tags: ['Copilot', 'M365', 'Agent Admin'],
      earned: 'July 16, 2026',
      expires: null,
      credentialId: '981EE84D8CFA4974',
      url: 'https://learn.microsoft.com/api/credentials/share/en-us/PrasenBiswas-7273/981EE84D8CFA4974?sharingId=5EB98D8CF06E58B3',
      image: '/img/certs/ms-4004.png',
    },
    {
      code: 'Claude',
      title: 'Claude Certified Architect — Foundations',
      issuer: 'Anthropic',
      focus: 'AI Application Design',
      description:
        'Production-grade AI application design foundations from Anthropic — architecture patterns for reliable Claude-powered systems.',
      tags: ['AI Architecture', 'Claude', 'Production Design'],
      earned: null,
      expires: null,
      credentialId: null,
      url: 'https://www.credly.com/badges/cbbbe688-35d3-4e09-b6a8-34f199f278b7/public_url',
      image: '/img/certs/claude.png',
    },
  ];

  const stats = [
    { end: yearsExperience, suffix: '+', label: 'Years Experience' },
    { end: certifications.length, suffix: '', label: 'Cloud Certs' },
    { end: projects.length, suffix: '', label: 'Shipped Products' },
    { text: 'Azure', label: 'Cloud Focus' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((i) => (i + 1) % heroRoles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [heroRoles.length]);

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
        if (visible[0]?.target?.id) setActiveSection(visible[0].target.id);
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

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeProject = projects[projectIndex];
  const activeCert = certifications[certIndex];

  const prevProject = () =>
    setProjectIndex((i) => (i - 1 + projects.length) % projects.length);
  const nextProject = () => setProjectIndex((i) => (i + 1) % projects.length);
  const prevCert = () =>
    setCertIndex((i) => (i - 1 + certifications.length) % certifications.length);
  const nextCert = () => setCertIndex((i) => (i + 1) % certifications.length);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch('https://formsubmit.co/ajax/prasenbiswas25@gmail.com', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('Failed');
      setFormStatus('sent');
      form.reset();
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <div className="app">
      <div className="ambient" aria-hidden="true">
        <span className="ambient-orb ambient-orb-a" />
        <span className="ambient-orb ambient-orb-b" />
        <span className="ambient-grid" />
      </div>

      <nav className={`nav ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <div className="nav-inner">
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
            <a
              href="#contact"
              className="nav-cta"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
            >
              Contact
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

        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
          {SECTIONS.map((section, index) => (
            <button
              key={section}
              type="button"
              className={`mobile-link ${activeSection === section ? 'active' : ''}`}
              style={{ '--i': index }}
              onClick={() => scrollToSection(section)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {section}
            </button>
          ))}
        </div>
      </nav>

      <section id="about" className="hero">
        <div className="hero-fx" aria-hidden="true">
          <span className="hero-orb hero-orb-1" />
          <span className="hero-orb hero-orb-2" />
          <span className="hero-orb hero-orb-3" />
          <div className="hero-grid-plane" />
          <div className="hero-scan" />
          <div className="hero-beams">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="hero-status reveal">
              <span className="hero-status-dot" />
              Open to full-time &amp; contract roles
            </div>

            <p className="hero-welcome reveal delay-100">Prasen Biswas</p>

            <h1 className="hero-name reveal delay-200">
              Build systems
              <span>that scale.</span>
            </h1>

            <div className="hero-role-wrap reveal delay-300">
              <span className="hero-role-prefix">I specialize in</span>
              <span className="hero-role-rotator" key={heroRoles[roleIndex]}>
                {heroRoles[roleIndex]}
              </span>
            </div>

            <p className="hero-lede reveal delay-400">
              {yearsExperience}+ years delivering production platforms with C#, ASP.NET Core,
              Blazor, SQL Server, and Azure — secure architecture, clean delivery, measurable
              outcomes.
            </p>

            <div className="hero-actions reveal delay-500">
              <a
                href="#projects"
                className="btn-solid"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
              >
                View selected work
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#contact"
                className="btn-ghost"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
              >
                Talk to me
              </a>
            </div>

            <div className="hero-trust reveal delay-600">
              <span>
                <ShieldCheck size={14} />
                Azure Developer
              </span>
              <span>
                <ShieldCheck size={14} />
                Azure AI Engineer
              </span>
              <span>
                <Sparkles size={14} />
                Claude Architect
              </span>
            </div>
          </div>

          <div className="hero-stage reveal delay-300" aria-hidden="true">
            <div className="hero-hud">
              <div className="hero-hud-ring hero-hud-ring-a" />
              <div className="hero-hud-ring hero-hud-ring-b" />
              <div className="hero-hud-core">
                <span className="hero-hud-years">{yearsExperience}+</span>
                <span className="hero-hud-label">Years shipping</span>
                <span className="hero-hud-sub">Enterprise .NET</span>
              </div>

              {heroOrbits.map((item, i) => (
                <span
                  key={item.label}
                  className="hero-orbit-chip"
                  style={{ left: item.x, top: item.y, '--d': `${i * 0.35}s` }}
                >
                  {item.label}
                </span>
              ))}

              <div className="hero-hud-meta">
                <div>
                  <strong>{String(projects.length).padStart(2, '0')}</strong>
                  <span>Products</span>
                </div>
                <div>
                  <strong>{String(certifications.length).padStart(2, '0')}</strong>
                  <span>Certs</span>
                </div>
                <div>
                  <strong>AI</strong>
                  <span>Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="hero-scroll"
          onClick={() => scrollToSection('skills')}
          aria-label="Scroll to skills"
        >
          <span>Explore</span>
          <ArrowDown size={16} />
        </button>
      </section>

      <section className="about-section" aria-labelledby="about-heading">
        <div className="about-fx" aria-hidden="true">
          <span className="about-orb about-orb-a" />
          <span className="about-orb about-orb-b" />
          <div className="about-grid-plane" />
        </div>

        <div className="container about-shell">
          <div className="about-head" data-reveal>
            <span className="about-code-label">&lt; ABOUT /&gt;</span>
            <div className="about-head-row">
              <h2 id="about-heading">
                Engineer first.
                <span>Systems thinker always.</span>
              </h2>
              <p>
                I don&apos;t just write features — I design reliable platforms that hiring teams can
                trust in production.
              </p>
            </div>
          </div>

          <div className="about-main">
            <div className="about-content" data-reveal>
              <p className="about-hook">
                Hello — I&apos;m <em>Prasen.</em> I started building software to solve real problems
                and scale with confidence, not just to ship code.
              </p>

              <div className="about-focus">
                <article>
                  <Code2 size={18} />
                  <div>
                    <h3>Clean delivery</h3>
                    <p>ASP.NET Core, Blazor, React, and SOLID architecture in Agile teams.</p>
                  </div>
                </article>
                <article>
                  <Cloud size={18} />
                  <div>
                    <h3>Cloud-ready</h3>
                    <p>Azure App Services, Key Vault, secure auth, and production deployments.</p>
                  </div>
                </article>
                <article>
                  <Database size={18} />
                  <div>
                    <h3>Data integrity</h3>
                    <p>SQL Server design, tuning, and APIs that stay fast under load.</p>
                  </div>
                </article>
                <article>
                  <Bot size={18} />
                  <div>
                    <h3>AI-augmented</h3>
                    <p>Claude, Cursor, ChatGPT, and Azure AI to accelerate quality delivery.</p>
                  </div>
                </article>
              </div>

              <div className="about-body">
                <p>
                  Full Stack .NET Developer with {yearsExperience}+ years across ASP.NET Core, C#,
                  Blazor, React, and SQL Server — secure architecture, hands-on implementation, and
                  cloud deployment.
                </p>
                <p>
                  Certified Azure Developer Associate, Azure AI Engineer Associate, Claude Certified
                  Architect, and Microsoft 365 Copilot &amp; Agent Administration.
                </p>
              </div>

              <button type="button" className="text-link" onClick={() => scrollToSection('projects')}>
                See what I&apos;ve built <ArrowUpRight size={16} />
              </button>
            </div>
          </div>

          <div className="stats-grid" data-reveal>
            {stats.map((stat, index) => (
              <div key={stat.label} className="stat-item" style={{ '--i': index }}>
                <span className="stat-index">{String(index + 1).padStart(2, '0')}</span>
                {typeof stat.end === 'number' ? (
                  <CountUpValue end={stat.end} suffix={stat.suffix} />
                ) : (
                  <span className="stat-value">{stat.text}</span>
                )}
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="skills-section">
        <div className="container">
          <div className="skills-head" data-reveal>
            <span className="skills-code-label">&lt; SKILLS /&gt;</span>
            <div className="skills-head-row">
              <h2>Tools I ship with</h2>
              <p>
                End-to-end stack across frontend, backend, data, cloud, and AI tooling —
                focused on performance, security, and shipping faster with modern assistants.
              </p>
            </div>
          </div>

          <div className="skills-categories">
            {skillGroups.map((group, index) => (
              <div
                key={group.title}
                className="skill-category"
                data-reveal
                style={{ '--i': index }}
              >
                <h3>{group.title}</h3>
                <div className="skill-cards">
                  {group.items.map((item) => (
                    <div key={item.name} className="skill-card">
                      <SkillIcon name={item.name} src={item.src} mono={item.mono} />
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="projects-section">
        <div className="projects-fx" aria-hidden="true">
          <span className="projects-orb projects-orb-a" />
          <span className="projects-orb projects-orb-b" />
          <div className="projects-grid-plane" />
        </div>

        <div className="container projects-shell">
          <div className="projects-head" data-reveal>
            <span className="projects-code-label">&lt; PRODUCTS /&gt;</span>
            <div className="projects-head-row">
              <div>
                <h2>Products &amp; platforms I&apos;ve engineered</h2>
                <p>Browse shipped systems — logistics, coastal, events, and government platforms.</p>
              </div>
              <div className="carousel-controls">
                <span className="carousel-count">
                  {String(projectIndex + 1).padStart(2, '0')} /{' '}
                  {String(projects.length).padStart(2, '0')}
                </span>
                <button type="button" onClick={prevProject} aria-label="Previous project">
                  <ArrowLeft size={18} />
                  Previous
                </button>
                <button type="button" onClick={nextProject} aria-label="Next project">
                  Next
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <article className="project-stage" key={activeProject.title}>
            <div className="project-stage-top">
              <span className="project-index">
                {String(projectIndex + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="project-category">{activeProject.category}</p>
                <h3>{activeProject.title}</h3>
                <p className="project-subtitle">{activeProject.subtitle}</p>
              </div>
            </div>

            <p className="project-desc">{activeProject.description}</p>

            <ul className="project-highlights">
              {activeProject.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="project-stage-footer">
              <div className="tech-row">
                {activeProject.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              {activeProject.url && (
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Visit live site <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </article>

          <div className="project-tabs" data-reveal>
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                className={index === projectIndex ? 'active' : ''}
                onClick={() => setProjectIndex(index)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {project.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="certs-section">
        <div className="certs-fx" aria-hidden="true">
          <span className="certs-orb certs-orb-a" />
          <span className="certs-orb certs-orb-b" />
          <div className="certs-grid-plane" />
        </div>

        <div className="container certs-shell">
          <div className="certs-head" data-reveal>
            <span className="certs-code-label">&lt; RECOGNITION /&gt;</span>
            <div className="section-head section-head-row">
              <div>
                <h2>Certifications</h2>
                <p>Use Previous / Next to browse credentials — Azure, AI, and Copilot.</p>
              </div>
              <div className="carousel-controls">
                <span className="carousel-count">
                  {String(certIndex + 1).padStart(2, '0')} /{' '}
                  {String(certifications.length).padStart(2, '0')}
                </span>
                <button type="button" onClick={prevCert} aria-label="Previous certification">
                  <ArrowLeft size={18} />
                  Previous
                </button>
                <button type="button" onClick={nextCert} aria-label="Next certification">
                  Next
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <article className="cert-stage" key={activeCert.code}>
            <div className="cert-visual">
              <img
                src={activeCert.image}
                alt={`${activeCert.title} certificate`}
                className="cert-image"
              />
              <span className="cert-verified">Online Verifiable</span>
            </div>
            <div className="cert-body">
              <span className="cert-code-tag">{activeCert.code}</span>
              <h3>{activeCert.title}</h3>
              <p className="cert-issuer">
                {activeCert.issuer} · {activeCert.focus}
              </p>
              <p className="cert-desc">{activeCert.description}</p>
              <dl className="cert-meta">
                {activeCert.earned && (
                  <div>
                    <dt>Earned</dt>
                    <dd>{activeCert.earned}</dd>
                  </div>
                )}
                {activeCert.expires && (
                  <div>
                    <dt>Expires</dt>
                    <dd>{activeCert.expires}</dd>
                  </div>
                )}
                {activeCert.credentialId && (
                  <div>
                    <dt>Credential ID</dt>
                    <dd>{activeCert.credentialId}</dd>
                  </div>
                )}
              </dl>
              <div className="tech-row">
                {activeCert.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                href={activeCert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                View credential <ArrowUpRight size={16} />
              </a>
            </div>
          </article>

          <div className="project-tabs cert-tabs" data-reveal>
            {certifications.map((cert, index) => (
              <button
                key={cert.code}
                type="button"
                className={index === certIndex ? 'active' : ''}
                onClick={() => setCertIndex(index)}
              >
                {cert.code}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container contact-shell">
          <div className="contact-head" data-reveal>
            <span className="contact-code-label">&lt; CONTACT /&gt;</span>
            <h2>Let&apos;s build something reliable together</h2>
            <p>
              Open to full-time roles, contract work, and collaboration. Send a message and I&apos;ll
              respond quickly.
            </p>
          </div>

          <div className="contact-layout" data-reveal>
            <div className="contact-info">
              <h3>Contact information</h3>
              <ul>
                <li>
                  <Mail size={16} />
                  <a href="mailto:prasenbiswas25@gmail.com">prasenbiswas25@gmail.com</a>
                </li>
                <li>
                  <MapPin size={16} />
                  <span>Available for remote &amp; freelance</span>
                </li>
                <li>
                  <Github size={16} />
                  <a
                    href="https://github.com/prasenbiswas"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/prasenbiswas
                  </a>
                </li>
                <li>
                  <Linkedin size={16} />
                  <a
                    href="https://linkedin.com/in/prasen-biswas"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/prasen-biswas
                  </a>
                </li>
              </ul>
              <p className="contact-note">
                Messages are delivered to prasenbiswas25@gmail.com. If this is the first FormSubmit
                attempt, check that inbox (and spam) for an activation email and click Activate Form.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="hidden" name="_subject" value="Portfolio contact — Prasen Biswas" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />

              <div className="form-row">
                <label>
                  Name
                  <input type="text" name="name" required autoComplete="name" />
                </label>
                <label>
                  Email
                  <input type="email" name="email" required autoComplete="email" />
                </label>
              </div>
              <label>
                Subject
                <input type="text" name="subject" required />
              </label>
              <label>
                Message
                <textarea name="message" rows={5} required />
              </label>
              <button type="submit" className="btn-solid" disabled={formStatus === 'sending'}>
                {formStatus === 'sending' ? 'Sending…' : 'Send message'}
                <Send size={16} />
              </button>
              {formStatus === 'sent' && (
                <p className="form-feedback ok">Message sent — I&apos;ll get back soon.</p>
              )}
              {formStatus === 'error' && (
                <p className="form-feedback err">
                  Something went wrong. Email me directly at prasenbiswas25@gmail.com.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <span>Prasen Biswas · Full Stack .NET Developer</span>
          <span>© {new Date().getFullYear()}</span>
          <button type="button" onClick={() => scrollToSection('about')}>
            Back to top <ArrowUpRight size={14} />
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
