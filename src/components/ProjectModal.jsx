import React, { useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";
import { BrandIcon, UiIcon } from "./Icons";

export default function ProjectModal({ project, onClose }) {
  const { lang, t } = useApp();
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (prevFocus && typeof prevFocus.focus === "function") {
        prevFocus.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <h3 id="project-modal-title" className="project-title">
            {project.title}
          </h3>
          <button
            ref={closeBtnRef}
            type="button"
            className="ctrl-btn"
            onClick={onClose}
            aria-label={t.portfolio.closeModal}
          >
            <UiIcon name="close" size={18} />
          </button>
        </div>
        <img
          src={project.image}
          alt={`Preview do projeto ${project.title}`}
          width="640"
          height="400"
          className="modal-img"
        />
        <div className="modal-content">
          <div className="project-tags">
            {project.tech.map((tag) => (
              <span key={tag} className="tech-pill">
                {tag}
              </span>
            ))}
          </div>
          <p className="section-lead">
            {lang === "en" ? project.summaryEn : project.summaryPt}
          </p>
          <div className="project-actions">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <BrandIcon id="github" size={18} />
              <span>{t.home.viewCode}</span>
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>{t.home.viewDemo}</span>
                <UiIcon name="arrow-up-right" size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
