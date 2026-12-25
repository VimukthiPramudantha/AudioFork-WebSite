import { useEffect, useState } from 'react';

interface Contributor {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
}

interface GitHubStats {
  stars: number | null;
  forks: number | null;
  releases: number | null;
  latestTag: string;
  latestDownloads: number | null;
  allTimeDownloads: number | null;
  deploymentStatus: 'Passing' | 'Running' | 'Failed' | 'Unknown';
  contributors: Contributor[];
}

const REPO = 'VimukthiPramudantha/audiofork';
const REPO_URL = `https://github.com/${REPO}`;
const CACHE_KEY = 'audiofork_github_stats_v2';
const CACHE_TTL_MS = 12 * 60 * 60 * 1000;

export function GitHubSection() {
  const [rateLimited, setRateLimited] = useState(false);
  const [stats, setStats] = useState<GitHubStats>(() => {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { ts: number; data: GitHubStats };
        if (Date.now() - parsed.ts < CACHE_TTL_MS) {
          return parsed.data;
        }
      }
    } catch {
    }
    return {
      stars: null,
      forks: null,
      releases: null,
      latestTag: 'v0.2.0',
      latestDownloads: null,
      allTimeDownloads: null,
      deploymentStatus: 'Passing',
      contributors: [],
    };
  });

  useEffect(() => {
    let active = true;
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { ts: number; data: GitHubStats };
        if (Date.now() - parsed.ts < CACHE_TTL_MS) {
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }

    const headers = { Accept: 'application/vnd.github+json' };

    fetch('/.netlify/functions/github-stats')
      .then((r) => (r.ok ? (r.json() as Promise<GitHubStats>) : null))
      .then((fnData) => {
        if (!active) return;
        if (fnData && (fnData.stars !== null || fnData.releases !== null)) {
          setStats(fnData);
          setRateLimited(false);
          try {
            localStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ ts: Date.now(), data: fnData }),
            );
          } catch {
            // Ignore storage errors
          }
          return;
        }

        return Promise.allSettled([
      fetch(`https://api.github.com/repos/${REPO}`, { headers }).then((r) =>
        r.ok ? r.json() : null,
      ),
      fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, {
        headers,
      }).then((r) => (r.ok ? r.json() : null)),
      fetch(`https://api.github.com/repos/${REPO}/contributors?per_page=8`, {
        headers,
      }).then((r) => (r.ok ? r.json() : null)),
      fetch(`https://api.github.com/repos/${REPO}/actions/runs?per_page=1`, {
        headers,
      }).then((r) => (r.ok ? r.json() : null)),
    ]).then(([repoRes, releasesRes, contributorsRes, actionsRes]) => {
      if (!active) return;

      const repoData =
        repoRes.status === 'fulfilled' ? repoRes.value : null;
      const releasesData =
        releasesRes.status === 'fulfilled' && Array.isArray(releasesRes.value)
          ? releasesRes.value
          : null;
      const contributorsData =
        contributorsRes.status === 'fulfilled' &&
        Array.isArray(contributorsRes.value)
          ? (contributorsRes.value as Contributor[])
          : [];
      const actionsData =
        actionsRes.status === 'fulfilled' ? actionsRes.value : null;

      let deploymentStatus: GitHubStats['deploymentStatus'] = 'Passing';
      const latestRun = actionsData?.workflow_runs?.[0];
      if (latestRun) {
        if (latestRun.status !== 'completed') {
          deploymentStatus = 'Running';
        } else if (latestRun.conclusion === 'success') {
          deploymentStatus = 'Passing';
        } else if (latestRun.conclusion) {
          deploymentStatus = 'Failed';
        }
      }

      const sumAssets = (
        assets?: Array<{ download_count?: number }>,
      ): number =>
        Array.isArray(assets)
          ? assets.reduce((sum, a) => sum + (a.download_count ?? 0), 0)
          : 0;

      const latestDownloads = releasesData?.[0]
        ? sumAssets(releasesData[0].assets)
        : null;
      const allTimeDownloads = releasesData
        ? releasesData.reduce(
            (total, rel) => total + sumAssets(rel.assets),
            0,
          )
        : null;

      const nextStats: GitHubStats = {
        stars:
          typeof repoData?.stargazers_count === 'number'
            ? repoData.stargazers_count
            : null,
        forks:
          typeof repoData?.forks_count === 'number'
            ? repoData.forks_count
            : null,
        releases: releasesData ? releasesData.length : null,
        latestTag: releasesData?.[0]?.tag_name ?? 'v0.2.0',
        latestDownloads,
        allTimeDownloads,
        deploymentStatus,
        contributors: contributorsData,
      };

      setStats(nextStats);
      if (repoData || releasesData) {
        setRateLimited(false);
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ ts: Date.now(), data: nextStats }),
          );
        } catch {
        }
      } else {
        setRateLimited(true);
      }
    });
    });

    return () => {
      active = false;
    };
  }, []);

  const metricCards = [
    {
      icon: 'star',
      label: 'Stars',
      value: stats.stars !== null ? stats.stars.toLocaleString() : '—',
      sub: 'GitHub stargazers',
    },
    {
      icon: 'fork_right',
      label: 'Forks',
      value: stats.forks !== null ? stats.forks.toLocaleString() : '—',
      sub: 'Community forks',
    },
    {
      icon: 'sell',
      label: 'Releases',
      value: stats.releases !== null ? stats.releases.toLocaleString() : '—',
      sub: `Latest ${stats.latestTag}`,
    },
    {
      icon: 'download',
      label: 'Latest Downloads',
      value:
        stats.latestDownloads !== null
          ? stats.latestDownloads.toLocaleString()
          : '—',
      sub: `For ${stats.latestTag}`,
    },
    {
      icon: 'cloud_download',
      label: 'All-Time Downloads',
      value:
        stats.allTimeDownloads !== null
          ? stats.allTimeDownloads.toLocaleString()
          : '—',
      sub: 'Across all releases',
    },
    {
      icon: 'rocket_launch',
      label: 'Deployment',
      value: stats.deploymentStatus,
      sub: 'GitHub Actions CI/CD',
      isStatus: true,
    },
  ];

  return (
    <section id="github" className="py-section px-page-margin">
      <div className="max-w-[1160px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container">
              <span
                className="material-symbols-outlined text-[16px]"
                aria-hidden="true"
              >
                code
              </span>
              <span
                data-design-text-token="label-sm"
                className="font-mono text-label-sm uppercase tracking-wider"
              >
                Open Source
              </span>
            </div>

            <h2
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
            >
              Built in the open on GitHub.
            </h2>
            <p
              data-design-text-token="body-lg"
              className="font-body text-body-lg text-light-on-surface-variant text-pretty"
            >
              Live repository telemetry, automated release builds, and the
              contributors behind AudioFork.
            </p>
            {rateLimited && (
              <p
                data-design-text-token="body-sm"
                className="font-mono text-body-sm text-warning"
              >
                GitHub API rate limit reached for this IP - live numbers will
                resume automatically once the limit resets.
              </p>
            )}
          </div>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-sm self-start md:self-auto px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span
              data-design-text-token="label-lg"
              className="font-body text-label-lg"
            >
              Explore Repository
            </span>
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              arrow_outward
            </span>
          </a>
        </div>

        {/* 6 M3 Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-md mb-gutter-md">
          {metricCards.map((card) => (
            <article
              key={card.label}
              className="bg-light-surface-container-low border border-light-outline-variant/40 hover:border-light-primary/40 hover:bg-light-surface-container rounded-xl p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  data-design-text-token="label-sm"
                  className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                >
                  {card.label}
                </span>
                <div
                  className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 ${
                    card.isStatus && stats.deploymentStatus === 'Passing'
                      ? 'bg-success/15 text-success'
                      : 'bg-light-secondary-container text-light-on-secondary-container'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    {card.icon}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {card.isStatus && (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      stats.deploymentStatus === 'Passing'
                        ? 'bg-success'
                        : stats.deploymentStatus === 'Running'
                          ? 'bg-warning'
                          : 'bg-light-outline'
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span
                  data-design-text-token="headline-md"
                  className="font-headline text-headline-md text-light-on-surface tabular-nums"
                >
                  {card.value}
                </span>
              </div>

              <span
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-light-on-surface-variant tabular-nums"
              >
                {card.sub}
              </span>
            </article>
          ))}
        </div>

        {/* Contributors M3 Tonal Card */}
        <article className="bg-light-surface-container-low border border-light-outline-variant/40 rounded-xl p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h3
              data-design-text-token="title-lg"
              className="font-headline text-title-lg text-light-on-surface"
            >
              Contributors
            </h3>
            <p
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              {stats.contributors.length > 0
                ? `${stats.contributors.length} contributor${stats.contributors.length === 1 ? '' : 's'} shaping AudioFork`
                : 'Open-source contributors on GitHub'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            {stats.contributors.length > 0 ? (
              stats.contributors.map((contributor) => (
                <a
                  key={contributor.id}
                  href={contributor.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${contributor.login} (${contributor.contributions} commits)`}
                  className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/40 text-light-on-surface hover:bg-light-secondary-container hover:text-light-on-secondary-container hover:border-transparent hover:shadow-sm"
                >
                  <img
                    src={contributor.avatar_url}
                    alt={`${contributor.login} avatar`}
                    className="w-7 h-7 rounded-full object-cover"
                    loading="lazy"
                  />
                  <span
                    data-design-text-token="label-sm"
                    className="font-mono text-label-sm text-light-on-surface"
                  >
                    {contributor.login}
                  </span>
                </a>
              ))
            ) : (
              <a
                href={`${REPO_URL}/graphs/contributors`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/40 text-light-on-surface hover:border-light-primary/50"
              >
                <span
                  data-design-text-token="label-sm"
                  className="font-mono text-label-sm"
                >
                  View Contributors on GitHub
                </span>
              </a>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
