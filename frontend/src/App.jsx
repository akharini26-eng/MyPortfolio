
import './App.css';
import { useState } from "react";
import SmartAttend from "./pages/SmartAttend";
import TaskFlow from "./pages/TaskFlow";
import LearnHub from "./pages/LearnHub";
import AIResumeAnalyzer from "./pages/AIResumeAnalyzer";
import ScribbleHAB from "./pages/ScribbleHAB";

function AppRouter() {
  const path = window.location.pathname;

  if (path === "/smartattend") {
    return <SmartAttend />;
  }
  if (path === "/taskflow") {
    return <TaskFlow />;
  }
  if (path === "/learnhub") {
    return <LearnHub />;
  }
  if (path === "/ai-resume-analyzer") {
    return <AIResumeAnalyzer />;
  }
  if (path === "/scribble-hab") {
    return <ScribbleHAB />;
  }

  return <App />;
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [contactStatus, setContactStatus] = useState("");

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://myportfolio-backend-mjkr.onrender.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(contactData)
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setContactStatus("Thank you for reaching out! Your message has been sent successfully. I'll get back to you soon.");
      setContactData({ name: "", email: "", message: "" });

    } catch (error) {
      setContactStatus("Something went wrong. Please try again later.");
    }
  };
  return (
    <div className="portfolio">

       {/* Navigation */}
            
      <nav className="navbar">
        <h2 className="logo">
          Portfolio<span>.</span>
        </h2>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
          <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
          <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
          <li><a href="#resume" onClick={() => setMenuOpen(false)}>Resume</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
      </nav>


      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Harini</span>
          </h1>

          <h2>Aspiring Software Developer</h2>

          <p className="description">
            I'm an Electronics and Communication Engineering
            student passionate about software development.
            I enjoy building applications and turning creative
            ideas into practical solutions.
          </p>

          <div className="hero-actions">

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                View Projects
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/akharini26-eng"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/harini-ak-b28b6a41a"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>

          </div>
          
        </div>

        <div className="hero-image">
          <div className="profile-circle">
            H
          </div>
        </div>
      </section>


      {/* About Section */}
      <section className="about" id="about">

        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-container">

          <div className="about-text">
            <h3>Building Ideas Into Digital Experiences</h3>

            <p>
              Hello! I'm Harini, an Electronics and Communication
              Engineering student with a strong interest in software
              development.
            </p>

            <p>
              I enjoy developing web applications, solving problems
              and learning new technologies. I have worked on projects
              using Java, Python, Spring Boot, MySQL and modern web
              technologies.
            </p>

            <p>
              My goal is to become a skilled software developer and
              build useful applications that solve real-world problems.
            </p>
          </div>

          <div className="about-details">

            <div className="detail-card">
              <h4>Education</h4>
              <p>B.E. Electronics and Communication Engineering</p>
            </div>

            <div className="detail-card">
              <h4>Career Interest</h4>
              <p>Software Development</p>
            </div>

            <div className="detail-card">
              <h4>Focus</h4>
              <p>Full Stack Development</p>
            </div>

            <div className="detail-card">
              <h4>Goal</h4>
              <p>Software Developer</p>
            </div>

          </div>

        </div>

      </section>


      {/* Skills Section */}
      <section className="skills" id="skills">

        <div className="section-heading">
          <p>WHAT I WORK WITH</p>
          <h2>My <span>Skills</span></h2>
        </div>

        <div className="skills-container">

          <div className="skill-card">
            <div className="skill-icon">☕</div>
            <h3>Java</h3>
            <p>Object-Oriented Programming</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🐍</div>
            <h3>Python</h3>
            <p>Programming and Development</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🍃</div>
            <h3>Spring Boot</h3>
            <p>Backend Development</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🗄️</div>
            <h3>MySQL</h3>
            <p>Database Management</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🌐</div>
            <h3>HTML & CSS</h3>
            <p>Web Page Design</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">⚡</div>
            <h3>JavaScript</h3>
            <p>Interactive Web Development</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">⚛️</div>
            <h3>React</h3>
            <p>Frontend Development</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🔧</div>
            <h3>Git & GitHub</h3>
            <p>Version Control</p>
          </div>

        </div>

      </section>


      
      {/* Projects Section */}
      <section className="projects" id="projects">

        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>Featured <span>Projects</span></h2>
          <p className="projects-subtitle">
            Some applications I've developed using different technologies.
          </p>
        </div>

        <div className="projects-container">

          <div className="project-card">
            <div className="project-number">01</div>
            <h3>SmartAttend</h3>
            <p>
              A smart attendance management system using facial
              recognition to identify students and automatically
              record attendance through a web dashboard.
            </p>
            <div className="tech-tags">
              <span>Python</span>
              <span>OpenCV</span>
              <span>Flask</span>
              <span>SQLite</span>
            </div>
            <div className="project-buttons">
              <a href="/smartattend" className="view-btn">
                View Project
              </a>

              <a
                href="https://github.com/akharini26-eng/SmartAttend.git"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-number">02</div>
            <h3>TaskFlow</h3>
            <p>
              A task management application that helps users
              organize tasks, track completion and manage their
              daily activities.
            </p>
            <div className="tech-tags">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>MySQL</span>
              <span>JavaScript</span>
            </div>
            <div className="project-buttons">
              <a href="/taskflow" className="view-btn">
                View Project
              </a>

              <a
                href="https://github.com/akharini26-eng/TaskFlow.git"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-number">03</div>
            <h3>LearnHub</h3>
            <p>
              A learning management system with course management,
              student enrollment, quizzes, certificates and
              instructor dashboards.
            </p>
            <div className="tech-tags">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>Thymeleaf</span>
              <span>MySQL</span>
            </div>
            <div className="project-buttons">
              <a href="/learnhub" className="view-btn">
                View Project
              </a>

              <a
                href="https://github.com/akharini26-eng/LearnHub.git"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-number">04</div>
            <h3>AI Resume Analyzer</h3>
            <p>
              A resume analysis application that evaluates skills,
              matches resumes with job descriptions and provides
              improvement suggestions.
            </p>
            <div className="tech-tags">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>MySQL</span>
            </div>
            <div className="project-buttons">
              <a href="/ai-resume-analyzer" className="view-btn">
                View Project
              </a>

              <a
                href="https://github.com/akharini26-eng/AI-Resume-Analyzer.git"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-number">05</div>
            <h3>Scribble HAB</h3>
            <p>
              An e-commerce website concept for a handmade gifts
              business, showcasing products and providing
              an online shopping experience.
            </p>
            <div className="tech-tags">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>MySQL</span>
              <span>HTML</span>
            </div>
            <div className="project-buttons">
              <a href="/scribble-hab" className="view-btn">
                View Project
              </a>

              <a
                href="https://github.com/akharini26-eng/Scribble-HAB.git"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn"
              >
                GitHub
              </a>
            </div>
          </div>

        </div>
      </section>


      {/* Resume Section */}
      <section className="resume" id="resume">

        <div className="resume-content">

          <p className="resume-label">MY PROFESSIONAL PROFILE</p>

          <h2>Want to Know More <span>About Me?</span></h2>

          <p>
            Explore my educational background, technical skills,
            projects and development journey through my resume.
          </p>

          <a
            href="/resume/Harini_Resume.pdf"
            className="resume-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume ↗
          </a>

          <a
            href="/resume/Harini_Resume.pdf"
            className="resume-download"
            download
          >
            Download Resume ↓
          </a>

        </div>

      </section>


      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="contact-container">
          <p className="section-label">GET IN TOUCH</p>

          <h2>Let's Work <span>Together</span></h2>

          <p className="contact-description">
            I'm always interested in learning, collaborating,
            and exploring new software development opportunities.
            Feel free to connect with me!
          </p>

          <div className="contact-details">
            <a href="mailto:ak.harini26@gmail.com">
              <span>✉</span>
              ak.harini26@gmail.com
            </a>

            <a href="tel:+919442229254">
              <span>☎</span>
              +91 9442229254
            </a>

            <a
              href="https://www.linkedin.com/in/harini-ak-b28b6a41a"
              target="_blank"
              rel="noreferrer"
            >
              <span>in</span>
              LinkedIn Profile
            </a>

            <a
              href="https://github.com/akharini26-eng"
              target="_blank"
              rel="noreferrer"
            >
              <span>⌘</span>
              GitHub Profile
            </a>
          </div>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=ak.harini26@gmail.com"
            className="contact-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Send Me an Email ↗
          </a>
        </div>

        <form className="contact-form" onSubmit={handleContactSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            value={contactData.name}
            onChange={(e) =>
              setContactData({ ...contactData, name: e.target.value })
            }
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={contactData.email}
            onChange={(e) =>
              setContactData({ ...contactData, email: e.target.value })
            }
            required
          />

          <textarea
            placeholder="Your Message"
            value={contactData.message}
            onChange={(e) =>
              setContactData({ ...contactData, message: e.target.value })
            }
            required
          />

          <button type="submit" className="contact-btn">
            Send Message
          </button>

          {contactStatus && <p>{contactStatus}</p>}

        </form>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-container">

          <div className="footer-logo">
            <h2>Harini<span>.</span></h2>
            <p>Aspiring Software Developer</p>
          </div>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#resume">Resume</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-socials">
            <a
              href="https://github.com/akharini26-eng"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/harini-ak-b28b6a41a"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>

          <div className="footer-bottom">
            <p>© Harini Karthikeyan. All Rights Reserved.</p>
            <p>Designed and Developed with ❤️</p>
          </div>

        </div>
      </footer>

      <button
        className="scroll-top"
        onClick={() => window.scrollTo({
          top: 0,
          behavior: "smooth"
        })}
        aria-label="Scroll to top"
      >
        ↑
      </button>

    </div>
  );
}

export default AppRouter;