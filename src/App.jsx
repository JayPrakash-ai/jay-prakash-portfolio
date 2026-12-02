import './App.css'

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2 className="logo">Jay<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Jay Prakash</span>
          </h1>

          <h2>Full Stack Developer</h2>

          <p className="description">
            I am a Computer Science student passionate about building
            modern web applications and solving real-world problems
            through technology.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">
              View My Projects
            </a>

            <a href="#contact" className="btn secondary">
              Contact Me
            </a>

            <a href="/resume.pdf" download="Jay_Prakash_Kumar.pdf" className="btn secondary">
            Download Resume ↓
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/" target="_blank">
              GitHub ↗
            </a>

            <a href="https://linkedin.com/" target="_blank">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="profile-circle">JP</div>
          <h3>Jay Prakash Kumar</h3>
          <p>Developer | Student | Tech Enthusiast</p>

          <div className="card-line"></div>

          <div className="stats">
            <div>
              <h2>2+</h2>
              <p>Projects</p>
            </div>

            <div>
              <h2>5+</h2>
              <p>Technologies</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <p className="section-tag">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>

        <p>
          I am currently pursuing B.Tech in Computer Science and Engineering.
          I enjoy learning new technologies, developing websites, and
          creating practical software projects. My goal is to become
          a skilled Software Engineer.
        </p>
      </section>

      <section className="skills" id="skills">
        <p className="section-tag">WHAT I WORK WITH</p>
        <h2>My <span>Skills</span></h2>

        <div className="skill-list">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Java</span>
          <span>DSA</span>
          <span>Node.js</span>
          <span>PostgreSQL</span>
        </div>
      </section>

      <section className="projects" id="projects">
        <p className="section-tag">MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>

        <div className="project-grid">
          <div className="project-card">
            <h3>AI Resume Coach</h3>
            <p>
              A full-stack resume analysis platform that compares
              resumes with job descriptions, identifies matching
              and missing skills, and provides a match percentage.
            </p>
            <p className="tech">
              React · Node.js · Express.js · PostgreSQL
            </p>
            <a
              href="https://github.com/JayPrakash-ai/AI-Resume-Coach"
              target="_blank"
              rel="noopener noreferrer"
            >
             GitHub →
            </a>
          </div>

          <div className="project-card">
            <h3>ShopSphere</h3>
            <p>
                A full-stack e-commerce marketplace featuring
                product browsing, cart, checkout, order tracking,
                and admin order management.
            </p>
            <p className="tech">
              React · Node.js · Express.js · PostgreSQL
            </p>
            <a
               href="https://github.com/JayPrakash-ai/shopsphere-Ecommerce"
               target="_blank"
               rel="noopener noreferrer"
            >
              GitHub →
            </a>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="section-tag">LET'S CONNECT</p>
        <h2>Contact <span>Me</span></h2>

        <div className="hero-buttons">
          <a
             href="https://github.com/JayPrakash-ai"
             target="_blank"
             rel="noopener noreferrer"
             className="btn secondary"
          >
           GitHub ↗
          </a>

          <a
            href="https://linkedin.com/in/jay-prakash-kumar-298a26275"
            target="_blank"
            rel="noopener noreferrer"
            className="btn secondary"
          >
           LinkedIn ↗
          </a>
        </div>

        <p>
          I am open to internships, opportunities, collaborations,
          and learning experiences.
        </p>

        <a className="btn primary" href="mailto:your-email@gmail.com">
          Send Me an Email
        </a>
      </section>

      <footer>
        <p>© 2026 Jay Prakash Kumar | Built with React</p>
      </footer>
    </div>
  )
}

export default App