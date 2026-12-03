import { useEffect, useState } from "react";
import { ArrowUpRight, Clock3, GitFork, Github, Star } from "lucide-react";
import { profile } from "../data/portfolio.js";

const githubUsername = new URL(profile.github).pathname.split("/").filter(Boolean)[0];

function formatUpdatedDate(date) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export default function RepositoryShowcase() {
  const [repositories, setRepositories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepositories() {
      try {
        const allRepositories = [];
        for (let page = 1; ; page += 1) {
          const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(githubUsername)}/repos?per_page=100&page=${page}&sort=updated`,
            { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } },
          );
          if (!response.ok) {
            throw new Error(`GitHub returned an error (${response.status}).`);
          }

          const data = await response.json();
          if (!Array.isArray(data)) {
            throw new Error("GitHub returned an unexpected repository list.");
          }
          allRepositories.push(...data);
          if (data.length < 100) break;
        }

        setRepositories(allRepositories.filter((repository) => !repository.private));
        setStatus("loaded");
      } catch (error) {
        if (error.name === "AbortError") return;
        setErrorMessage(error.message || "Could not load repositories from GitHub.");
        setStatus("error");
      }
    }

    loadRepositories();
    return () => controller.abort();
  }, []);

  return (
    <section
      className="content-section repositories-section page-width"
      id="repositories"
      aria-labelledby="repositories-title"
    >
      <div className="repositories-heading reveal">
        <div>
          <p className="repository-badge"><Github size={14} aria-hidden="true" /> LIVE FROM GITHUB</p>
          <h2 id="repositories-title">Project repositories</h2>
          <p className="repositories-description">
            Browse my public GitHub repositories, including projects that are not deployed.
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

      {status === "loading" && (
        <p className="repositories-status" role="status">Loading public repositories…</p>
      )}
      {status === "error" && (
        <div className="repositories-status repositories-error" role="alert">
          <p>{errorMessage}</p>
          <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
            Browse repositories on GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      )}
      {status === "loaded" && repositories.length === 0 && (
        <p className="repositories-status">No public repositories found yet.</p>
      )}
      {status === "loaded" && repositories.length > 0 && (
        <>
          <p className="repositories-count">
            Showing all {repositories.length} public repositories — scroll to explore.
          </p>
          <div className="repository-list" role="region" aria-label="Public GitHub repositories">
            {repositories.map((repository) => (
              <article className="repository-card" key={repository.id}>
                <div className="repository-card-top">
                  <span className="repository-icon"><Github size={18} aria-hidden="true" /></span>
                  <a
                    className="repository-open-link"
                    href={repository.html_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${repository.name} on GitHub`}
                  >
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
                <h3>
                  <a href={repository.html_url} target="_blank" rel="noreferrer">
                    {repository.name}
                  </a>
                </h3>
                <p className="repository-description">
                  {repository.description || "No description provided."}
                </p>
                <div className="repository-meta">
                  {repository.fork && <span><GitFork size={13} aria-hidden="true" /> Fork</span>}
                  {repository.language && <span className="repository-language">{repository.language}</span>}
                  <span><Star size={13} aria-hidden="true" /> {repository.stargazers_count}</span>
                  <span><Clock3 size={13} aria-hidden="true" /> {formatUpdatedDate(repository.updated_at)}</span>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
