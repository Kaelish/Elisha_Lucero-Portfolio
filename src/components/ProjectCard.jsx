import { ArrowUpRight, ExternalLink, LockKeyhole, MapPin, MoveUpRight } from "lucide-react";

export default function ProjectCard({ project, projectCount, onDetails }) {
  return (
    <article className="project-card reveal">
      <button
        className="project-preview"
        type="button"
        onClick={() => onDetails(project)}
        aria-label={`View details for ${project.title}`}
      >
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
        <span className="preview-link">
          View case study <MoveUpRight size={15} aria-hidden="true" />
        </span>
        <span className="preview-number">{project.number}</span>
      </button>
      <div className="project-card-content">
        <div className="project-card-topline">
          <span className="eyebrow">{project.eyebrow}</span>
          <span className="project-index">{project.number} / {String(projectCount).padStart(2, "0")}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>
        <p className="project-role">{project.role}</p>
        <div className="project-languages">
          <span className="project-languages-label">LANGUAGES</span>
          <div className="tag-list">
            {project.languages.map(({ name, percentage }) => (
              <span className="tag" key={name}>
                {name} · {percentage}
              </span>
            ))}
          </div>
        </div>
        <div className="project-card-bottom">
          <div className="tag-list">
            {project.tags.slice(0, 3).map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <button
            type="button"
            className="text-link project-details-button"
            onClick={() => onDetails(project)}
          >
            View details <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>
        <div className="project-location-footer">
          <span className="project-location">
            <MapPin size={15} aria-hidden="true" />
            <span>{project.location}</span>
          </span>
          {project.accessUrl ? (
            <a
              className="project-access-link"
              href={project.accessUrl}
              target="_blank"
              rel="noreferrer"
            >
              View live system <ExternalLink size={14} aria-hidden="true" />
            </a>
          ) : (
            <span className="project-access-pending">
              <LockKeyhole size={14} aria-hidden="true" />
              {project.accessStatus}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
