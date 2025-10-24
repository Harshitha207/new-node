export default function Home() {
  return (
    <main>
      <div className="background-illustrations"></div>

      <header>
        <div className="menu">
          <div className="dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
          <div className="dropdown">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Let's Connect</a>
          </div>
        </div>
      </header>

      <section className="hero" id="about">
        <div className="profile-circle">H</div>
        <h1>Harshitha R</h1>
        <h2>Cloud Computing Enthusiast ☁️</h2>
        <p>
          Cloud computing is the backbone of modern digital innovation, offering scalable resources
          and seamless data accessibility globally. With React, Node.js, and AWS, I develop
          interactive, efficient, and cloud-integrated applications that connect people and
          possibilities.
        </p>
      </section>

      <section className="skills" id="skills">
        <h3>Skills</h3>
        <ul>
          <li>☁️ Cloud Computing</li>
          <li>🟢 Node.js</li>
          <li>🖥️ JavaScript & HTML/CSS</li>
          <li>🗄️ MySQL</li>
          <li>☁️ AWS & APIs</li>
        </ul>
      </section>

      <section className="projects" id="projects">
        <h3>Projects</h3>
        <ul>
          <li>
            <strong>1. Cloud Storage Manager</strong> — Web app using Node.js and AWS S3 for
            uploading, organizing, and managing cloud files.
          </li>
          <li>
            <strong>2. React Dashboard</strong> — Interactive cloud-based dashboard built with React
            and Firebase for live data visualization.
          </li>
        </ul>
      </section>

      <section className="contact" id="contact">
        <h3>Let's Connect</h3>
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=harshitha20032015@gmail.com"
          target="_blank"
        >
          📧 Email
        </a>
        <a href="https://www.linkedin.com/in/harshitha-r-5b8195385" target="_blank">
          💼 LinkedIn
        </a>
        <a href="https://github.com/Harshitha207" target="_blank">
          💻 GitHub
        </a>
      </section>

      <footer>© 2025 Harshitha R | Designed with ☁️ & 💖</footer>
    </main>
  );
}
