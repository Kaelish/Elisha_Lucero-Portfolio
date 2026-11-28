import { useEffect, useRef } from "react";
import { ArrowUpRight, Check, ExternalLink, LockKeyhole, MapPin, X } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  const closeButton = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeButton.current?.focus();
    document.body.classList.add("modal-open");

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const focusable = Array.from(
          document.querySelectorAll(
            '.project-modal a[href], .project-modal button:not([disabled]), .project-modal input:not([disabled]), .project-modal textarea:not([disabled]), .project-modal [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <button
          ref={closeButton}
          className="icon-button modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={19} />
        </button>
        <p className="eyebrow">
          <span>{project.number}</span> / PROJECT NOTES
        </p>
        <h2 id="modal-title">{project.title}</h2>
        <p className="modal-subtitle">{project.subtitle}</p>
        <p className="modal-role">{project.role}</p>
        <p className="modal-description" id="modal-description">
          {project.description}
        </p>
        <div className="modal-languages">
          <h3>Languages</h3>
          <div className="tag-list">
            {project.languages.map(({ name, percentage }) => (
              <span className="tag" key={name}>
                {name} · {percentage}
              </span>
            ))}
          </div>
        </div>
        <div className="modal-contributions">
          <h3>My contributions</h3>
          <ul>
            {project.contributions.map((contribution) => (
              <li key={contribution}>
                <Check size={16} aria-hidden="true" />
                <span>{contribution}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="modal-footer">
          <div className="tag-list">
            {project.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <div className="modal-project-info">
            <p><MapPin size={15} aria-hidden="true" /> {project.location}</p>
            {project.accessUrl ? (
              <a className="text-link" href={project.accessUrl} target="_blank" rel="noreferrer">
                View live system <ExternalLink size={15} aria-hidden="true" />
              </a>
            ) : (
              <span className="project-access-pending">
                <LockKeyhole size={14} aria-hidden="true" />
                {project.accessStatus}
              </span>
            )}
          </div>
          <a className="text-link" href="#contact" onClick={onClose}>
            Discuss a project <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
