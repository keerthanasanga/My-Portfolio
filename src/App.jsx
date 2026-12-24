
import './App.css';
import Hero3D from './Hero3D';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';

const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Certificates', id: 'certificates' },
  { name: 'Education', id: 'education' },
  { name: 'Achievements', id: 'achievements' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' }
];

const skillGroups = [
  {
    title: 'Technical Skills',
    id: 'technical',
    skills: [
      { name: 'HTML', mark: '5', accent: 'html' },
      { name: 'CSS', mark: '#', accent: 'css' },
      { name: 'JavaScript', mark: 'JS', accent: 'javascript' },
      { name: 'React', mark: '✳', accent: 'react' },
      { name: 'Java', mark: 'J', accent: 'java' },
      { name: 'SQL', mark: 'SQL', accent: 'sql' },
      { name: 'Git', mark: 'git', accent: 'git' },
      { name: 'GitHub', mark: 'GH', accent: 'github' },
    ],
  },
  {
    title: 'Non-Technical Skills',
    id: 'non-technical',
    skills: [
      { name: 'Singing', mark: 'S', accent: 'singing' },
      { name: 'Logical Thinking', mark: 'LT', accent: 'logic' },
      { name: 'Dancing', mark: 'D', accent: 'dancing' },
      { name: 'Communication', mark: 'C', accent: 'communication' },
      { name: 'Reading Books', mark: 'RB', accent: 'reading' },
    ],
  },
];

function App() {
  const [formData, setFormData] = useState({
  name: '',
  email: '',
  subject: '',
  message: ''
});

const [activeSection, setActiveSection] = useState('home');
const [menuOpen, setMenuOpen] = useState(false);
const [projectFilter, setProjectFilter] = useState('All');
const [projectSearch, setProjectSearch] = useState('');
const [theme, setTheme] = useState(() => (
  localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
));

useEffect(() => {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('portfolio-theme', theme);
}, [theme]);

const educationJourney = [
  {
    period: '2022',
    status: 'Completed',
    qualification: '10th Class',
    institution: 'ZPGHS',
    description: 'Completed secondary school with 95 percent.',
    score: '95%',
  },
  {
    period: '2024',
    status: 'Completed',
    qualification: 'Pre-University (Intermediate)',
    institution: 'RGUKT University',
    description: 'Completed pre-university studies with 92 percent.',
    score: '92%',
  },
  {
    period: 'Current',
    status: 'In progress · 3rd year',
    qualification: 'Bachelor of Technology',
    institution: 'Computer Science & Engineering',
    description: 'Currently pursuing the third year of B.Tech with 93 percent.',
    score: '93%',
  },
];

const projects = [
  {
    title: "Campus Connect",
    category: "Full Stack",
    preview: "campus",
    image: "/campus-connect.png",
    description:
      "A transparent campus complaint and resolution portal where students and faculty can submit, track, and resolve concerns in real time.",
    technologies: ["React", "FastAPI", "Python", "PostgreSQL"],
    github: "https://github.com/keerthanasanga/CampusConnect",
    demo: "https://campusconnect-3pq3.onrender.com",
  },
  {
    title: "Library Management System",
    category: "Java",
    preview: "library",
    description:
      "A system to manage books, student records, book issuing, and returns efficiently.",
    technologies: ["Java", "MySQL", "HTML", "CSS"],
    github: "https://github.com/keerthanasanga/Library_Management",
    demo: "",
  },
  {
    title: "Todo App",
    category: "Web",
    preview: "todo",
    description:
      "A simple task manager for organizing daily todos with a clean, responsive interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/keerthanasanga/my-todo-app",
    demo: "",
  },
  {
    title: "Resume Craft",
    category: "Web",
    preview: "resume",
    description:
      "A project designed to help users create and organize professional resumes.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/keerthanasanga/ResumeCraft",
    demo: "",
  },
];

const projectFilters = ['All', 'Web', 'Java', 'Full Stack'];
const filteredProjects = projects.filter((project) => {
  const matchesCategory = projectFilter === 'All' || project.category === projectFilter;
  const searchTerm = projectSearch.trim().toLowerCase();
  const matchesSearch = !searchTerm || [
    project.title,
    project.description,
    ...project.technologies,
  ].some((value) => value.toLowerCase().includes(searchTerm));

  return matchesCategory && matchesSearch;
});

const certificates = [
  {
    title: 'Introduction to Java',
    issuer: 'SoloLearn',
    image: '/certificates/sololearn-introduction-to-java.jpeg',
  },
  {
    title: 'Java Basics',
    issuer: 'Unstop',
    image: '/certificates/unstop-java-basics.jpeg',
  },
  {
    title: 'Python Skill Up',
    issuer: 'GeeksforGeeks · Nation SkillUp',
    image: '/certificates/gfg-python-skill-up.jpeg',
  },
  {
    title: 'Computer Basic Course',
    issuer: 'Technology Channel',
    image: '/certificates/computer-basics.jpeg',
    orientation: 'portrait',
  },
  {
    title: 'Hackathon Participation',
    issuer: 'MLH Hackathon',
    image: '/certificates/hackathon-participation.jpeg',
  },
];

useEffect(() => {
  const sections = navItems
    .map((item) => document.getElementById(item.id))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-25% 0px -65% 0px'
    }
  );

  sections.forEach((section) => observer.observe(section));

  return () => observer.disconnect();
}, []);

const [loading, setLoading] = useState(false);
const [status, setStatus] = useState('');

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setStatus('');

  try {
    const response = await axios.post(
      'https://keerthana-portfolio-api.onrender.com/api/contact',
      formData
    );

    setStatus(response.data.message);

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });

  } catch (error) {
    setStatus(
      error.response?.data?.detail ||
      'Something went wrong. Please try again.'
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="portfolio">

      {/* Navbar */}
  {/* Navbar */}
<nav className="navbar">

  <h2 className="logo">KS.</h2>

  <div className={`nav-links ${menuOpen ? 'show-menu' : ''}`}>
    {navItems.map((item) => (
      <a
        key={item.id}
        href={`#${item.id}`}
        className={activeSection === item.id ? 'active' : ''}
        onClick={() => {
          setActiveSection(item.id);
          setMenuOpen(false);
        }}
      >
        {item.name}
      </a>
    ))}
  </div>

  <button
    className="theme-toggle"
    type="button"
    onClick={() => setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')}
    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    aria-pressed={theme === 'light'}
    title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
  >
    <span className="theme-toggle-icon" aria-hidden="true">
      {theme === 'dark' ? '☀' : '☾'}
    </span>
    <span className="theme-toggle-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
  </button>

  <a
    href="#contact"
    className="hire-btn"
    onClick={() => setMenuOpen(false)}
  >
    Let's Talk
  </a>

  <button
    className={`menu-toggle ${menuOpen ? 'open' : ''}`}
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation menu"
    aria-expanded={menuOpen}
  >
    <span></span>
    <span></span>
    <span></span>
  </button>

</nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">

          <p className="intro">HELLO, I'M</p>

          <h1>
            Keerthana <span>Sanga</span>
          </h1>

          <h2>Full Stack Developer</h2>

          <p className="description">
            I build creative, interactive and user-friendly
            digital experiences. Passionate about web
            development, Java and problem solving.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <span aria-hidden="true">↗</span>
            </a>

            <a
              href="/resume.pdf"
              className="secondary-btn resume-btn"
              download="Keerthana-Sanga-Resume.pdf"
            >
              Download Resume <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="hero-socials" aria-label="Connect with me">
            <span>Connect with me</span>
            <a
              href="https://github.com/keerthanasanga"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              <span aria-hidden="true">GH</span>
            </a>
            <a
              href="https://www.linkedin.com/in/sanga-keerthana-a9b259320"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <span aria-hidden="true">in</span>
            </a>
          </div>

          <div className="hero-stats" aria-label="Portfolio highlights">
            <div className="hero-stat">
              <span className="stat-number">50</span>
              <span className="stat-copy">
                <span className="stat-label">DSA PROBLEMS</span>
                <span className="stat-detail">Solved</span>
              </span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">{projects.length}</span>
              <span className="stat-copy">
                <span className="stat-label">PROJECTS</span>
                <span className="stat-detail">Showcased</span>
              </span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">{certificates.length}</span>
              <span className="stat-copy">
                <span className="stat-label">CERTIFICATES</span>
                <span className="stat-detail">Earned</span>
              </span>
            </div>
          </div>

        </div>

        <div className="hero-visual">
  <Hero3D />
</div>


      </section>

 
{/* About Section */}
<motion.section
  className="about"
  id="about"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.8 }}
>
  <p className="section-label">GET TO KNOW ME</p>
  <h2>About <span>Me</span></h2>

  <div className="about-container">

    {/* Profile Image */}
    <motion.div
      className="about-image"
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      whileHover={{ scale: 1.04, rotate: 2 }}
    >
      <div className="about-image-glow"></div>
      <img src="/keerthi.png" alt="Keerthana Sanga" />
      <div className="image-caption">
        <span>✨</span> Creative Mind. Curious Developer.
      </div>
    </motion.div>

    {/* About Content */}
    <motion.div
      className="about-content"
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <h3>Hello! I'm <span>Keerthana Sanga</span></h3>

      <p className="about-text">
        I'm a Computer Science Engineering student who loves
        exploring technology and turning creative ideas into
        real-world digital experiences.
      </p>

      <p className="about-text">
        I'm currently learning Java, Data Structures and
        Algorithms, React and full-stack development.
        I enjoy building projects, solving problems and
        continuously improving my technical skills.
      </p>

      <p className="about-text">
        My ambition is to become a skilled Full Stack Developer
        and create meaningful applications that make a difference.
      </p>

      {/* Interactive Information Cards */}
      
<div className="about-cards">

  <motion.div className="info-card card-education"
    whileHover={{ y: -8, scale: 1.04 }}>
    <span className="info-icon">🎓</span>
    <h3>Education</h3>
    <p>B.Tech in Computer Science Engineering</p>
  </motion.div>

  <motion.div className="info-card card-interests"
    whileHover={{ y: -8, scale: 1.04 }}>
    <span className="info-icon">💻</span>
    <h3>Interests</h3>
    <p>Web Development, AI and Problem Solving</p>
  </motion.div>

  <motion.div className="info-card card-learning"
    whileHover={{ y: -8, scale: 1.04 }}>
    <span className="info-icon">⚡</span>
    <h3>Currently Learning</h3>
    <p>Java, DSA, React and Full Stack Development</p>
  </motion.div>

  <motion.div className="info-card card-goal"
    whileHover={{ y: -8, scale: 1.04 }}>
    <span className="info-icon">🚀</span>
    <h3>Career Goal</h3>
    <p>Become a Full Stack Developer and build impactful products</p>
  </motion.div>

</div>


      {/* Interactive More About Me */}
      <details className="about-more">
        <summary>Discover More About Me <span>＋</span></summary>
        <p>
          I enjoy learning new technologies, developing creative
          projects and challenging myself with programming problems.
          I believe consistent learning and curiosity are the keys
          to becoming a better developer.
        </p>
      </details>

    </motion.div>
  </div>
</motion.section>

{/* Skills Section */}
<section className="skills" id="skills">

  <div className="skills-heading">
    <p className="section-label">MY SKILLS</p>
    <h2>Technologies <span>I Work With</span></h2>
    <p className="skills-intro">
      Technical tools and personal strengths I bring to every project.
    </p>
  </div>

  <div className="skills-groups">
    {skillGroups.map((group) => (
      <div
        className={`skill-group skill-group-${group.id}`}
        key={group.id}
        role="group"
        aria-labelledby={`skills-${group.id}`}
      >
        <div className="skill-group-heading">
          <h3 id={`skills-${group.id}`}>{group.title}</h3>
        </div>
        <div className="skills-grid" role="list">
          {group.skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill.name}
              role="listitem"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: index * 0.035 }}
              whileHover={{ y: -2 }}
            >
              <span className={`skill-mark skill-mark-${skill.accent}`} aria-hidden="true">
                {skill.mark}
              </span>
              <span className="skill-name">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    ))}
  </div>

</section>

{/* Certificates Section */}
<section className="certificates-section" id="certificates">
  <motion.div
    className="section-heading"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
  >
    <p className="section-subtitle">CONTINUOUS LEARNING</p>
    <h2>
      Courses &amp; <span>Certificates</span>
    </h2>
    <p className="section-description">
      Course achievements and event participation from learning platforms and
      technology communities.
    </p>
  </motion.div>

  <div className="certificates-grid">
    {certificates.map((certificate, index) => (
      <motion.article
        className="certificate-card"
        key={certificate.title}
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.12 }}
        whileHover={{ y: -7 }}
      >
        <div className={`certificate-preview${certificate.orientation === 'portrait' ? ' certificate-preview-portrait' : ''}`}>
          <a
            className="certificate-image-link"
            href={certificate.image}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open full-size ${certificate.title} certificate`}
          >
            <img src={certificate.image} alt={`${certificate.title} certificate from ${certificate.issuer}`} />
            <span className="certificate-open-label">Open full-size ↗</span>
          </a>
        </div>

        <div className="certificate-details">
          <div>
            <p className="certificate-issuer">{certificate.issuer}</p>
            <h3>{certificate.title}</h3>
          </div>
        </div>
      </motion.article>
    ))}
  </div>
</section>


<section id="projects" className="projects-section">
  <motion.div
    className="section-heading"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
  >
    <p className="section-subtitle">MY WORK</p>
    <h2>
      Featured <span>Projects</span>
    </h2>
    <p className="section-description">
      A collection of projects I've built while exploring and learning
      new technologies.
    </p>
  </motion.div>

  <div className="project-toolbar">
    <div className="project-filters" role="group" aria-label="Filter projects by category">
      {projectFilters.map((filter) => (
        <button
          className={`project-filter${projectFilter === filter ? ' is-active' : ''}`}
          key={filter}
          type="button"
          aria-pressed={projectFilter === filter}
          onClick={() => setProjectFilter(filter)}
        >
          {filter === 'All' ? 'All projects' : filter}
        </button>
      ))}
    </div>

    <label className="project-search">
      <span className="sr-only">Search projects</span>
      <span className="search-icon" aria-hidden="true">⌕</span>
      <input
        type="search"
        placeholder="Search projects or tech"
        value={projectSearch}
        onChange={(event) => setProjectSearch(event.target.value)}
      />
    </label>
  </div>

  <p className="project-result-count" aria-live="polite">
    Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
  </p>

  <div className="projects-grid">
    {filteredProjects.map((project, index) => (
      <motion.div
        className="project-card"
        key={project.title}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.15 }}
        whileHover={{ y: -12, scale: 1.02 }}
      >
        <div className={`project-preview project-preview-${project.preview}`} aria-hidden="true">
          <div className="project-preview-topbar">
            <span></span><span></span><span></span>
            <span className="preview-label">{project.category} / PROJECT</span>
          </div>
          {project.image && (
            <img
              className="project-preview-image"
              src={project.image}
              alt=""
              loading="lazy"
            />
          )}
          {project.preview === 'library' && (
            <div className="library-art">
              <span className="library-book book-one"></span>
              <span className="library-book book-two"></span>
              <span className="library-book book-three"></span>
              <span className="library-base"></span>
            </div>
          )}
          {project.preview === 'todo' && (
            <div className="todo-art">
              <div className="todo-art-heading">
                <span>Today&apos;s tasks</span>
                <span className="todo-art-count">03</span>
              </div>
              <div className="todo-art-task is-done">
                <span className="todo-art-check">✓</span>
                <span>Plan the day</span>
              </div>
              <div className="todo-art-task">
                <span className="todo-art-check"></span>
                <span>Finish project work</span>
              </div>
              <div className="todo-art-task">
                <span className="todo-art-check"></span>
                <span>Review study notes</span>
              </div>
              <div className="todo-art-add">
                <span>+</span> Add a new task
              </div>
            </div>
          )}
          {project.preview === 'resume' && (
            <div className="resume-art">
              <span className="resume-avatar"></span>
              <span className="resume-line resume-line-long"></span>
              <span className="resume-line resume-line-medium"></span>
              <span className="resume-rule"></span>
              <span className="resume-line resume-line-wide"></span>
              <span className="resume-line resume-line-short"></span>
              <span className="resume-line resume-line-wide"></span>
            </div>
          )}
          <span className="project-number">{String(projects.indexOf(project) + 1).padStart(2, '0')}</span>
        </div>

        <div className="project-card-content">
          <span className="project-category">{project.category} development</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>

          <div className="project-tech">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <div className="project-links">
            {project.github ? (
              <a href={project.github} target="_blank" rel="noreferrer">
                Source code <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="project-link-pending">Repository link coming soon</span>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      </motion.div>
    ))}
  </div>

  {filteredProjects.length === 0 && (
    <p className="project-empty-state" role="status">
      No projects match that search. Try another title or technology.
    </p>
  )}
</section>


{/* Education Section */}
<section className="education" id="education">

  <div className="education-heading">
    <p className="section-label">ACADEMIC MILESTONES</p>
    <h2>My Education <span>Journey</span></h2>
    <p className="education-intro">
      From secondary school to my current CSE degree, each milestone is part
      of my learning journey.
    </p>
  </div>

  <ol className="education-timeline">
    {educationJourney.map((stage, index) => (
      <li
        className={`education-entry${index === educationJourney.length - 1 ? ' is-current' : ''}`}
        key={stage.qualification}
      >
        <article className="education-card">
          <div className="education-card-top">
            <span className="edu-year">{stage.period}</span>
            <span className="education-status">
              {stage.status}
            </span>
          </div>

          <h3>{stage.qualification}</h3>
          <h4>{stage.institution}</h4>
          <p>{stage.description}</p>

          <div className="education-score">
            <div className="education-score-label">
              <span>Percentage</span>
              <strong>{stage.score}</strong>
            </div>
            <div
              className="education-score-track"
              role="img"
              aria-label={`${stage.score} score`}
            >
              <span style={{ width: stage.score }}></span>
            </div>
          </div>
        </article>

        <span className="education-marker" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </li>
    ))}
  </ol>
</section>

{/* Achievements Section */}
<section className="achievements" id="achievements">

  <p className="section-label">MILESTONES</p>
  <h2>My <span>Achievements</span></h2>

  <div className="achievement-grid">

    <div className="achievement-card">
      <h3>Hackathons</h3>
      <p>Participated in collaborative hackathon projects.</p>
    </div>

    <div className="achievement-card">
      <h3>DSA Practice</h3>
      <p>Continuously improving problem-solving skills.</p>
    </div>

    <div className="achievement-card">
      <h3>AI Projects</h3>
      <p>Exploring AI agents and practical AI applications.</p>
    </div>

  </div>
</section>

{/* Contact Section */}
<section className="contact" id="contact">

  <div className="contact-heading">
    <div>
      <p className="section-label">GET IN TOUCH</p>
      <h2>Let's <span>Connect</span></h2>
    </div>
    <p className="contact-description">
      Have an idea, a project, or an opportunity? Send a message and let's start a conversation.
    </p>
  </div>

  <div className="contact-container">

    <div className="contact-info">
      <p className="contact-kicker">OPEN TO A CONVERSATION</p>
      <h3>Let&apos;s make something meaningful.</h3>
      <p className="contact-info-description">
        I&apos;m always happy to connect with people who enjoy building thoughtful things with technology.
      </p>

      <div className="contact-socials">
        <a
          className="contact-social-link"
          href="https://www.linkedin.com/in/sanga-keerthana-a9b259320"
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact-social-mark" aria-hidden="true">in</span>
          <span className="contact-social-copy">
            <span>PROFESSIONAL NETWORK</span>
            <strong>LinkedIn</strong>
          </span>
          <span className="contact-social-arrow" aria-hidden="true">↗</span>
        </a>

        <a
          className="contact-social-link"
          href="https://github.com/keerthanasanga"
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact-social-mark" aria-hidden="true">GH</span>
          <span className="contact-social-copy">
            <span>CODE &amp; PROJECTS</span>
            <strong>GitHub</strong>
          </span>
          <span className="contact-social-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>

    <form className="contact-form" onSubmit={handleSubmit}>

      <div className="contact-form-heading">
        <p className="contact-kicker">SEND A MESSAGE</p>
        <h3>Tell me about your idea</h3>
        <p>Fill in the details below and I&apos;ll be in touch.</p>
      </div>

      <div className="contact-fields">
        <label className="contact-field">
          <span>Your name</span>
          <input
            type="text"
            name="name"
            placeholder="Jane Doe"
            value={formData.name}
            onChange={handleChange}
            required
            minLength={2}
          />
        </label>

        <label className="contact-field">
          <span>Your email</span>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label className="contact-field contact-field-full">
          <span>Subject</span>
          <input
            type="text"
            name="subject"
            placeholder="What would you like to discuss?"
            value={formData.subject}
            onChange={handleChange}
            required
            minLength={3}
          />
        </label>

        <label className="contact-field contact-field-full">
          <span>Your message</span>
          <textarea
            name="message"
            placeholder="Share a few details..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            minLength={10}
          />
        </label>
      </div>

      <button className="contact-submit" type="submit" disabled={loading}>
        <span>{loading ? 'Sending...' : 'Send Message'}</span>
        {!loading && <span aria-hidden="true">↗</span>}
      </button>

      {status && (
        <p className="contact-status" role="status">
          {status}
        </p>
      )}

    </form>

  </div>
</section>

{/* Footer */}
<footer className="footer">
  <h3>KS.</h3>
  <p>Designed and developed by Keerthana Sanga.</p>
  <p>© 2026 All Rights Reserved.</p>
</footer>

    </div>
  );
}

export default App;
