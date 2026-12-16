const GITHUB_USER = "Felipesv1";
const CACHE_KEY = "fp-github-repos-v1";
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572A5",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  Dockerfile: "#384d54",
  Shell: "#89e051",
  SCSS: "#c6538c",
};

function normalizeUrl(raw) {
  if (!raw || typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)) return `https://${trimmed}`;
  return null;
}

function mapRepo(repo) {
  return {
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description || "",
    htmlUrl: repo.html_url,
    homepage: normalizeUrl(repo.homepage),
    language: repo.language || "Outro",
    stars: repo.stargazers_count || 0,
    forks: repo.forks_count || 0,
    isFork: Boolean(repo.fork),
    isArchived: Boolean(repo.archived),
    topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 4) : [],
    updatedAt: repo.pushed_at || repo.updated_at,
  };
}

export function readCachedRepos() {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.repos)) return null;
    if (Date.now() - parsed.fetchedAt > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function fetchAllGitHubRepos({ force = false, signal } = {}) {
  if (!force) {
    const cached = readCachedRepos();
    if (cached) return cached;
  }

  const all = [];
  let page = 1;
  const maxPages = 5; // Up to 500 public repos safely

  while (page <= maxPages) {
    const url = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated&page=${page}`;
    const res = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
      signal,
    });

    if (!res.ok) {
      if (res.status === 403) {
        throw new Error("RATE_LIMIT");
      }
      throw new Error(`HTTP_${res.status}`);
    }

    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    all.push(...batch.map(mapRepo));
    if (batch.length < 100) break;
    page += 1;
  }

  // Deduplicate by id and keep most recently pushed first
  const uniqueMap = new Map();
  for (const repo of all) {
    if (repo.name.toLowerCase() === GITHUB_USER.toLowerCase()) continue; // skip profile README repo
    uniqueMap.set(repo.id, repo);
  }
  const repos = Array.from(uniqueMap.values()).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  const payload = {
    repos,
    fetchedAt: Date.now(),
    username: GITHUB_USER,
  };

  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }

  return payload;
}
