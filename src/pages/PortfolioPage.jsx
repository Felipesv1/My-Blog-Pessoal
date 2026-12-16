import React, { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { PROJECTS } from "../data/content";
import { UiIcon } from "../components/Icons";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import GitHubReposSection from "../components/GitHubReposSection";

const CATEGORY_KEYS = ["all", "apps", "landing", "pop", "ui"];

export default function PortfolioPage() {
  const { lang, t } = useApp();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchCat = category === "all" || project.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.tech.some((tag) => tag.toLowerCase().includes(q)) ||
        project.summaryPt.toLowerCase().includes(q) ||
        project.summaryEn.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">{t.portfolio.eyebrow}</span>
              <h1 className="hero-title">
                {t.portfolio.titleStart}{" "}
                <span className="serif-accent">{t.portfolio.titleAccent}</span>
              </h1>
              <p className="hero-subtitle">{t.portfolio.lead}</p>
            </div>
            <a href="#github-repos" className="btn btn-secondary">
              <span>
                {lang === "en"
                  ? "Jump to All GitHub Repos"
                  : "Ver Todos os Repositórios GitHub"}
              </span>
              <UiIcon name="arrow-right" size={16} />
            </a>
          </div>

        <div className="portfolio-toolbar">
          <div className="filter-pills" role="group" aria-label="Filtrar por categoria">
            {CATEGORY_KEYS.map((key) => {
              const count =
                key === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === key).length;
              return (
                <button
                  key={key}
                  type="button"
                  className={`filter-pill${category === key ? " is-active" : ""}`}
                  aria-pressed={category === key}
                  onClick={() => setCategory(key)}
                >
                  {t.portfolio.categories[key]} ({count})
                </button>
              );
            })}
          </div>

          <div className="search-wrap">
            <span className="search-icon" aria-hidden="true">
              <UiIcon name="search" size={18} />
            </span>
            <input
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.portfolio.searchPlaceholder}
              aria-label={t.portfolio.searchLabel}
            />
          </div>
        </div>

        <h2 className="sr-only">
          {lang === "en" ? "Curated visual showcase" : "Vitrine visual de projetos selecionados"}
        </h2>

        <p className="results-meta" aria-live="polite">
          {t.portfolio.resultsCount(filteredProjects.length)}
        </p>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                priority={index < 3}
                lcp={index === 0}
                onPreview={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>{t.portfolio.empty}</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setCategory("all");
                setQuery("");
              }}
            >
              {t.portfolio.clearFilter}
            </button>
          </div>
        )}
      </div>
      </section>

      <GitHubReposSection />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
