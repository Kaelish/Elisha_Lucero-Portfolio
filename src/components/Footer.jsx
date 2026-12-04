import { ArrowUp, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile, socialLinks } from "../data/portfolio.js";

const socialIcons = { GitHub: Github, LinkedIn: Linkedin };

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="footer-brand" href="#home">
          <span className="brand-mark footer-mark">
            <img src="/images/My_Logo.png" alt="" aria-hidden="true" />
          </span>
          <span>
            <strong>{profile.shortName}</strong>
            <span>Making the web feel a little more human.</span>
          </span>
        </a>
        <div className="footer-right">
          <div className="social-links footer-socials" aria-label="Social profiles">
            {socialLinks.map(({ name, url }) => {
              const Icon = socialIcons[name];
              return (
                <a
                  href={url}
                  key={name}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${name} profile`}
                >
                  <Icon size={17} />
                  <ArrowUpRight className="social-arrow" size={11} />
                </a>
              );
            })}
          </div>
          <a className="back-to-top" href="#home" aria-label="Back to top">
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="footer-legal">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed &amp; built with care in Cebu City.</span>
      </div>
    </footer>
  );
}
