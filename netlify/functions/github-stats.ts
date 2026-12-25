const REPO = 'VimukthiPramudantha/audiofork';
const TWELVE_HOURS_SEC = 12 * 60 * 60;

export async function handler() {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'AudioFork-WebSite',
  };

  const token = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process?.env?.GITHUB_TOKEN;

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const [repoRes, releasesRes, contributorsRes, actionsRes] =
      await Promise.allSettled([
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
      ]);

    const repoData = repoRes.status === 'fulfilled' ? repoRes.value : null;
    const releasesData =
      releasesRes.status === 'fulfilled' && Array.isArray(releasesRes.value)
        ? releasesRes.value
        : null;
    const contributors =
      contributorsRes.status === 'fulfilled' &&
      Array.isArray(contributorsRes.value)
        ? contributorsRes.value
        : [];
    const actionsData =
      actionsRes.status === 'fulfilled' ? actionsRes.value : null;

    let deploymentStatus = 'Passing';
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
          (total: number, rel: { assets?: Array<{ download_count?: number }> }) =>
            total + sumAssets(rel.assets),
          0,
        )
      : null;

    const payload = {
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
      contributors,
    };

    const hasData = Boolean(repoData || releasesData);

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': hasData
          ? `public, max-age=0, s-maxage=${TWELVE_HOURS_SEC}`
          : 'no-store',
        'Netlify-CDN-Cache-Control': hasData
          ? `public, s-maxage=${TWELVE_HOURS_SEC}, stale-while-revalidate=3600`
          : 'no-store',
      },
      body: JSON.stringify(payload),
    };
  } catch {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      body: JSON.stringify({ error: 'Failed to fetch GitHub stats' }),
    };
  }
}
