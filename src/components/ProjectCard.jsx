import React from "react";
import { useApp } from "../context/AppContext";
import { BrandIcon, UiIcon } from "./Icons";

export default function ProjectCard({ project, priority = false, lcp = false, onPreview }) {
  const { lang, t } = useApp();
  const summary = lang === "en" ? project.summaryEn : project.summaryPt;

  return (
    <article className="project-card">
      <button
        type="button"
        className="project-media-btn"
        onClick={() => onPreview?.(project)}
        aria-label={`${project.title} — ${t.portfolio.previewBtn}`}
      >
        <img
          src={project.image}
          alt={`Preview do projeto ${project.title}`}
          width="640"
          height="400"
          loading={priority ? "eager" : "lazy"}
          fetchpriority={lcp ? "high" : undefined}
          decoding="async"
          className="project-img"
        />
        <span className="project-media-overlay" aria-hidden="true" />
      </button>

      <div className="project-body">
        <div className="project-tags">
          {project.tech.map((item) => (
            <span className="tech-pill" key={item}>
              {item}
            </span>
          ))}
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-summary">{summary}</p>

        <div className="project-actions">
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
            aria-label={`${t.home.viewCode} — ${project.title}`}
          >
            <BrandIcon id="github" size={16} />
            <span>{t.home.viewCode}</span>
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              aria-label={`${t.home.viewDemo} — ${project.title}`}
            >
              <span>{t.home.viewDemo}</span>
              <UiIcon name="arrow-up-right" size={15} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
