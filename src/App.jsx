import { useEffect } from 'react';

const links = {
  github: 'https://github.com/CodeRish11',
  linkedin: 'https://www.linkedin.com/in/rishabh-gupta-296a99266/',
  email: 'mailto:rishabhgupta7490@gmail.com',
  resume: '/Rishabh-Gupta-Resume.pdf',
  jobshieldLive: 'https://jobshield-ivory.vercel.app',
  jobshieldGithub: 'https://github.com/CodeRish11/jobshield',
  brainGithub: 'https://github.com/CodeRish11/brain-stroke-ai',
};

const skills = [
  {
    title: 'Languages',
    icon: '</>',
    items: ['Java', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    icon: 'API',
    items: ['Spring Boot', 'REST APIs', 'Spring Data JPA', 'Maven'],
  },
  {
    title: 'Frontend',
    icon: 'UI',
    items: ['React', 'Vite', 'Responsive Design', 'Component-Based UI'],
  },
  {
    title: 'Database & Tools',
    icon: 'DB',
    items: ['MySQL', 'Git', 'GitHub', 'VS Code', 'Vercel', 'Render'],
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  );
}

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site">
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      <header className="nav-wrap">
        <nav className="nav" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Rishabh Gupta home">
            <span className="brand-mark">RG</span>
            <span>Rishabh Gupta</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#journey">Journey</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-resume" href={links.resume} target="_blank" rel="noreferrer">
            Resume <Arrow />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy reveal visible">
            <div className="availability">
              <span className="pulse-dot" />
              Final-year student · Open to internships & fresher roles
            </div>
            <p className="eyebrow">Full-Stack Developer</p>
            <h1>
              I build practical web apps with <span>Java, Spring Boot</span> & React.
            </h1>
            <p className="hero-text">
              I’m Rishabh Gupta, a final-year Computer Engineering student from Pune.
              I turn real problems into deployed projects — including JobShield, a live
              fake job and internship scam detector.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <a className="button secondary" href={links.resume} target="_blank" rel="noreferrer">
                Download resume
              </a>
            </div>
            <div className="social-row" aria-label="Social links">
              <a href={links.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
              <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
              <a href={links.email}>Email <Arrow /></a>
            </div>
            <div className="proof-row">
              <div><strong>1</strong><span>Live full-stack project</span></div>
              <div><strong>3</strong><span>Projects showcased</span></div>
              <div><strong>2027</strong><span>B.E. graduation</span></div>
            </div>
          </div>

          <div className="hero-visual reveal visible">
            <div className="photo-card">
              <img src="/images/rishabh-gupta.jpg" alt="Rishabh Gupta" />
              <div className="photo-caption">
                <div>
                  <strong>Rishabh Gupta</strong>
                  <span>Pune, India</span>
                </div>
                <span className="status-pill">Building & learning</span>
              </div>
            </div>
            <div className="floating-card stack-card">
              <span className="mini-label">My core stack</span>
              <div className="chip-row">
                <span>Java</span><span>Spring Boot</span><span>React</span><span>MySQL</span>
              </div>
            </div>
            <div className="floating-card flow-card">
              <span>React UI</span><b>→</b><span>REST API</span><b>→</b><span>MySQL</span>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div>
            <span>JAVA</span><i>✦</i><span>SPRING BOOT</span><i>✦</i><span>REACT</span><i>✦</i>
            <span>MYSQL</span><i>✦</i><span>REST APIs</span><i>✦</i><span>GIT & GITHUB</span><i>✦</i>
            <span>JAVA</span><i>✦</i><span>SPRING BOOT</span><i>✦</i><span>REACT</span><i>✦</i>
            <span>MYSQL</span><i>✦</i><span>REST APIs</span><i>✦</i><span>GIT & GITHUB</span><i>✦</i>
          </div>
        </div>

        <section className="section" id="about">
          <SectionHeading
            eyebrow="About me"
            title="A fresher who learns by building real things."
            text="My focus is simple: understand the problem, build a clean solution, deploy it, and be able to explain every important part in an interview."
          />
          <div className="about-grid">
            <article className="info-card reveal">
              <span className="card-number">01</span>
              <h3>Backend first</h3>
              <p>Java and Spring Boot for REST APIs, business logic and database-backed applications.</p>
            </article>
            <article className="info-card reveal">
              <span className="card-number">02</span>
              <h3>Clean frontend</h3>
              <p>React interfaces that are responsive, easy to use and connected to real APIs.</p>
            </article>
            <article className="info-card reveal">
              <span className="card-number">03</span>
              <h3>Honest progress</h3>
              <p>Live projects are labelled live. Work in progress is labelled clearly — no inflated claims.</p>
            </article>
          </div>
        </section>

        <section className="section" id="projects">
          <SectionHeading
            eyebrow="Selected work"
            title="Projects with working proof."
            text="Click the live demo or GitHub repository and verify the work yourself."
          />

          <article className="project-card featured reveal">
            <div className="project-media browser-frame">
              <div className="browser-bar"><span /><span /><span /><em>jobshield-ivory.vercel.app</em></div>
              <img src="/images/jobshield-home.jpg" alt="JobShield application home screen" />
            </div>
            <div className="project-copy">
              <div className="project-meta"><span className="live-pill">● Live project</span><span>Full-stack</span></div>
              <h3>JobShield</h3>
              <p className="project-subtitle">Fake Job & Internship Scam Detector</p>
              <p>
                Paste a job or internship offer and JobShield checks warning signs such as
                registration fees, suspicious contact details and unrealistic promises. It
                returns a risk score with clear reasons.
              </p>
              <div className="chip-row">
                <span>React</span><span>Spring Boot</span><span>Java</span><span>MySQL</span><span>REST API</span>
              </div>
              <details>
                <summary>How it works</summary>
                <p>
                  React sends the offer text to a Spring Boot REST API. The backend applies
                  weighted risk rules, saves the check through JPA/MySQL and returns the
                  score, risk level and reasons. The score is a risk estimate, not proof
                  that an offer is genuine or fake. The free backend may take about a minute
                  to wake up on the first check.
                </p>
              </details>
              <div className="project-actions">
                <a className="button primary small" href={links.jobshieldLive} target="_blank" rel="noreferrer">Live demo <Arrow /></a>
                <a className="button secondary small" href={links.jobshieldGithub} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
              </div>
            </div>
          </article>

          <div className="project-grid">
            <article className="project-card reveal">
              <div className="project-visual brain-visual" aria-hidden="true">
                <div className="scan-ring ring-one" />
                <div className="scan-ring ring-two" />
                <div className="scan-core">CT</div>
                <span className="visual-tag">ResNet18 · Grad-CAM</span>
              </div>
              <div className="project-copy">
                <div className="project-meta"><span className="progress-pill">In progress</span><span>Final-year project</span></div>
                <h3>Brain Stroke Detection</h3>
                <p className="project-subtitle">AI-Based Detection & Lesion Localization Using CT Images</p>
                <p>
                  A four-member research prototype for classifying brain CT images into
                  No Stroke, Ischemic Stroke and Hemorrhagic Stroke, with explainability
                  support for reviewing model focus areas.
                </p>
                <div className="chip-row"><span>Python</span><span>ResNet18</span><span>FastAPI</span><span>React</span></div>
                <details>
                  <summary>My contribution</summary>
                  <p>
                    I am Member 1 — Classification. My work includes dataset collection and
                    integration, duplicate removal, preprocessing and classification
                    experimentation. Backend model integration is still in progress, so this
                    is presented as a research prototype, not a medical diagnosis tool.
                  </p>
                </details>
                <div className="project-actions">
                  <a className="button secondary small" href={links.brainGithub} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
                </div>
              </div>
            </article>

            <article className="project-card reveal">
              <div className="project-visual ngo-visual" aria-hidden="true">
                <div className="ngo-window">
                  <span className="ngo-logo">InAmigos</span>
                  <strong>Uniting Minds<br />for Change</strong>
                  <div className="ngo-lines"><span /><span /><span /></div>
                  <em>Projects · Gallery · Get Involved</em>
                </div>
              </div>
              <div className="project-copy">
                <div className="project-meta"><span className="task-pill">Internship task</span><span>Frontend</span></div>
                <h3>NGO Awareness Webpage</h3>
                <p className="project-subtitle">InAmigos Foundation — AI Web Development Internship</p>
                <p>
                  A responsive awareness webpage presenting the foundation’s mission,
                  projects, gallery and ways to get involved, built as my first internship task.
                </p>
                <div className="chip-row"><span>HTML</span><span>CSS</span><span>Responsive Design</span></div>
                <details>
                  <summary>What I built</summary>
                  <p>
                    I structured the page into hero, about, mission and vision, project,
                    gallery and get-involved sections, then styled it with a consistent
                    colour system, typography and mobile-friendly layout.
                  </p>
                </details>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="skills">
          <SectionHeading
            eyebrow="Skills"
            title="Tools I use to build and ship."
            text="Grouped by how they work together in a real full-stack application."
          />
          <div className="skills-grid">
            {skills.map((group) => (
              <article className="skill-card reveal" key={group.title}>
                <div className="skill-icon">{group.icon}</div>
                <h3>{group.title}</h3>
                <div className="chip-row">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="journey">
          <SectionHeading eyebrow="Journey" title="Education, internship & certification." />
          <div className="timeline">
            <article className="timeline-item reveal">
              <span className="timeline-dot" />
              <div className="timeline-date">Current</div>
              <div>
                <h3>AI Web Development Intern</h3>
                <p className="timeline-place">InAmigos Foundation</p>
                <p>Building web pages and completing practical internship tasks, starting with an NGO awareness webpage using HTML and CSS.</p>
              </div>
            </article>
            <article className="timeline-item reveal">
              <span className="timeline-dot" />
              <div className="timeline-date">2023 — 2027</div>
              <div>
                <h3>B.E. Computer Engineering</h3>
                <p className="timeline-place">ISBM College of Engineering, Pune · SPPU</p>
                <p>Final-year student with a CGPA of 7.49, focused on full-stack development, DSA and GATE preparation.</p>
              </div>
            </article>
            <article className="timeline-item reveal">
              <span className="timeline-dot" />
              <div className="timeline-date">Certification</div>
              <div>
                <h3>IBM Certification in Artificial Intelligence & Development</h3>
                <p className="timeline-place">IBM</p>
                <p>Foundation in AI concepts and development practices, applied through project-based learning.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="contact-section reveal" id="contact">
          <p className="eyebrow">Let’s connect</p>
          <h2>Looking for a motivated fresher who builds?</h2>
          <p>
            I’m interested in software development internships and fresher opportunities
            where I can contribute with Java, Spring Boot, React and MySQL — and keep learning fast.
          </p>
          <div className="hero-actions center">
            <a className="button primary" href={links.email}>Email me <Arrow /></a>
            <a className="button secondary" href={links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <Arrow /></a>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 Rishabh Gupta</span>
        <span>Built with React · Deployed on Vercel</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
