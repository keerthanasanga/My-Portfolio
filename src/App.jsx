
import './App.css';
import Hero3D from './Hero3D';
import { motion } from 'framer-motion';
import { useState } from 'react';
import axios from 'axios';

function App() {
  const [formData, setFormData] = useState({
  name: '',
  email: '',
  subject: '',
  message: ''
});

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
      <nav className="navbar">
        <h2 className="logo">KS.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#achievements">Achievements</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="hire-btn">
          Let's Talk
        </a>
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
      <img src="/keerthana.png" alt="Keerthana Sanga" />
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


{/* Projects Section */}
<section className="projects" id="projects">

  <p className="section-label">MY RECENT WORK</p>
  <h2>Featured <span>Projects</span></h2>

  <p className="projects-description">
    Here are some projects I've worked on
    using different technologies.
  </p>

  <motion.div
  className="projects-grid"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }}
>
    <div className="project-card">
      <div className="project-number">01</div>
      <h3>Carbon Sync</h3>
      <p>
        An AI-powered carbon footprint tracking
        platform that helps users understand and
        reduce their environmental impact.
      </p>
      <div className="tech-stack">
        <span>React</span>
        <span>FastAPI</span>
        <span>Python</span>
      </div>
      <a href="https://github.com/keerthanasanga">
        View Project →
      </a>
    </div>

    <motion.div
  className="project-card"
  variants={{
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  }}
  transition={{ duration: 0.6 }}
>
      <div className="project-number">02</div>
      <h3>Campus Buddy</h3>
      <p>
        An AI-powered campus assistant designed
        to help students get useful information
        and assistance.
      </p>
      <div className="tech-stack">
        <span>Python</span>
        <span>Google ADK</span>
        <span>Gemini</span>
      </div>
      <a href="https://github.com/keerthanasanga">
        View Project →
      </a>
  </motion.div>

    <div className="project-card">
      <div className="project-number">03</div>
      <h3>MemoryGap AI</h3>
      <p>
        An AI-based technical memory system
        designed to preserve and organize
        important project knowledge.
      </p>
      <div className="tech-stack">
        <span>AI</span>
        <span>Web Development</span>
      </div>
      <a href="https://github.com/keerthanasanga">
        View Project →
      </a>
    </div>

</motion.div>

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
