
import './App.css';
import Hero3D from './Hero3D';
import { motion } from 'framer-motion';

function App() {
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

  <p className="about-text">
    I'm Keerthana Sanga, a Computer Science Engineering
    student passionate about technology and software
    development. I enjoy creating websites, learning
    new technologies and solving programming problems.

    My goal is to become a skilled Full Stack Developer
    and build meaningful digital products.
  </p>

  <div className="about-cards">
    <div className="info-card">
      <h3>Education</h3>
      <p>B.Tech - Computer Science Engineering</p>
    </div>

    <div className="info-card">
      <h3>Career Goal</h3>
      <p>Full Stack Developer</p>
    </div>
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

      <a href="https://www.linkedin.com/in/sanga-keerthana-a9b259320"
         target="_blank" rel="noreferrer">
        LinkedIn Profile ↗
      </a>

      <a href="https://github.com/keerthanasanga"
         target="_blank" rel="noreferrer">
        GitHub Profile ↗
      </a>
    </div>

    <form className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        alert("Thanks for reaching out!");
      }}>

      <input type="text" placeholder="Your Name" required />

      <input type="email" placeholder="Your Email" required />

      <textarea placeholder="Your Message" rows="5" required />

      <button type="submit">Send Message</button>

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
