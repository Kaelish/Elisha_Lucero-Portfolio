import { useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "../data/portfolio.js";

const links = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["repositories", "Repositories"],
  ["contact", "Contact"],
];

export default function Navbar({ activeSection, theme, onThemeToggle, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function navigateTo(id) {
    setMenuOpen(false);
    onNavigate(id);
  }

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a
          className="brand-mark"
          href="#home"
          aria-label={`${profile.shortName}, home`}
          onClick={() => {
            setMenuOpen(false);
            onNavigate("home");
          }}
        >
          <img src="/images/My_Logo.png" alt="" aria-hidden="true" />
        </a>

        <div className={`nav-links${menuOpen ? " is-open" : ""}`} id="mobile-navigation">
          {links.map(([id, label]) => (
            <a
              key={id}
              className={activeSection === id ? "active" : ""}
              href={`#${id}`}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={() => {
                setMenuOpen(false);
                onNavigate(id);
              }}
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            className="nav-contact-link"
            onClick={() => navigateTo("contact")}
          >
            Let&apos;s talk <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle icon-button"
            onClick={onThemeToggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            type="button"
            className="mobile-menu-toggle icon-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
