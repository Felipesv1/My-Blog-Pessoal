import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { PROJECTS, SKILLS, SOCIAL_LINKS } from "../data/content";
import { BrandIcon, HobbyIcon, UiIcon } from "../components/Icons";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";

export default function HomePage() {
  const { lang, t } = useApp();
  const [selectedProject, setSelectedProject] = useState(null);
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <>
      {/* SCENE 01: HERO (Zero reveal delay -> Instant LCP!) */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <UiIcon name="spark" size={14} />
              <span>{t.hero.eyebrow}</span>
            </span>

            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{t.hero.status}</span>
            </div>

            <h1 className="hero-title">
              {t.hero.headlineStart}{" "}
              <span className="serif-accent">{t.hero.headlineAccent}</span>{" "}
              {t.hero.headlineEnd}
            </h1>

            <p className="hero-subtitle">{t.hero.subtitle}</p>

            <div className="hero-actions">
              <Link to="/portfolio" className="btn btn-primary">
                <span>{t.hero.ctaPrimary}</span>
                <UiIcon name="arrow-right" size={18} />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                <span>{t.hero.ctaSecondary}</span>
              </Link>
            </div>

            <div className="hero-metrics">
              <div className="metric-item">
                <span className="metric-value">22</span>
                <span className="metric-label">{t.hero.metricProjects}</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">06</span>
                <span className="metric-label">{t.hero.metricTech}</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">2022</span>
                <span className="metric-label">{t.hero.metricSince}</span>
              </div>
            </div>
          </div>

          <div className="portrait-stage">
            <div className="stage-halo" aria-hidden="true" />
            <div className="stage-ring" aria-hidden="true" />
            <div className="stage-ring-inner" aria-hidden="true" />
            <div className="portrait-frame">
              <img
                src="/images/felipe-480.webp"
                srcSet="/images/felipe-480.webp 480w, /images/felipe-760.webp 760w"
                sizes="(max-width: 768px) 260px, 420px"
                alt={t.hero.portraitAlt}
                width="480"
                height="451"
                fetchpriority="high"
                decoding="async"
                className="portrait-img"
              />
            </div>
            <div className="stage-tag">
              <span className="status-dot" aria-hidden="true" />
              <span>FULL-STACK // 42 RIO</span>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 02: TECHNICAL STACK */}
      <section className="section" data-reveal>
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">{t.home.stackEyebrow}</span>
              <h2 className="section-title">
                {t.home.stackTitle}{" "}
                <span className="serif-accent">{t.home.stackTitleAccent}</span>
              </h2>
              <p className="section-lead">{t.home.stackLead}</p>
            </div>
          </div>

          <div className="skills-grid">
            {SKILLS.map((skill) => (
              <a
                key={skill.id}
                href={skill.url}
                target="_blank"
                rel="noopener noreferrer"
                className="skill-card"
              >
                <div className="skill-top">
                  <div className="skill-icon-box">
                    <BrandIcon id={skill.id} size={26} />
                  </div>
                  <span className="skill-tag">
                    {lang === "en" ? skill.tagEn : skill.tagPt}
                  </span>
                </div>
                <h3 className="skill-name">
                  {lang === "en" && skill.nameEn ? skill.nameEn : skill.name}
                </h3>
                <p className="skill-detail">
                  {lang === "en" ? skill.detailEn : skill.detailPt}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 03: FEATURED PORTFOLIO REEL */}
      <section className="section" data-reveal>
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">{t.home.reelEyebrow}</span>
              <h2 className="section-title">
                {t.home.reelTitle}{" "}
                <span className="serif-accent">{t.home.reelTitleAccent}</span>
              </h2>
              <p className="section-lead">{t.home.reelLead}</p>
            </div>
            <Link to="/portfolio" className="btn btn-secondary">
              <span>{t.home.reelAllBtn}</span>
              <UiIcon name="arrow-right" size={17} />
            </Link>
          </div>

          <div className="projects-grid">
            {featured.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onPreview={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 04: ORIGIN STORY */}
      <section className="section" data-reveal>
        <div className="container">
          <div className="story-band">
            <div className="section-head-copy">
              <span className="eyebrow">{t.home.storyEyebrow}</span>
              <h2 className="section-title">
                {t.home.storyTitle}{" "}
                <span className="serif-accent">{t.home.storyTitleAccent}</span>
              </h2>
              <p className="section-lead">{t.home.storyBody}</p>
              <div className="hero-actions">
                <Link to="/about" className="btn btn-primary">
                  <span>{t.home.storyBtn}</span>
                  <UiIcon name="arrow-right" size={17} />
                </Link>
              </div>
            </div>

            <div className="story-highlights">
              <div className="story-chip">
                <div className="story-chip-icon">
                  <UiIcon name="map-pin" size={20} />
                </div>
                <div>
                  <strong>Complexo da Maré, RJ</strong>
                  <span>Bonsucesso • Rio de Janeiro</span>
                </div>
              </div>
              <div className="story-chip">
                <div className="story-chip-icon">
                  <UiIcon name="code" size={20} />
                </div>
                <div>
                  <strong>Vai na Web &amp; Escola 42 | Rio</strong>
                  <span>Full-Stack • React • TypeScript • C</span>
                </div>
              </div>
              <div className="story-chip">
                <div className="story-chip-icon">
                  <HobbyIcon id="bass" size={20} />
                </div>
                <div>
                  <strong>{lang === "en" ? "Music, Chess & Sports" : "Música, Xadrez & Esportes"}</strong>
                  <span>{lang === "en" ? "Bass guitar, strategy & teamwork" : "Contrabaixo, estratégia e trabalho em equipe"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 05: NETWORKS */}
      <section className="section" data-reveal>
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">{t.home.networkEyebrow}</span>
              <h2 className="section-title">
                {t.home.networkTitle}{" "}
                <span className="serif-accent">{t.home.networkTitleAccent}</span>
              </h2>
              <p className="section-lead">{t.home.networkLead}</p>
            </div>
          </div>

          <div className="networks-grid">
            {SOCIAL_LINKS.map((net) => (
              <a
                key={net.id}
                href={net.url}
                target="_blank"
                rel="noopener noreferrer"
                className="network-card"
              >
                <div className="network-top">
                  <div className="network-icon">
                    <BrandIcon id={net.id} size={24} />
                  </div>
                  <UiIcon name="arrow-up-right" size={20} />
                </div>
                <h3 className="skill-name">{net.name}</h3>
                <span className="network-handle">{net.handle}</span>
                <p className="skill-detail">
                  {lang === "en" ? net.descEn : net.descPt}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Quick-View Modal for Featured Reel */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
