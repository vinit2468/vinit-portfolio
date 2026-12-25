
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Menu,
  X,
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  Moon,
  Sun,
  Download,
} from "lucide-react";
import "./App.css";

function App() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = ["HTML", "CSS", "JavaScript", "React", "Java", "Python", "SQL", "Power BI", "Node.js"];
const projects = [
  {
    title: "Smart City Service Locator",
    category: "Full Stack Web Application",
    description:
      "A responsive web application that helps users locate nearby essential services using interactive maps and location-based search.",
    image: "/projects/smart-city-desktop.png",
    github: "https://github.com/vinit2468/smart-city-service-locator",
    tech: ["React", "Vite", "Node.js", "Express", "Leaflet", "Geoapify API"],
  },
];

  return (
    <div className={dark ? "app dark" : "app"}>
      <nav className="navbar">
        <a href="#home" className="logo">VJ<span>.</span></a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
          <button className="theme-toggle" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
      </nav>

      <main>
        <section className="hero section" id="home">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="availability">
              <span className="dot"></span> Open to opportunities
            </div>

            <p className="eyebrow">HELLO, I'M</p>
            <h1><span> Vinit Venkatesh Jella</span></h1>
            <h2>MCA Student | Aspiring Software Developer</h2>

            <p className="hero-description">
              I build modern web applications and enjoy solving real-world
              problems through technology. Currently learning and growing
              through projects and practical experience.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn primary">Explore My Work <ArrowUpRight size={18} /></a>
              <a href="#contact" className="btn secondary">Contact Me</a>
            </div>
            <div className="hero-buttons">
 
  <a
    href="/Vinit-Resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="btn btn-primary"
  >
    <ArrowUpRight size={18} />
    View Resume
  </a>

  <a
    href="/Vinit-Resume.pdf"
    download
    className="btn btn-secondary"
  >
    <Download size={18} />
    Download Resume
  </a>
</div>


           
<div className="social-links">
  <a
    href="https://github.com/vinit2468"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
  >
    <Code2 />
  </a>

  <a
    href="https://www.linkedin.com/in/vinit-jella-bbb00432a/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
  >
    <BriefcaseBusiness />
  </a>

  <a href="mailto:jellavinit@gmail.com" aria-label="Email">
    <Mail />
  </a>
</div>
</motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="visual-circle">
              <img
  src="/vinit-profile.webp"
  alt="Vinit Venkatesh Jella"
  className="profile-photo"
/>
              <div className="floating-tag tag-one">React.js</div>
              <div className="floating-tag tag-two">JavaScript</div>
              <div className="floating-tag tag-three">Developer</div>
            </div>
          </motion.div>
        </section>

        <section className="section about" id="about">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2 className="section-title"><span>About Me</span></h2>
          <div className="about-grid">
            <div className="about-icon"><GraduationCap size={55} /></div>
            <div>
              <h3>Learning. Building. Growing.</h3>
              <p>
                I have completed my BSc in Information Technology and am
                currently pursuing MCA. I am interested in software development,
                web technologies and data analytics. I enjoy turning ideas
                into useful applications and continuously improving my skills.
              </p>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <p className="eyebrow">WHAT I WORK WITH</p>
          <h2 className="section-title"><span>My Skills</span></h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                className="skill-card"
                key={skill}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Code2 size={21} />
                <span>{skill}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <p className="eyebrow">WHAT I'VE BUILT</p>
          <h2 className="section-title"><span>Featured Projects</span></h2>
          <div className="projects-grid">
            {projects.map((project) => (
              
              <article className="project-card" key={project.title}>
                <img
  src={project.image}
  alt={project.title}
  className="project-image"
/>
                
                
                <div className="project-content">
  <p className="project-label">{project.category}</p>

  <h3>{project.title}</h3>

  <p>{project.description}</p>

  <div className="tech-badges">
    {project.tech.map((technology) => (
      <span key={technology}>{technology}</span>
    ))}
  </div>

  <a
    href={project.github}
    target="_blank"
    rel="noreferrer"
    className="project-link"
  >
    View on GitHub <ArrowUpRight size={16} />
  </a>
</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2 className="section-title"><span>Get In Touch</span></h2>
          <p>
            I'm interested in opportunities where I can learn, contribute and
            grow. Feel free to connect with me.
          </p>
          <a href="mailto:jellavinit@gmail.com" className="btn primary">
            <Mail size={18} /> Email Me
          </a>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Vinit Venkatesh Jella. All rights reserved.</p>
     <a href="https://github.com/vinit2468" target="_blank" rel="noreferrer">
  <Code2 size={18} />
</a>
      </footer>
    </div>
  );
}

export default App;
