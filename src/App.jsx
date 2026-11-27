import { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Github,
  Linkedin,
  MapPin,
  PenTool,
  Sparkles,
} from "lucide-react";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import ProjectModal from "./components/ProjectModal.jsx";
import SectionTitle from "./components/SectionTitle.jsx";
import SkillCard from "./components/SkillCard.jsx";
import { profile, projects, skillGroups, socialLinks } from "./data/portfolio.js";

const roles = ["BSIT Student", "Frontend Developer", "UI/UX Design Enthusiast"];
const socialIcons = { GitHub: Github, LinkedIn: Linkedin };

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("elisha-portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("elisha-portfolio-theme", theme);
    } catch {
      // The selected theme still applies for this visit if storage is unavailable.
    }
  }, [theme]);

  return [theme, () => setTheme((current) => current === "dark" ? "light" : "dark")];
}

function usePortfolioObservers() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -55px 0px", threshold: 0.08 },
    );

    document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return activeSection;
}

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[roleIndex];
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setTypedRole(role);
      const timer = window.setTimeout(() => {
        setRoleIndex((index) => (index + 1) % roles.length);
      }, 2600);
      return () => window.clearTimeout(timer);
    }

    const isComplete = typedRole === role;
    const delay = isDeleting ? (typedRole.length === 0 ? 240 : 42) : isComplete ? 1200 : 75;
    const timer = window.setTimeout(() => {
      if (isDeleting) {
        if (typedRole.length === 0) {
          setIsDeleting(false);
          setRoleIndex((index) => (index + 1) % roles.length);
        } else {
          setTypedRole((current) => current.slice(0, -1));
        }
      } else if (isComplete) {
        setIsDeleting(true);
      } else {
        setTypedRole(role.slice(0, typedRole.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isDeleting, roleIndex, typedRole]);

  return (
    <section className="hero-section page-width" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-overline reveal">
          <span className="availability-dot" />
          OPEN TO LEARNING &amp; NEW OPPORTUNITIES
        </p>
        <h1 className="reveal" id="hero-title">
          Hi, I&apos;m <span className="hero-name">Elisha Lucero.</span>
        </h1>
        <p className="hero-statement reveal">Building interfaces.<br />Creating experiences.</p>
        <div className="hero-role-row reveal">
          <span className="role-prefix">I&apos;m a</span>
          <span className="rotating-role" key={roleIndex} aria-hidden="true">
            {typedRole}
          </span>
          <span className="role-caret" aria-hidden="true" />
          <span className="sr-only" aria-live="polite">{roles[roleIndex]}</span>
        </div>
        <p className="hero-intro reveal">
          I&apos;m a fourth-year IT student who loves turning thoughtful design into
          useful, approachable digital experiences — one detail at a time.
        </p>
        <div className="hero-actions reveal">
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="/resume.pdf" download="Elisha-Lucero-Resume.pdf">
            Download CV <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-footer reveal">
          <div className="social-links" aria-label="Social profiles">
            {socialLinks.map(({ name, url }) => {
              const Icon = socialIcons[name];
              return (
                <a
                  href={url}
                  key={name}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${name} profile`}
                  title={`${name} profile`}
                >
                  <Icon size={17} aria-hidden="true" />
                  <ArrowUpRight className="social-arrow" size={11} aria-hidden="true" />
                </a>
              );
            })}
          </div>
          <span className="hero-location"><MapPin size={14} aria-hidden="true" /> Cebu City, PH</span>
        </div>
      </div>

      <div className="hero-visual reveal">
        <div className="portrait-frame">
          <div className="portrait-index">01 — A LITTLE INTRO</div>
          <img
            src="/images/profile-placeholder.svg"
            className="portrait-image"
            alt="Illustrated portrait placeholder — replace with a personal profile photo"
          />
          <div className="portrait-caption">
            <span className="portrait-caption-icon"><Sparkles size={16} /></span>
            <span><strong>Curious by nature.</strong><br />Thoughtful by design.</span>
          </div>
          <span className="portrait-orbit orbit-one" />
          <span className="portrait-orbit orbit-two" />
        </div>
        <div className="floating-note">
          <span className="floating-note-icon"><Code2 size={16} /></span>
          <span><strong>Currently learning</strong><br />Building for the web</span>
        </div>
        <span className="hero-coordinate">10° 18&apos; N&nbsp; / &nbsp;123° 54&apos; E</span>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about">
        <span>SCROLL TO EXPLORE</span><ArrowDown size={14} aria-hidden="true" />
      </a>
      <div className="hero-index">01 <span>—</span> 05</div>
    </section>
  );
}

function About() {
  const facts = [
    {
      icon: Code2,
      eyebrow: "THE FOUNDATION",
      title: "Education",
      text: `${profile.education} · ${profile.school}.`,
      note: `Expected graduation · ${profile.graduation}`,
    },
    {
      icon: PenTool,
      eyebrow: "WHAT I ENJOY",
      title: "Development interests",
      text: "Building clear, responsive frontend experiences and learning how thoughtful details make software feel easier to use.",
      note: "Frontend development · UI/UX",
    },
    {
      icon: Sparkles,
      eyebrow: "DESIGN PRACTICE",
      title: "From idea to interface",
      text: "Creating interface concepts, wireframes, and prototypes, then refining them with usability in mind.",
      note: "Wireframes · Prototypes · Figma",
    },
    {
      icon: Check,
      eyebrow: "WORKING TOGETHER",
      title: "Project experience",
      text: "Coordinating academic project work, contributing to frontend development, and documenting requirements and workflows.",
      note: "Teamwork · Planning · Documentation",
    },
  ];

  return (
    <section className="content-section page-width" id="about">
      <SectionTitle
        number="01"
        eyebrow="A LITTLE ABOUT ME"
        title={<>Good work starts<br />with <span className="accent-text">curiosity.</span></>}
        description="A student, a maker, and an enthusiastic problem-solver learning to build for people—not just screens."
      />
      <div className="about-intro reveal">
        <div className="about-lead">
          <span className="about-monogram">EL<span>.</span></span>
          <div className="about-lead-line" />
          <span className="about-lead-label">THE PERSON<br />BEHIND THE PIXELS</span>
        </div>
        <div className="about-copy">
          <p>
            I&apos;m a fourth-year Information Technology student at{" "}
            <strong>Cebu Technological University – Main Campus</strong>, based in
            Cebu City. I&apos;m drawn to the point where purposeful design and
            frontend development meet.
          </p>
          <p>
            Through academic projects, I&apos;ve explored web interfaces and
            prototypes while also stepping into project coordination and technical
            documentation. I&apos;m still learning, asking questions, and
            strengthening my craft every day.
          </p>
          <div className="about-meta">
            <span><MapPin size={14} /> Cebu City, Philippines</span>
            <span><span className="meta-divider" /> Expected graduation: {profile.graduation}</span>
          </div>
        </div>
      </div>
      <div className="about-facts">
        {facts.map(({ icon: Icon, eyebrow, title, text, note }, index) => (
          <article className={`about-fact reveal about-fact-${index + 1}`} key={title}>
            <div className="about-fact-top">
              <span className="fact-icon"><Icon size={18} strokeWidth={1.7} /></span>
              <span className="fact-index">0{index + 1}</span>
            </div>
            <p className="eyebrow">{eyebrow}</p>
            <h3>{title}</h3>
            <p className="fact-description">{text}</p>
            <span className="fact-note">{note}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="content-section skills-section page-width" id="skills">
      <SectionTitle
        number="02"
        eyebrow="TOOLS OF THE TRADE"
        title={<>Learning by <span className="accent-text">building.</span></>}
        description="A growing toolkit shaped by curiosity, coursework, and hands-on project work. Always room for the next thing."
      />
      <div className="skills-intro reveal">
        <span className="skills-intro-mark"><span /></span>
        <p>My skills are a work in progress—and that&apos;s part of the fun.</p>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <SkillCard group={group} index={index} key={group.title} />
        ))}
      </div>
      <div className="skills-footnote reveal">
        <span>HONESTLY, ALWAYS LEARNING</span>
        <span className="footnote-line" />
        <span>Python &amp; SQL · Basic</span>
      </div>
    </section>
  );
}

function Projects({ onProjectSelect }) {
  return (
    <section className="content-section projects-section page-width" id="projects">
      <SectionTitle
        number="03"
        eyebrow="SELECTED WORK"
        title={<>Projects with <span className="accent-text">purpose.</span></>}
        description="Academic team projects where I explored the whole process—from an early idea to a usable interface."
      />
      <div className="projects-heading-row reveal">
        <p>Two collaborations, plenty of learning.</p>
        <span>ACADEMIC PROJECTS&nbsp; · &nbsp;2025—2026</span>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard project={project} onDetails={onProjectSelect} key={project.id} />
        ))}
      </div>
      <div className="projects-note reveal">
        <span className="projects-note-mark">✳</span>
        <p>These are collaborative academic projects. Open a case study to see the parts I contributed.</p>
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [mailto, setMailto] = useState("");

  function handleChange(event) {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
    setMailto("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Hi Elisha,\n\n${formData.message}\n\n${formData.name}\n${formData.email}`,
    );
    setMailto(`mailto:${profile.email}?subject=${subject}&body=${body}`);
  }

  return (
    <section className="content-section contact-section page-width" id="contact">
      <SectionTitle
        number="04"
        eyebrow="SAY HELLO"
        title={<>Have a good one<br />in <span className="accent-text">mind?</span></>}
        description="Always glad to connect with people who care about thoughtful design, useful technology, and learning together."
      />
      <div className="contact-layout">
        <div className="contact-details reveal">
          <p className="contact-lead">A question, an idea, or an opportunity? My inbox is open.</p>
          <a className="email-card" href={`mailto:${profile.email}`}>
            <span className="email-card-label">DROP ME A NOTE</span>
            <span className="email-address">{profile.email}</span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <div className="contact-social-row">
            <span>FIND ME ELSEWHERE</span>
            {socialLinks.map(({ name, url }) => {
              const Icon = socialIcons[name];
              return (
                <a href={url} key={name} target="_blank" rel="noreferrer">
                  <Icon size={15} aria-hidden="true" /> {name}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              );
            })}
          </div>
          <div className="contact-location">
            <span className="availability-dot" />
            <span>Based in Cebu City, Philippines</span>
          </div>
        </div>
        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span>WRITE A MESSAGE</span>
            <span className="form-required">* Required</span>
          </div>
          <div className="form-field-row">
            <label>
              <span>Your name <i>*</i></span>
              <input
                autoComplete="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Smith"
                required
              />
            </label>
            <label>
              <span>Email address <i>*</i></span>
              <input
                autoComplete="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                required
              />
            </label>
          </div>
          <label>
            <span>Subject <i>*</i></span>
            <input
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What would you like to talk about?"
              required
            />
          </label>
          <label>
            <span>Your message <i>*</i></span>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="A few words to get us started..."
              rows="4"
              required
            />
          </label>
          {mailto ? (
            <div className="form-feedback" role="status">
              <p>Your message is ready. Open your email app to review and send it.</p>
              <a className="button button-primary" href={mailto}>
                Open email app <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <button type="submit" className="button button-primary form-submit">
              Prepare email <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
          <p className="form-disclaimer">Your message isn&apos;t sent by this site. It opens a draft in your email app for you to review.</p>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [activeProject, setActiveProject] = useState(null);
  const activeSection = usePortfolioObservers();
  const closeProject = useCallback(() => setActiveProject(null), []);

  return (
    <div className="portfolio-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <Navbar activeSection={activeSection} theme={theme} onThemeToggle={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects onProjectSelect={setActiveProject} />
        <Contact />
      </main>
      <Footer />
      {activeProject && <ProjectModal project={activeProject} onClose={closeProject} />}
    </div>
  );
}
