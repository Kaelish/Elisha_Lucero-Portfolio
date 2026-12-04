import { ArrowUpRight, Github } from "lucide-react";
import { profile, repositories } from "../data/portfolio.js";

export default function RepositoryShowcase() {
  return (
    <section
      className="content-section repositories-section page-width"
      id="repositories"
      aria-labelledby="repositories-title"
    >
      <div className="repositories-heading reveal">
        <div>
          <p className="repository-badge"><Github size={14} aria-hidden="true" /> FEATURED REPOSITORIES</p>
          <h2 id="repositories-title">Project repositories</h2>
          <p className="repositories-description">
            Selected project repositories and source code, including projects that are not deployed.
          </p>
        </div>
        <a
          className="button button-secondary repository-profile-link"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          <Github size={16} aria-hidden="true" /> Visit GitHub
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <div className="repository-list" role="region" aria-label="Featured GitHub repositories">
        {repositories.map((repository) => (
          <article className="repository-card" key={repository.name}>
            <div className="repository-card-top">
              <span className="repository-icon"><Github size={18} aria-hidden="true" /></span>
              <a
                className="repository-open-link"
                href={repository.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${repository.name} on GitHub`}
              >
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <h3>
              <a href={repository.url} target="_blank" rel="noreferrer">
                {repository.name}
              </a>
            </h3>
            <p className="repository-description">{repository.description}</p>
            {repository.languages.length > 0 && (
              <div className="repository-meta">
                {repository.languages.map((language) => (
                  <span className="repository-language" key={language}>
                    {language}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
