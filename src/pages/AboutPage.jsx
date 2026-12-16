import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { CERTIFICATIONS, HOBBIES, TIMELINE } from "../data/content";
import { HobbyIcon, UiIcon } from "../components/Icons";

export default function AboutPage() {
  const { lang, t } = useApp();

  return (
    <>
      <section className="page-hero">
        <div className="container about-hero-grid">
          <div className="portrait-stage">
            <div className="stage-halo" aria-hidden="true" />
            <div className="stage-ring" aria-hidden="true" />
            <div className="stage-ring-inner" aria-hidden="true" />
            <div className="portrait-frame">
              <img
                src="/images/felipe-480.webp"
                srcSet="/images/felipe-480.webp 480w, /images/felipe-760.webp 760w"
                sizes="(max-width: 768px) 260px, 400px"
                alt={t.hero.portraitAlt}
                width="480"
                height="451"
                fetchpriority="high"
                decoding="async"
                className="portrait-img"
              />
            </div>
            <div className="stage-tag">
              <UiIcon name="spark" size={14} />
              <span>PLT @GLOBO • 42 RIO</span>
            </div>
          </div>

          <div className="hero-copy">
            <span className="eyebrow">{t.about.eyebrow}</span>
            <h1 className="hero-title">
              {t.about.titleStart}{" "}
              <span className="serif-accent">{t.about.titleAccent}</span>{" "}
              {t.about.titleEnd}
            </h1>

            <div className="location-badge">
              <UiIcon name="map-pin" size={16} />
              <span>{t.about.location}</span>
            </div>

            <div className="bio-paragraphs">
              <p>{t.about.bio1}</p>
              <p>{t.about.bio2}</p>
              <p>{t.about.bio3}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" data-reveal>
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">{t.about.timelineEyebrow}</span>
              <h2 className="section-title">{t.about.timelineTitle}</h2>
            </div>
          </div>

          <div className="timeline-grid">
            {TIMELINE.map((item) => (
              <article className="timeline-card" key={`${item.period}-${item.org}`}>
                <div className="timeline-top">
                  <span className="timeline-period">{item.period}</span>
                  <span className="tech-pill">{item.org}</span>
                </div>
                <h3>{lang === "en" ? item.titleEn : item.titlePt}</h3>
                <p>{lang === "en" ? item.descEn : item.descPt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-reveal>
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">{t.about.certsEyebrow}</span>
              <h2 className="section-title">{t.about.certsTitle}</h2>
            </div>
          </div>

          <div className="certs-grid">
            {CERTIFICATIONS.map((cert) => (
              <article className="cert-card" key={cert.titleEn}>
                <span className="skill-tag">{cert.tag}</span>
                <h3>{lang === "en" ? cert.titleEn : cert.titlePt}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-reveal>
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">{t.about.hobbiesEyebrow}</span>
              <h2 className="section-title">{t.about.hobbiesTitle}</h2>
            </div>
          </div>

          <div className="hobbies-grid">
            {HOBBIES.map((hobby) => (
              <article className="hobby-card" key={hobby.id}>
                <div className="hobby-icon-wrap">
                  <HobbyIcon id={hobby.id} size={22} />
                </div>
                <h3>{lang === "en" ? hobby.titleEn : hobby.titlePt}</h3>
                <p>{lang === "en" ? hobby.descEn : hobby.descPt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-reveal>
        <div className="container">
          <div className="story-band">
            <div className="section-head-copy">
              <h2 className="section-title">{t.about.ctaTitle}</h2>
            </div>
            <div className="hero-actions">
              <Link to="/portfolio" className="btn btn-primary">
                <span>{t.about.ctaBtn}</span>
                <UiIcon name="arrow-right" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
