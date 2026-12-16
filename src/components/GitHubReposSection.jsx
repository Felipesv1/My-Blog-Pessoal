import React, { useEffect, useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { PROJECTS } from "../data/content";
import { fetchAllGitHubRepos, LANGUAGE_COLORS } from "../services/github";
import { BrandIcon, UiIcon } from "./Icons";

const PAGE_STEP = 18;

function formatRelativeDate(isoDate, lang) {
  if (!isoDate) return "";
  try {
    const date = new Date(isoDate);
    return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "pt-BR", {
      month: "short",
      year: "numeric",
    }).format(date);
  } catch {
    return "";
  }
}

export default function GitHubReposSection() {
  const { lang } = useApp();
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | ready | error
  const [errorCode, setErrorCode] = useState(null);
  const [selectedLang, setSelectedLang] = useState("all");
  const [sortBy, setSortBy] = useState("recent"); // recent | stars | name
  const [onlyDemo, setOnlyDemo] = useState(false);
  const [hideForks, setHideForks] = useState(true);
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_STEP);

  const curatedImageByRepoName = useMemo(() => {
    const map = new Map();
    for (const p of PROJECTS) {
      const slug = p.repo.split("/").pop()?.toLowerCase();
      if (slug) map.set(slug, p.image);
    }
    return map;
  }, []);

  const loadRepos = async (force = false, signal) => {
    setStatus("loading");
    setErrorCode(null);
    try {
      const data = await fetchAllGitHubRepos({ force, signal });
      setRepos(data.repos);
      setStatus("ready");
    } catch (err) {
      if (err?.name === "AbortError") return;
      setErrorCode(err?.message || "NETWORK");
      setStatus("error");
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    loadRepos(false, controller.signal);
    return () => controller.abort();
  }, []);

  const languages = useMemo(() => {
    const counts = new Map();
    for (const r of repos) {
      if (hideForks && r.isFork) continue;
      counts.set(r.language, (counts.get(r.language) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
  }, [repos, hideForks]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = repos.filter((repo) => {
      if (hideForks && repo.isFork) return false;
      if (onlyDemo && !repo.homepage) return false;
      if (selectedLang !== "all" && repo.language !== selectedLang) return false;
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q) ||
        repo.topics.some((topic) => topic.toLowerCase().includes(q))
      );
    });

    const sorted = [...list];
    if (sortBy === "stars") {
      sorted.sort((a, b) => b.stars - a.stars || new Date(b.updatedAt) - new Date(a.updatedAt));
    } else if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    }
    return sorted;
  }, [repos, hideForks, onlyDemo, selectedLang, query, sortBy]);

  const stats = useMemo(() => {
    const own = repos.filter((r) => !r.isFork);
    const demos = own.filter((r) => Boolean(r.homepage)).length;
    const stars = own.reduce((acc, r) => acc + r.stars, 0);
    return { total: repos.length, own: own.length, demos, stars };
  }, [repos]);

  const visibleRepos = filtered.slice(0, visibleCount);
  const remaining = Math.max(0, filtered.length - visibleCount);

  const isEn = lang === "en";

  return (
    <section id="github-repos" className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-head-copy">
            <span className="eyebrow">
              <BrandIcon id="github" size={14} />
              <span>
                {isEn
                  ? "LIVE GITHUB API // @FELIPESV1"
                  : "INTEGRAÇÃO AO VIVO // GITHUB API @FELIPESV1"}
              </span>
            </span>
            <h2 className="section-title">
              {isEn ? "All my GitHub" : "Todos os meus"}{" "}
              <span className="serif-accent">
                {isEn ? "repositories" : "repositórios"}
              </span>
            </h2>
            <p className="section-lead">
              {isEn
                ? "Synced directly from the GitHub API with language filters, live demos and real-time search."
                : "Sincronizado diretamente com a API pública do GitHub, com filtros por linguagem, demos ao vivo e busca instantânea."}
            </p>
          </div>

          <div className="github-head-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => loadRepos(true)}
              disabled={status === "loading"}
            >
              <span>
                {status === "loading"
                  ? isEn
                    ? "Syncing..."
                    : "Sincronizando..."
                  : isEn
                  ? "Refresh API"
                  : "Atualizar"}
              </span>
            </button>
            <a
              href="https://github.com/Felipesv1?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <BrandIcon id="github" size={16} />
              <span>{isEn ? "Open GitHub" : "Abrir GitHub"}</span>
              <UiIcon name="arrow-up-right" size={15} />
            </a>
          </div>
        </div>

        {/* Live Telemetry Strip */}
        {status === "ready" && (
          <div className="gh-stats-bar">
            <div className="gh-stat">
              <strong>{stats.total}</strong>
              <span>{isEn ? "Public repos" : "Repositórios públicos"}</span>
            </div>
            <div className="gh-stat">
              <strong>{stats.own}</strong>
              <span>{isEn ? "Original projects" : "Projetos autorais"}</span>
            </div>
            <div className="gh-stat">
              <strong>{stats.demos}</strong>
              <span>{isEn ? "Live demos" : "Com demo ao vivo"}</span>
            </div>
            <div className="gh-stat">
              <strong>{languages.length}</strong>
              <span>{isEn ? "Languages" : "Linguagens"}</span>
            </div>
          </div>
        )}

        {/* Controls */}
        {status === "ready" && (
          <>
            <div className="portfolio-toolbar">
              <div className="filter-pills" role="group" aria-label={isEn ? "Filter by language" : "Filtrar por linguagem"}>
                <button
                  type="button"
                  className={`filter-pill${selectedLang === "all" ? " is-active" : ""}`}
                  aria-pressed={selectedLang === "all"}
                  onClick={() => {
                    setSelectedLang("all");
                    setVisibleCount(PAGE_STEP);
                  }}
                >
                  {isEn ? "All" : "Todas"} ({hideForks ? stats.own : stats.total})
                </button>
                {languages.map(([language, count]) => (
                  <button
                    key={language}
                    type="button"
                    className={`filter-pill${selectedLang === language ? " is-active" : ""}`}
                    aria-pressed={selectedLang === language}
                    onClick={() => {
                      setSelectedLang(language);
                      setVisibleCount(PAGE_STEP);
                    }}
                  >
                    <span
                      className="lang-dot"
                      style={{ backgroundColor: LANGUAGE_COLORS[language] || "#a855f7" }}
                      aria-hidden="true"
                    />
                    <span>
                      {language} ({count})
                    </span>
                  </button>
                ))}
              </div>

              <div className="gh-controls-right">
                <div className="search-wrap">
                  <span className="search-icon" aria-hidden="true">
                    <UiIcon name="search" size={18} />
                  </span>
                  <input
                    type="search"
                    className="search-input"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setVisibleCount(PAGE_STEP);
                    }}
                    placeholder={
                      isEn
                        ? "Search repositories (e.g., arquivo-mcu, Python, C)..."
                        : "Buscar repositório (ex: arquivo-mcu, Python, C)..."
                    }
                    aria-label={isEn ? "Search GitHub repositories" : "Buscar repositórios do GitHub"}
                  />
                </div>

                <label className="gh-select-wrap">
                  <span className="sr-only">{isEn ? "Sort repositories" : "Ordenar repositórios"}</span>
                  <select
                    className="gh-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label={isEn ? "Sort repositories" : "Ordenar repositórios"}
                  >
                    <option value="recent">{isEn ? "Most recent" : "Mais recentes"}</option>
                    <option value="stars">{isEn ? "Most stars" : "Mais estrelas"}</option>
                    <option value="name">{isEn ? "Name (A–Z)" : "Nome (A–Z)"}</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="gh-toggles">
              <button
                type="button"
                className={`filter-pill${onlyDemo ? " is-active" : ""}`}
                aria-pressed={onlyDemo}
                onClick={() => {
                  setOnlyDemo((v) => !v);
                  setVisibleCount(PAGE_STEP);
                }}
              >
                {isEn ? "Live demos only" : "Apenas com demo ao vivo"}
              </button>
              <button
                type="button"
                className={`filter-pill${!hideForks ? " is-active" : ""}`}
                aria-pressed={!hideForks}
                onClick={() => {
                  setHideForks((v) => !v);
                  setVisibleCount(PAGE_STEP);
                }}
              >
                {hideForks
                  ? isEn
                    ? "Include forks"
                    : "Incluir forks"
                  : isEn
                  ? "Showing forks"
                  : "Exibindo forks"}
              </button>
              <span className="results-meta" style={{ marginBottom: 0 }}>
                {isEn
                  ? `Showing ${visibleRepos.length} of ${filtered.length} repositories`
                  : `Exibindo ${visibleRepos.length} de ${filtered.length} repositórios`}
              </span>
            </div>
          </>
        )}

        {/* Loading Skeleton */}
        {(status === "idle" || status === "loading") && repos.length === 0 && (
          <div className="repos-grid" aria-busy="true" aria-label={isEn ? "Loading repositories" : "Carregando repositórios"}>
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="repo-card repo-skeleton" aria-hidden="true">
                <div className="skel-line skel-sm" />
                <div className="skel-line skel-lg" />
                <div className="skel-line skel-md" />
              </div>
            ))}
          </div>
        )}

        {/* Error Fallback */}
        {status === "error" && repos.length === 0 && (
          <div className="empty-state">
            <p>
              {errorCode === "RATE_LIMIT"
                ? isEn
                  ? "GitHub API rate limit reached temporarily. You can browse all repositories directly on GitHub."
                  : "Limite temporário da API pública do GitHub atingido. Você pode ver todos os repositórios diretamente no GitHub."
                : isEn
                ? "Could not connect to GitHub API right now."
                : "Não foi possível conectar à API do GitHub no momento."}
            </p>
            <div className="project-actions">
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => loadRepos(true)}>
                {isEn ? "Try again" : "Tentar novamente"}
              </button>
              <a
                href="https://github.com/Felipesv1?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <span>GitHub @Felipesv1</span>
                <UiIcon name="arrow-up-right" size={15} />
              </a>
            </div>
          </div>
        )}

        {/* Repository Cards */}
        {status === "ready" && filtered.length > 0 && (
          <>
            <div className="repos-grid">
              {visibleRepos.map((repo) => {
                const thumb = curatedImageByRepoName.get(repo.name.toLowerCase());
                return (
                  <article key={repo.id} className="repo-card">
                    {thumb && (
                      <div className="repo-thumb-strip">
                        <img
                          src={thumb}
                          alt={`Preview de ${repo.name}`}
                          width="640"
                          height="400"
                          loading="lazy"
                          decoding="async"
                          className="repo-thumb-img"
                        />
                      </div>
                    )}

                    <div className="repo-card-inner">
                      <div className="repo-top">
                        <span className="repo-lang">
                          <span
                            className="lang-dot"
                            style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || "#a855f7" }}
                            aria-hidden="true"
                          />
                          <span>{repo.language}</span>
                        </span>
                        <span className="repo-date">
                          {formatRelativeDate(repo.updatedAt, lang)}
                        </span>
                      </div>

                      <h3 className="repo-name">{repo.name}</h3>

                      <p className="repo-desc">
                        {repo.description ||
                          (isEn
                            ? `Repository in ${repo.language} built by Felipe Pereira.`
                            : `Repositório em ${repo.language} desenvolvido por Felipe Pereira.`)}
                      </p>

                      {repo.topics.length > 0 && (
                        <div className="project-tags">
                          {repo.topics.map((topic) => (
                            <span key={topic} className="tech-pill">
                              #{topic}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="repo-footer">
                        <div className="repo-meta-counts">
                          {repo.stars > 0 && <span>★ {repo.stars}</span>}
                          {repo.forks > 0 && <span>⑂ {repo.forks}</span>}
                          {repo.isFork && <span className="tech-pill">Fork</span>}
                        </div>

                        <div className="project-actions">
                          <a
                            href={repo.htmlUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                            aria-label={`${isEn ? "Code" : "Código"} — ${repo.name}`}
                          >
                            <BrandIcon id="github" size={15} />
                            <span>{isEn ? "Code" : "Código"}</span>
                          </a>
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-primary btn-sm"
                              aria-label={`${isEn ? "Live Demo" : "Demo"} — ${repo.name}`}
                            >
                              <span>Demo</span>
                              <UiIcon name="arrow-up-right" size={14} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {remaining > 0 && (
              <div className="gh-load-more">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setVisibleCount((c) => c + PAGE_STEP)}
                >
                  {isEn
                    ? `Load more (${remaining} remaining)`
                    : `Carregar mais (${remaining} restantes)`}
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setVisibleCount(filtered.length)}
                >
                  {isEn
                    ? `Show all ${filtered.length}`
                    : `Mostrar todos (${filtered.length})`}
                </button>
              </div>
            )}
          </>
        )}

        {status === "ready" && filtered.length === 0 && (
          <div className="empty-state">
            <p>
              {isEn
                ? "No GitHub repositories match your filters."
                : "Nenhum repositório do GitHub corresponde aos filtros atuais."}
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setSelectedLang("all");
                setOnlyDemo(false);
                setQuery("");
                setVisibleCount(PAGE_STEP);
              }}
            >
              {isEn ? "Clear filters" : "Limpar filtros"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
