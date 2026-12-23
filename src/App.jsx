
import './App.css';
import Hero3D from './Hero3D';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [formData, setFormData] = useState({
  name: '',
  email: '',
  subject: '',
  message: ''
});

const [activeSection, setActiveSection] = useState('home');
const [menuOpen, setMenuOpen] = useState(false);
const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Education', id: 'education' },
  { name: 'Achievements', id: 'achievements' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' }
];  

const projects = [
  {
    title: "Library Management System",
    description:
      "A system to manage books, student records, book issuing, and returns efficiently.",
    technologies: ["Java", "MySQL", "HTML", "CSS"],
    github: "YOUR_GITHUB_REPOSITORY_LINK",
    demo: "",
  },
  {
    title: "Tic Tac Toe",
    description:
      "An interactive Tic Tac Toe game with a clean interface and game-winning logic.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "YOUR_GITHUB_REPOSITORY_LINK",
    demo: "",
  },
  {
    title: "Resume Craft",
    description:
      "A project designed to help users create and organize professional resumes.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "YOUR_GITHUB_REPOSITORY_LINK",
    demo: "",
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
      'http://127.0.0.1:8000/api/contact',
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
              Explore My Work
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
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

{/* Skills Section */}
<section className="skills" id="skills">

  <p className="section-label">WHAT I WORK WITH</p>
  <h2>My <span>Skills</span></h2>

  <motion.div
    className="skills-grid"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.15
        }
      }
    }}
  >
    {[
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Java',
      'SQL',
      'Git',
      'GitHub'
    ].map((skill) => (
      <motion.div
        className="skill-card"
        key={skill}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: { opacity: 1, y: 0 }
        }}
        transition={{ duration: 0.5 }}
        whileHover={{ scale: 1.08 }}
      >
        {skill}
      </motion.div>
    ))}
  </motion.div>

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

  <div className="projects-grid">
    {projects.map((project, index) => (
      <motion.div
        className="project-card"
        key={project.title}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.15 }}
        whileHover={{ y: -12, scale: 1.02 }}
      >
        <div className="project-number">
          0{index + 1}
        </div>

        <div className="project-card-content">
          <h3>{project.title}</h3>
          <p>{project.description}</p>

          <div className="project-tech">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <div className="project-links">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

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
</section>


{/* Education Section */}
<section className="education" id="education">

  <p className="section-label">MY JOURNEY</p>
  <h2>My <span>Education</span></h2>

  <div className="education-container">

    <div className="education-card">
      <span className="edu-year">Currently Pursuing</span>
      <h3>Bachelor of Technology</h3>
      <h4>Computer Science and Engineering</h4>
      <p>
        Building strong foundations in programming,
        data structures, software development and
        computer science fundamentals.
      </p>
    </div>

    <div className="education-card">
      <span className="edu-year">Previous Education</span>
      <h3>Intermediate</h3>
      <p>
        Add your college name, stream and completion year here.
      </p>
    </div>

  </div>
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

  <p className="section-label">GET IN TOUCH</p>

  <h2>Let's Work <span>Together</span></h2>

  <p className="contact-description">
    Have an idea or an opportunity? I'd love to
    connect and discuss it with you.
  </p>

  <div className="contact-container">

    <div className="contact-info">
      <h3>Let's Connect</h3>

      <p>Email: YOUR_EMAIL@gmail.com</p>

      <a
        href="https://www.linkedin.com/in/sanga-keerthana-a9b259320"
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn Profile ↗
      </a>

      <a
        href="https://github.com/keerthanasanga"
        target="_blank"
        rel="noreferrer"
      >
        GitHub Profile ↗
      </a>
    </div>

    <form className="contact-form" onSubmit={handleSubmit}>

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        required
        minLength={2}
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="subject"
        placeholder="Subject"
        value={formData.subject}
        onChange={handleChange}
        required
        minLength={3}
      />

      <textarea
        name="message"
        placeholder="Your Message"
        rows="5"
        value={formData.message}
        onChange={handleChange}
        required
        minLength={10}
      />

      <button type="submit" disabled={loading}>
        {loading ? 'Sending...' : 'Send Message'}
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
