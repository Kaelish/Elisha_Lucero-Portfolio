import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  Copy,
  Code2,
  ExternalLink,
  GraduationCap,
  Github,
  Linkedin,
  LockKeyhole,
  MapPin,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import ProjectModal from "./components/ProjectModal.jsx";
import SectionTitle from "./components/SectionTitle.jsx";
import SkillCard from "./components/SkillCard.jsx";
import { profile, projects, skillGroups, socialLinks } from "./data/portfolio.js";

const roles = [
  "BSIT Student",
  "Web Development Intern",
  "Software Development Intern",
  "UI/UX Design Intern",
];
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
  const pendingSection = useRef(null);

  const updateActiveSection = useCallback(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (pendingSection.current) {
      const target = document.getElementById(pendingSection.current);
      const atPageBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const targetReached = target && Math.abs(target.getBoundingClientRect().top - 90) <= 40;
      if (!targetReached && !(atPageBottom && pendingSection.current === "contact")) {
        setActiveSection(pendingSection.current);
        return;
      }
      pendingSection.current = null;
    }

    const marker = window.innerHeight * 0.35;
    let currentSection = "home";
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= marker) {
        currentSection = section.id;
      } else {
        break;
      }
    }
    setActiveSection(currentSection);
  }, []);

  const navigateTo = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    pendingSection.current = id;
    setActiveSection(id);
    target.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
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

    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
    let frame = 0;
    const handleScroll = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateActiveSection();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
      revealObserver.disconnect();
    };
  }, [updateActiveSection]);

  return { activeSection, navigateTo };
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
          I&apos;m a fourth-year IT student seeking an OJT opportunity to apply and
          grow my skills in frontend and backend development, UI/UX, and technical
          documentation.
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
          <span className="hero-location"><MapPin size={14} aria-hidden="true" /> {profile.location}</span>
        </div>
      </div>

      <div className="hero-visual reveal">
        <div className="portrait-frame">
          <div className="portrait-index">01 — A LITTLE INTRO</div>
          <img
            src="/images/elisha-lucero.png"
            className="portrait-image"
            alt="Portrait of Elisha Glaikha P. Lucero"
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
          <span><strong>OJT availability</strong><br />{profile.ojtStartDate} · {profile.ojtHours} hours</span>
        </div>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about">
        <span>SCROLL TO EXPLORE</span><ArrowDown size={14} aria-hidden="true" />
      </a>
      <div className="hero-index">01 <span>—</span> 05</div>
    </section>
  );
}

function About() {
  const highlights = [
    { title: "Frontend & backend development", text: "Interfaces, application functionality, and database tasks.", icon: Code2 },
    { title: "UI/UX design", text: "Figma wireframes, prototypes, and usability improvements.", icon: Sparkles },
    { title: "Project coordination", text: "Coordinating team tasks and monitoring progress.", icon: BriefcaseBusiness },
    { title: "Technical documentation", text: "System requirements, workflows, and project documentation.", icon: Check },
  ];
  const quickFacts = [
    { icon: MapPin, label: "LOCATION", value: profile.location },
    {
      icon: GraduationCap,
      label: "EDUCATION",
      value: profile.education,
      detail: "Cebu Technological University – Main Campus",
    },
    { icon: CalendarDays, label: "EXPECTED GRADUATION", value: profile.graduation },
    { icon: Mail, label: "EMAIL", value: profile.email, href: `mailto:${profile.email}` },
  ];

  return (
    <section className="content-section page-width" id="about">
      <SectionTitle
        number="01"
        eyebrow="A LITTLE ABOUT ME"
        title={<>Turning ideas into<br /><span className="accent-text">useful experiences.</span></>}
        description="My favorite projects start with a real need and end with an interface that feels simple to use."
      />
      <div className="about-intro reveal">
        <div className="about-story">
          <div className="about-copy">
            <p>
              I&apos;m a fourth-year Information Technology student at{" "}
              <strong>Cebu Technological University – Main Campus</strong>, seeking
              an OJT opportunity to apply and improve my web development skills,
              including frontend and backend development.
            </p>
            <p>
              In academic projects, I&apos;ve created web page layouts and application
              prototypes, helped coordinate project tasks, participated in
              application functionality and data management, and prepared system
              requirements, workflows, and technical documentation. I&apos;m eager
              to learn, contribute to a development team, and gain practical
              experience in a professional environment.
            </p>
          </div>
          <div className="about-highlights">
            {highlights.map(({ title, text, icon: Icon }) => (
              <article className="about-highlight" key={title}>
                <span className="about-highlight-icon"><Icon size={16} aria-hidden="true" /></span>
                <span className="about-highlight-copy">
                  <strong>{title}</strong>
                  <span>{text}</span>
                </span>
              </article>
            ))}
          </div>
        </div>
        <aside className="about-quick-card" aria-labelledby="quick-facts-title">
          <h3 id="quick-facts-title">Quick facts</h3>
          <ul className="quick-fact-list">
            {quickFacts.map(({ icon: Icon, label, value, detail, href }) => (
              <li className="quick-fact" key={label}>
                <span className="quick-fact-icon"><Icon size={17} aria-hidden="true" /></span>
                <span className="quick-fact-copy">
                  <span className="quick-fact-label">{label}</span>
                  {href ? <a href={href}>{value}</a> : <strong>{value}</strong>}
                  {detail && <span className="quick-fact-detail">{detail}</span>}
                </span>
              </li>
            ))}
          </ul>
          <div className="about-availability">
            <span className="quick-fact-icon"><BriefcaseBusiness size={17} aria-hidden="true" /></span>
            <span className="availability-copy">
              <span className="quick-fact-label">OJT AVAILABILITY</span>
              <strong>{profile.ojtStartDate}</strong>
            </span>
            <span className="availability-hours">{profile.ojtHours} hours</span>
          </div>
        </aside>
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
        <span>Python · SQL · Application Logic</span>
      </div>
    </section>
  );
}

function Projects({ onProjectSelect }) {
  const projectsTrack = useRef(null);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const track = projectsTrack.current;
    if (!track) return;
    setCanScrollBack(track.scrollLeft > 1);
    setCanScrollForward(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const track = projectsTrack.current;
    if (!track) return undefined;
    updateScrollButtons();
    track.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      track.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [updateScrollButtons]);

  function scrollProjects(direction) {
    const track = projectsTrack.current;
    const firstCard = track?.querySelector(".project-card");
    if (!track || !firstCard) return;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    track.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior,
    });
  }

  return (
    <section className="content-section projects-section page-width" id="projects">
      <SectionTitle
        number="03"
        eyebrow="SELECTED WORK"
        title={<>Projects with <span className="accent-text">purpose.</span></>}
        description="Academic team projects spanning web interfaces, application functionality, data management, UI/UX, and technical documentation."
      />
      <div className="projects-heading-row reveal">
        <p>Academic projects and what I contributed.</p>
        <span>ACADEMIC PROJECTS&nbsp; · &nbsp;2026</span>
      </div>
      <div className="projects-carousel">
        <button
          className="projects-carousel-arrow"
          type="button"
          onClick={() => scrollProjects(-1)}
          disabled={!canScrollBack}
          aria-label="Show previous projects"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <div
          className="projects-grid"
          ref={projectsTrack}
          role="region"
          aria-label="Project showcase"
          tabIndex={0}
        >
          {projects.map((project) => (
            <ProjectCard
              project={project}
              projectCount={projects.length}
              onDetails={onProjectSelect}
              key={project.id}
            />
          ))}
        </div>
        <button
          className="projects-carousel-arrow"
          type="button"
          onClick={() => scrollProjects(1)}
          disabled={!canScrollForward}
          aria-label="Show next projects"
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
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
  const [gmailDraftUrl, setGmailDraftUrl] = useState("");
  const [copyFeedback, setCopyFeedback] = useState("");
  const copyRequest = useRef(0);
  const feedbackTimeout = useRef(null);

  const defaultGmailUrl = createGmailComposeUrl();

  useEffect(() => () => {
    if (feedbackTimeout.current) window.clearTimeout(feedbackTimeout.current);
  }, []);

  async function copyContactDetail(value, label) {
    const request = ++copyRequest.current;
    let feedback;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = value;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.appendChild(temporaryInput);
        temporaryInput.select();
        const copied = document.execCommand("copy");
        temporaryInput.remove();
        if (!copied) throw new Error("Copy command was not accepted.");
      }
      feedback = `${label} copied to clipboard.`;
    } catch {
      feedback = `Could not copy ${label.toLowerCase()}. Please select and copy it manually.`;
    }
    if (request !== copyRequest.current) return;
    setCopyFeedback(feedback);
    if (feedbackTimeout.current) window.clearTimeout(feedbackTimeout.current);
    feedbackTimeout.current = window.setTimeout(() => {
      if (request === copyRequest.current) setCopyFeedback("");
      feedbackTimeout.current = null;
    }, 4000);
  }

  function handleChange(event) {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
    setGmailDraftUrl("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    copyRequest.current += 1;
    if (feedbackTimeout.current) window.clearTimeout(feedbackTimeout.current);
    feedbackTimeout.current = null;
    const url = createGmailComposeUrl({
      subject: formData.subject,
      body: `Hi Elisha,\n\n${formData.message}\n\n${formData.name}\n${formData.email}`,
    });
    setGmailDraftUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setCopyFeedback("Your Gmail draft is ready. Use the Open Gmail draft link below if it did not open.");
  }

  return (
    <section className="content-section contact-section page-width" id="contact">
      <div className="contact-card reveal">
        <div className="contact-card-copy">
          <p className="contact-badge"><Mail size={14} /> CONTACT</p>
          <h2>Let&apos;s build something <span className="accent-text">together.</span></h2>
          <p className="contact-lead">
            I&apos;m seeking an OJT placement starting {profile.ojtStartDate}, with{" "}
            {profile.ojtHours} required hours. My preferred roles are{" "}
            {profile.preferredPositions.join(", ")}.
          </p>
          <div className="contact-actions">
            <a className="button button-primary gmail-button" href={defaultGmailUrl} target="_blank" rel="noreferrer">
              <Mail size={16} aria-hidden="true" /> Send an email
            </a>
            <button
              className="button button-secondary copy-button"
              type="button"
              onClick={() => copyContactDetail(profile.email, "Email")}
            >
              <Copy size={16} aria-hidden="true" /> Copy email
            </button>
          </div>
          <p className="contact-mailto-option">
            Prefer your mail app? <a href={`mailto:${profile.email}`}>Open mailto</a>
          </p>
          <div className="contact-open-status">
            <span className="availability-dot" />
            <span>Open to OJT and entry-level opportunities</span>
          </div>
        </div>
        <div className="contact-info-list">
          <a className="contact-info-card" href={`mailto:${profile.email}`}>
            <span className="contact-info-icon"><Mail size={19} /></span>
            <span className="contact-info-copy">
              <span>EMAIL</span>
              <strong>{profile.email}</strong>
            </span>
            <ArrowUpRight className="contact-info-action" size={18} />
          </a>
          <a className="contact-info-card" href={profile.github} target="_blank" rel="noreferrer">
            <span className="contact-info-icon"><Github size={19} /></span>
            <span className="contact-info-copy">
              <span>GITHUB</span>
              <strong>Visit my GitHub profile</strong>
            </span>
            <ArrowUpRight className="contact-info-action" size={18} />
          </a>
          <div className="contact-info-card">
            <span className="contact-info-icon"><MapPin size={19} /></span>
            <span className="contact-info-copy">
              <span>LOCATION</span>
              <strong>{profile.location}</strong>
            </span>
          </div>
          <div className="contact-info-card">
            <a className="contact-info-icon" href={`tel:${profile.phone}`} aria-label={`Call ${profile.formattedPhone}`}>
              <Phone size={19} />
            </a>
            <span className="contact-info-copy">
              <span>PHONE</span>
              <a href={`tel:${profile.phone}`}><strong>{profile.formattedPhone}</strong></a>
            </span>
            <button
              className="contact-info-action copy-number-button"
              type="button"
              onClick={() => copyContactDetail(profile.phone, "Phone number")}
              aria-label="Copy phone number"
              title="Copy phone number"
            >
              <Copy size={16} />
            </button>
          </div>
        </div>
      </div>
      <p className="contact-feedback" role="status" aria-live="polite">
        {copyFeedback}
        {gmailDraftUrl && copyFeedback.startsWith("Your Gmail draft is ready") && (
          <> <a href={gmailDraftUrl} target="_blank" rel="noreferrer">Open Gmail draft</a></>
        )}
      </p>

      <form className="contact-form contact-form-card reveal" onSubmit={handleSubmit}>
        <div className="form-heading">
          <span>WRITE A MESSAGE</span>
          <span className="form-required">* Required</span>
        </div>
        <div className="form-field-row">
          <label>
            <span>Your name <i>*</i></span>
            <input autoComplete="name" name="name" value={formData.name} onChange={handleChange} placeholder="Jane Smith" required />
          </label>
          <label>
            <span>Email address <i>*</i></span>
            <input autoComplete="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="jane@example.com" required />
          </label>
        </div>
        <label>
          <span>Subject <i>*</i></span>
          <input name="subject" value={formData.subject} onChange={handleChange} placeholder="What would you like to talk about?" required />
        </label>
        <label>
          <span>Your message <i>*</i></span>
          <textarea name="message" value={formData.message} onChange={handleChange} placeholder="A few words to get us started..." rows="4" required />
        </label>
        <button type="submit" className="button button-primary form-submit">
          <Mail size={16} aria-hidden="true" /> Send via Gmail <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        <p className="form-disclaimer">This opens a prefilled Gmail draft. Review and send your message from Gmail.</p>
      </form>
    </section>
  );
}

function createGmailComposeUrl({ subject = "", body = "" } = {}) {
  const url = new URL("https://mail.google.com/mail/");
  url.searchParams.set("view", "cm");
  url.searchParams.set("fs", "1");
  url.searchParams.set("to", profile.email);
  if (subject) url.searchParams.set("su", subject);
  if (body) url.searchParams.set("body", body);
  return url.toString();
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [activeProject, setActiveProject] = useState(null);
  const { activeSection, navigateTo } = usePortfolioObservers();
  const closeProject = useCallback(() => setActiveProject(null), []);

  return (
    <div className="portfolio-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onThemeToggle={toggleTheme}
        onNavigate={navigateTo}
      />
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
