
import { useState } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    name: "MovieBox",
    category: "Movie Discovery Platform",
    description:
      "A modern platform for discovering movies and TV shows, with a clean interface and smooth browsing experience.",
    link: "https://movie-box-pied.vercel.app/",
  },
  {
    number: "02",
    name: "EstateReach",
    category: "Real Estate Marketing",
    description:
      "A digital real estate marketing experience designed to help property businesses build a stronger online presence.",
    link: "https://estate-reach.vercel.app/",
  },
  {
    number: "03",
    name: "Job Finder",
    category: "Job Search Platform",
    description:
      "A simple platform that helps users explore job opportunities through an accessible and responsive interface.",
    link: "https://job-finder-app-lake.vercel.app/",
  },
  {
    number: "04",
    name: "Fashion App",
    category: "Fashion & E-commerce",
    description:
      "A stylish shopping experience with a modern layout designed for browsing fashion products.",
    link: "https://fashion-app-murex.vercel.app/",
  },
];

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Vite",
  "Tailwind CSS",
  "Responsive Design",
  "Git & GitHub",
];

const PHONE_NUMBER = "+23490725403232";
const WHATSAPP_NUMBER = "23490725403232";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a href="#home" className="nav-logo" onClick={closeMenu}>
        NEXWRLD<span>.</span>
      </a>

      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>

        <a href="#contact" className="mobile-nav-cta" onClick={closeMenu}>
          LET'S TALK <span>↗</span>
        </a>
      </nav>

      <a href="#contact" className="desktop-nav-cta">
        LET'S TALK <span>↗</span>
      </a>

      <button
        className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        <span />
        <span />
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-grid" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="availability">
          <span className="status-dot" />
          AVAILABLE FOR PROJECTS
        </div>

        <p className="hero-intro">HELLO, I'M A DEVELOPER</p>

        <h1>
          Building digital
          <br />
          experiences that
          <br />
          <span>make an impact.</span>
        </h1>

        <p className="hero-description">
          I design and build modern, responsive websites that help businesses
          and ideas stand out in the digital world.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            EXPLORE MY WORK <span>↗</span>
          </a>
          <a href="#contact" className="secondary-button">
            GET IN TOUCH
          </a>
        </div>
      </motion.div>

      <div className="hero-bottom">
        <span>BASED IN NIGERIA</span>
        <span>FRONTEND DEVELOPER</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section" id="about">
      <div className="section-heading">
        <span className="section-label">01 / ABOUT ME</span>
        <h2>
          Turning ideas into
          <br />
          <span>digital experiences.</span>
        </h2>
      </div>

      <div className="about-content">
        <div className="about-left">
          <p className="about-lead">
            I'm a frontend developer focused on creating clean, functional and
            visually appealing websites.
          </p>
        </div>

        <div className="about-right">
          <p>
            I enjoy transforming ideas into real products using modern web
            technologies. My focus is on building websites that look good,
            work smoothly and provide a great experience across devices.
          </p>

          <p>
            I'm constantly learning, improving my skills and taking on
            projects that challenge me to grow as a developer.
          </p>
        </div>
      </div>

      <div className="skills-area">
        <span className="section-label">TOOLS & TECHNOLOGIES</span>
        <div className="skills-list">
          {skills.map((skill) => (
            <span className="skill-tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-heading projects-heading">
        <span className="section-label">02 / SELECTED WORK</span>
        <h2>
          Projects I've
          <br />
          <span>worked on.</span>
        </h2>
        <p>
          A selection of projects built with a focus on design, functionality
          and user experience.
        </p>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <motion.a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="project-card"
            key={project.number}
            whileHover={{ x: 8 }}
            transition={{ duration: 0.2 }}
          >
            <span className="project-number">{project.number}</span>

            <div className="project-info">
              <span className="project-category">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>

            <span className="project-arrow">↗</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello, I would like to discuss a project with you."
  )}`;

  return (
    <section className="contact section" id="contact">
      <span className="section-label">03 / GET IN TOUCH</span>

      <h2>
        Have an idea?
        <br />
        <span>Let's build it.</span>
      </h2>

      <p>
        Have a project in mind or want to work together? Send me a message.
        Let's discuss what we can create.
      </p>

      <div className="contact-actions">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          CHAT ON WHATSAPP <span>↗</span>
        </a>

        <a href={`tel:${PHONE_NUMBER}`} className="secondary-button">
          CALL ME
        </a>
      </div>

      <span className="contact-email">NIGERIA · AVAILABLE WORLDWIDE</span>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-logo">
        NEXWRLD<span>.</span>
      </a>

      <div className="footer-contact">
        <span className="footer-contact-label">GET IN TOUCH</span>
        <a href={`tel:${PHONE_NUMBER}`} className="footer-phone">
          +234 907 254 03232
        </a>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noreferrer"
          className="footer-whatsapp"
        >
          WhatsApp ↗
        </a>
      </div>

      <span className="footer-copyright">
        © {new Date().getFullYear()} NEXWRLD. ALL RIGHTS RESERVED.
      </span>
    </footer>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  --background: #080b12;
  --surface: #101521;
  --surface-light: #151d2b;
  --text: #f4f6fb;
  --muted: #9ba5b5;
  --blue: #5688ff;
  --blue-light: #83a9ff;
  --border: rgba(255,255,255,0.09);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 100px;
}

body {
  background: var(--background);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
}

.navbar {
  height: 94px;
  width: 100%;
  padding: 0 7%;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 1000;
  background: rgba(8,11,18,0.94);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--border);
}

.nav-logo, .footer-logo {
  font-family: 'Manrope', sans-serif;
  font-size: 27px;
  font-weight: 800;
  letter-spacing: -1.5px;
}

.nav-logo {
  color: #ffffff;
}

.nav-logo span, .footer-logo span {
  color: var(--blue);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 42px;
}

.nav-links > a:not(.mobile-nav-cta) {
  color: #c2c9d5;
  font-size: 18px;
  font-weight: 700;
  transition: color 0.2s ease;
}

.nav-links > a:hover {
  color: white;
}

.desktop-nav-cta, .mobile-nav-cta {
  justify-self: end;
  background: var(--blue);
  color: white;
  padding: 15px 23px;
  border-radius: 5px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.7px;
  transition: 0.25s ease;
}

.desktop-nav-cta:hover, .mobile-nav-cta:hover {
  background: var(--blue-light);
  transform: translateY(-2px);
}

.desktop-nav-cta span, .mobile-nav-cta span {
  margin-left: 10px;
}

.mobile-nav-cta, .menu-toggle {
  display: none;
}

.section {
  padding-left: 10%;
  padding-right: 10%;
}

.hero {
  min-height: 720px;
  height: calc(100vh - 94px);
  max-height: 900px;
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-grid {
  position: absolute;
  inset: 0;
  opacity: 0.12;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px);
  background-size: 70px 70px;
  mask-image: linear-gradient(to right, black, transparent 90%);
}

.hero::after {
  content: "";
  position: absolute;
  width: 550px;
  height: 550px;
  border-radius: 50%;
  background: rgba(49,104,255,0.15);
  filter: blur(120px);
  right: -150px;
  top: 10%;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 850px;
  padding-bottom: 40px;
}

.availability {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: 30px;
  color: #c6d0e0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  margin-bottom: 38px;
}

.status-dot {
  width: 7px;
  height: 7px;
  background: #53d69a;
  border-radius: 50%;
  box-shadow: 0 0 12px #53d69a;
}

.hero-intro, .section-label {
  color: var(--blue-light);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

.hero h1 {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(48px, 6.8vw, 88px);
  line-height: 1.08;
  letter-spacing: -5px;
  font-weight: 800;
  margin-top: 22px;
}

.hero h1 span, .section-heading h2 span, .contact h2 span {
  color: var(--blue-light);
}

.hero-description {
  max-width: 570px;
  color: var(--muted);
  font-size: 17px;
  line-height: 1.9;
  margin-top: 25px;
}

.hero-actions, .contact-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 35px;
}

.primary-button, .secondary-button {
  min-height: 52px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 23px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.6px;
  transition: 0.25s ease;
}

.primary-button {
  background: var(--blue);
  color: white;
}

.primary-button:hover {
  background: var(--blue-light);
  transform: translateY(-3px);
}

.primary-button span {
  margin-left: 15px;
  font-size: 17px;
}

.secondary-button {
  border: 1px solid var(--border);
  color: white;
}

.secondary-button:hover {
  border-color: var(--blue);
  color: var(--blue-light);
}

.hero-bottom {
  position: absolute;
  left: 10%;
  right: 10%;
  bottom: 30px;
  display: flex;
  justify-content: space-between;
  color: #687487;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.4px;
}

.about {
  padding-top: 130px;
  padding-bottom: 130px;
  background: #0c111b;
}

.section-heading h2, .contact h2 {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(38px, 5vw, 65px);
  line-height: 1.15;
  letter-spacing: -3px;
  margin-top: 25px;
  font-weight: 800;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 90px;
  margin-top: 65px;
}

.about-lead {
  font-family: 'Manrope', sans-serif;
  font-size: 27px;
  line-height: 1.5;
  font-weight: 700;
}

.about-right {
  color: var(--muted);
  font-size: 16px;
  line-height: 1.9;
}

.about-right p + p {
  margin-top: 20px;
}

.skills-area {
  margin-top: 90px;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 25px;
}

.skill-tag {
  border: 1px solid var(--border);
  background: var(--surface);
  padding: 13px 19px;
  border-radius: 5px;
  color: #cbd4e3;
  font-size: 13px;
  font-weight: 600;
}

.projects {
  padding-top: 130px;
  padding-bottom: 140px;
}

.projects-heading > p {
  max-width: 480px;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.8;
  margin-top: 22px;
}

.project-list {
  margin-top: 65px;
  border-top: 1px solid var(--border);
}

.project-card {
  display: grid;
  grid-template-columns: 70px 1fr 50px;
  align-items: center;
  gap: 25px;
  padding: 38px 20px;
  border-bottom: 1px solid var(--border);
  transition: background 0.25s ease;
}

.project-card:hover {
  background: rgba(86,136,255,0.06);
}

.project-number {
  color: var(--blue-light);
  font-size: 13px;
  font-weight: 700;
}

.project-category {
  color: var(--muted);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.project-info h3 {
  font-family: 'Manrope', sans-serif;
  font-size: 30px;
  font-weight: 800;
  margin-top: 9px;
}

.project-info p {
  max-width: 650px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.8;
  margin-top: 9px;
}

.project-arrow {
  width: 43px;
  height: 43px;
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 50%;
  font-size: 20px;
  transition: 0.25s ease;
}

.project-card:hover .project-arrow {
  background: var(--blue);
  border-color: var(--blue);
  transform: rotate(45deg);
}

.contact {
  padding-top: 130px;
  padding-bottom: 130px;
  background:
    radial-gradient(circle at 80% 50%, rgba(65,112,255,0.15), transparent 40%),
    #0c111b;
}

.contact h2 {
  font-size: clamp(48px, 7vw, 85px);
}

.contact > p {
  max-width: 560px;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.9;
  margin-top: 25px;
}

.contact-email {
  display: block;
  color: #7f8ba0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  margin-top: 55px;
}

/* FOOTER */

.footer {
  min-height: 130px;
  padding: 30px 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  flex-wrap: wrap;
  border-top: 1px solid var(--border);
  background: #080b12;
}

.footer-logo {
  color: #ffffff;
  font-size: 29px;
  transition: 0.25s ease;
}

.footer-logo:hover {
  color: var(--blue-light);
}

.footer-logo span {
  color: #5688ff;
}

.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-contact-label {
  color: #7f8ba0;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.footer-phone {
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  transition: color 0.2s ease;
}

.footer-phone:hover {
  color: var(--blue-light);
}

.footer-whatsapp {
  color: #83a9ff;
  font-size: 12px;
  font-weight: 700;
}

.footer-whatsapp:hover {
  color: #ffffff;
}

.footer-copyright {
  color: #778295;
  font-size: 10px;
  letter-spacing: 0.8px;
}

/* RESPONSIVE DESIGN */

@media (max-width: 1050px) {
  .navbar {
    padding: 0 5%;
  }

  .nav-links {
    gap: 25px;
  }

  .nav-links > a:not(.mobile-nav-cta) {
    font-size: 16px;
  }

  .section {
    padding-left: 7%;
    padding-right: 7%;
  }

  .hero-bottom {
    left: 7%;
    right: 7%;
  }
}

@media (max-width: 850px) {
  .navbar {
    height: 80px;
    display: flex;
    justify-content: space-between;
    padding: 0 6%;
  }

  .nav-logo {
    font-size: 25px;
  }

  .desktop-nav-cta {
    display: none;
  }

  .menu-toggle {
    width: 44px;
    height: 44px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 7px;
    border: 1px solid var(--border);
    border-radius: 5px;
    background: transparent;
    cursor: pointer;
  }

  .menu-toggle span {
    width: 19px;
    height: 2px;
    background: white;
    transition: 0.25s ease;
  }

  .menu-active span:first-child {
    transform: translateY(4.5px) rotate(45deg);
  }

  .menu-active span:last-child {
    transform: translateY(-4.5px) rotate(-45deg);
  }

  .nav-links {
    position: absolute;
    top: 80px;
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 12px 6% 25px;
    background: #0b101a;
    border-bottom: 1px solid var(--border);
  }

  .nav-links.nav-open {
    display: flex;
  }

  .nav-links > a:not(.mobile-nav-cta) {
    font-size: 19px;
    padding: 17px 0;
    border-bottom: 1px solid var(--border);
  }

  .mobile-nav-cta {
    display: block;
    text-align: center;
    margin-top: 20px;
    padding: 16px;
  }

  .hero {
    min-height: 700px;
    height: auto;
    padding-top: 100px;
    padding-bottom: 130px;
  }

  .hero h1 {
    letter-spacing: -3px;
  }

  .hero-bottom {
    flex-wrap: wrap;
    gap: 15px;
  }

  .about-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .footer {
    justify-content: space-between;
  }
}

@media (max-width: 550px) {
  .section {
    padding-left: 6%;
    padding-right: 6%;
  }

  .hero {
    min-height: 680px;
    padding-top: 80px;
  }

  .hero h1 {
    font-size: clamp(43px, 12vw, 62px);
    letter-spacing: -2.5px;
  }

  .hero-description {
    font-size: 15px;
  }

  .hero-actions, .contact-actions {
    align-items: stretch;
    flex-direction: column;
  }

  .hero-actions a, .contact-actions a {
    width: 100%;
  }

  .hero-bottom {
    left: 6%;
    right: 6%;
    font-size: 9px;
  }

  .about, .projects, .contact {
    padding-top: 90px;
    padding-bottom: 90px;
  }

  .section-heading h2, .contact h2 {
    letter-spacing: -2px;
  }

  .about-lead {
    font-size: 23px;
  }

  .project-card {
    grid-template-columns: 35px 1fr 35px;
    gap: 12px;
    padding: 30px 0;
  }

  .project-info h3 {
    font-size: 23px;
  }

  .project-info p {
    font-size: 13px;
  }

  .project-arrow {
    width: 35px;
    height: 35px;
  }

  .footer {
    flex-direction: column;
    align-items: flex-start;
    padding: 35px 6%;
    gap: 25px;
  }

  .footer-contact {
    gap: 10px;
  }

  .footer-copyright {
    line-height: 1.7;
  }
}
`;

export default function App() {
  return (
    <>
      <style>{styles}</style>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
