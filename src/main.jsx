import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Github, Linkedin, Mail, Code2, BrainCircuit,
  Database, Monitor, Award, BriefcaseBusiness, GraduationCap,
  ExternalLink, Sparkles, Menu
} from "lucide-react";
import "./style.css";

const PROFILE = {
  name: "Inba Shree S",
  email: "inbashree26@gmail.com",
  github: "https://github.com/InbaShree21-ipt",
  // Confirm this LinkedIn URL from the profile's Share profile option if it does not open.
  linkedin: "https://www.linkedin.com/in/inba-shree-s-417532375",
};

const skills = [
  { name: "Java", icon: Code2, group: "Programming" },
  { name: "Python", icon: Code2, group: "Programming" },
  { name: "JavaScript", icon: Code2, group: "Programming" },
  { name: "React", icon: Monitor, group: "Frontend" },
  { name: "HTML & CSS", icon: Monitor, group: "Frontend" },
  { name: "Tailwind CSS", icon: Monitor, group: "Frontend" },
  { name: "Spring Boot", icon: Database, group: "Backend" },
  { name: "MongoDB", icon: Database, group: "Database" },
  { name: "Machine Learning", icon: BrainCircuit, group: "AI & ML" },
];

const projects = [
  {
    number: "01",
    title: "HeartCare AI Pro",
    category: "Machine Learning · Healthcare",
    description: "A machine-learning based application that predicts heart disease risk from user-provided health parameters and presents the result through an accessible interface.",
    tags: ["Python", "Machine Learning", "Streamlit"],
    link: PROFILE.github,
  },
  {
    number: "02",
    title: "Disaster Damage Assessment",
    category: "Deep Learning · Computer Vision",
    description: "An image-based disaster damage assessment project designed to classify building damage levels and support faster post-disaster analysis.",
    tags: ["Python", "CNN", "Hugging Face"],
    link: PROFILE.github,
  },
  {
    number: "03",
    title: "Student Task Manager",
    category: "Full Stack · Web Application",
    description: "A task management interface for students to organize tasks, track pending and completed work, and view progress through a dashboard.",
    tags: ["React", "JavaScript", "REST API"],
    link: PROFILE.github,
  },
  {
    number: "04",
    title: "Vehicle Fault Diagnosis",
    category: "Agentic AI · Predictive Maintenance",
    description: "An AI-assisted vehicle fault diagnosis concept combining OBD-II information, machine learning and retrieval-augmented guidance with regional-language support.",
    tags: ["Python", "FastAPI", "React", "AI"],
    link: PROFILE.github,
  },
];

const credentials = [
  {
    title: "Programming in Java — Elite + Silver",
    issuer: "NPTEL",
    detail: "Completed the NPTEL Java course with an Elite + Silver certification.",
  },
  {
    title: "Oracle Cloud Infrastructure AI Foundations",
    issuer: "Oracle",
    detail: "Completed the Oracle OCI AI Foundations learning path.",
  },
  {
    title: "Cybersecurity Essentials",
    issuer: "Cisco",
    detail: "Completed Cisco Cybersecurity Essentials training.",
  },
  {
    title: "Agentic AI — RAG & Multi-Agent Systems",
    issuer: "IT FlexSolution",
    detail: "Hands-on training covering retrieval-augmented generation and multi-agent concepts.",
  },
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const nav = [
    ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"],
    ["Journey", "#journey"], ["Contact", "#contact"],
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">IS</span><span>Inba Shree<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu size={21}/></button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse"/> COMPUTER SCIENCE ENGINEERING STUDENT</div>
            <p className="hero-kicker">Hello, I'm</p>
            <h1>Inba Shree <span>S.</span></h1>
            <h2>Building thoughtful digital experiences.</h2>
            <p className="hero-description">I enjoy turning ideas into useful applications through web development, programming and machine learning. I'm always learning, experimenting and building.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button secondary" href={`mailto:${PROFILE.email}`}>Contact me <Mail size={16}/></a>
            </div>
            <div className="social-row">
              <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>
              <a href={`mailto:${PROFILE.email}`}><Mail size={18}/> Email</a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract developer illustration">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="hero-glow"/>
            <div className="code-card">
              <div className="code-card-top"><span/><span/><span/><small>developer.js</small></div>
              <div className="code-lines">
                <p><i>const</i> developer = {"{"}</p>
                <p className="indent">name: <b>"Inba Shree"</b>,</p>
                <p className="indent">passion: <b>"Building"</b>,</p>
                <p className="indent">focus: [</p>
                <p className="indent deeper"><b>"Web Development"</b>,</p>
                <p className="indent deeper"><b>"AI & ML"</b></p>
                <p className="indent">]</p>
                <p>{"}"};</p>
                <p className="code-comment">// keep learning ✨</p>
              </div>
            </div>
            <div className="floating-chip chip-code"><Code2 size={17}/> Clean code</div>
            <div className="floating-chip chip-ai"><BrainCircuit size={17}/> AI curious</div>
            <div className="hero-stamp"><Sparkles size={18}/><span>Curious mind.<br/>Creative builder.</span></div>
          </div>
          <a className="scroll-hint" href="#about"><span/> Scroll to explore</a>
        </section>

        <section className="section-wrap content-section" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curiosity meets code." text="A growing developer focused on learning by building."/>
          <div className="about-grid">
            <div className="about-card about-main">
              <span className="card-icon"><GraduationCap size={22}/></span>
              <h3>Learning today. Creating for tomorrow.</h3>
              <p>I'm a third-year Computer Science and Engineering student with an interest in software development, full-stack applications and AI-powered solutions. I like exploring how technology can solve practical problems and enjoy improving my skills through hands-on projects.</p>
              <p>My approach is simple: stay curious, understand the fundamentals, build consistently and keep growing.</p>
            </div>
            <div className="about-card stat-card"><span className="stat-number">03</span><span className="stat-label">Year of engineering</span><span className="stat-rule"/></div>
            <div className="about-card stat-card"><span className="stat-number">09+</span><span className="stat-label">Technical skills explored</span><span className="stat-rule"/></div>
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <SectionHeading eyebrow="WHAT I WORK WITH" title="My technical toolkit." text="Technologies and concepts I'm learning and using to build projects."/>
          <div className="skills-grid">
            {skills.map(({name, icon: Icon, group}) => (
              <div className="skill-card" key={name}><span className="skill-icon"><Icon size={20}/></span><div><strong>{name}</strong><small>{group}</small></div><ArrowUpRight className="skill-arrow" size={16}/></div>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title="Projects with purpose." text="A selection of academic and personal project work across web development and AI."/>
          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-top"><span className="project-number">{project.number}</span><a href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><ArrowUpRight size={20}/></a></div>
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">Explore project <ExternalLink size={14}/></a>
              </article>
            ))}
          </div>
          <p className="project-note">Project links currently point to the GitHub profile. Update each project link with its individual repository URL when available.</p>
        </section>

        <section className="section-wrap content-section" id="journey">
          <SectionHeading eyebrow="LEARNING & GROWTH" title="My learning journey." text="Certifications and training that have helped me strengthen my technical foundation."/>
          <div className="timeline">
            {credentials.map((item, index) => (
              <div className="timeline-item" key={item.title}>
                <div className="timeline-marker"><Award size={18}/></div>
                <div className="credential-card"><div className="credential-index">0{index + 1}</div><div><span className="credential-issuer">{item.issuer}</span><h3>{item.title}</h3><p>{item.detail}</p></div></div>
              </div>
            ))}
          </div>
          <div className="journey-note"><BriefcaseBusiness size={21}/><p><strong>Always expanding my experience.</strong><br/>I value practical learning, collaborative work and opportunities to apply technology to real-world challenges.</p></div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-panel">
            <div className="contact-orb"/>
            <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
            <h2>Let's build something<br/><span>meaningful together.</span></h2>
            <p>I'm open to connecting, learning and exploring opportunities in software development.</p>
            <a className="button primary" href={`mailto:${PROFILE.email}`}>Say hello <ArrowUpRight size={17}/></a>
            <div className="contact-links">
              <a href={`mailto:${PROFILE.email}`}><Mail size={17}/>{PROFILE.email}</a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={17}/>GitHub</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/>LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">IS</span><span>Inba Shree<span className="brand-dot">.</span></span></a><p>Designed with curiosity and built with code.</p><span>© {new Date().getFullYear()} Inba Shree S</span></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);