import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { SOCIAL_LINKS } from "../data/content";
import { BrandIcon, UiIcon } from "./Icons";

export default function Layout({ children }) {
  const { theme, lang, t, toggleTheme, toggleLang } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef(null);
  const menuBtnRef = useRef(null);
  const location = useLocation();

  // Close mobile menu and scroll to top on route change
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  // Close mobile menu with ESC key
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // GPU-composited scroll progress rail (zero React re-renders)
  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      if (progressRef.current) {
        progressRef.current.style.setProperty("--scroll-progress", ratio.toFixed(4));
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [location.pathname]);

  // Progressive scroll-reveal ONLY for below-the-fold sections
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));
    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const navItems = [
    { to: "/", label: t.nav.home, end: true },
    { to: "/about", label: t.nav.about },
    { to: "/portfolio", label: t.nav.portfolio },
  ];

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        {t.skipToContent}
      </a>
      <div className="cinema-ambient" aria-hidden="true" />
      <div className="cinema-progress" ref={progressRef} aria-hidden="true" />

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-mark">
            <span className="brand-monogram" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <text x="1" y="17" fill="currentColor" fontSize="13" fontWeight="800" fontFamily="system-ui, sans-serif">FP</text>
                <circle cx="20.5" cy="15.5" r="2.2" fill="var(--gold)" />
              </svg>
            </span>
            <span>Felipe Pereira</span>
          </Link>

          <nav aria-label="Navegação principal">
            <ul className="nav-desktop">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="ctrl-btn"
              onClick={toggleLang}
              aria-label={lang === "pt" ? `EN — ${t.nav.langSwitch}` : `PT — ${t.nav.langSwitch}`}
              title={t.nav.langSwitch}
            >
              {lang === "pt" ? "EN" : "PT"}
            </button>

            <button
              type="button"
              className="ctrl-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}
              title={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}
            >
              <UiIcon name={theme === "dark" ? "sun" : "moon"} size={18} />
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              className="ctrl-btn menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <UiIcon name={menuOpen ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Navegação móvel">
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  tabIndex={menuOpen ? 0 : -1}
                  className={({ isActive }) => `mobile-nav-link${isActive ? " is-active" : ""}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  <UiIcon name="arrow-right" size={18} />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-copy">
            <strong>Felipe Pereira</strong>
            <p>{t.footer.tagline}</p>
            <p>{t.footer.rights}</p>
          </div>

          <div className="footer-links">
            {SOCIAL_LINKS.map((net) => {
              const isMail = net.url.startsWith("mailto:");
              return (
                <a
                  key={net.id}
                  href={net.url}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noopener noreferrer"}
                  className="footer-icon-link"
                  aria-label={`${net.name} (${net.handle})`}
                >
                  <BrandIcon id={net.id} size={20} />
                </a>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}
