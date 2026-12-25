import { useEffect, useState } from 'react';

const FALLBACK_TAG = 'v0.2.0';
const GITHUB_LATEST_RELEASE_URL =
  'https://api.github.com/repos/VimukthiPramudantha/audiofork/releases/latest';

let cachedTagPromise: Promise<string> | null = null;

function normalizeTag(rawTag: string): string {
  const trimmed = rawTag.trim();
  if (!trimmed) return FALLBACK_TAG;
  return trimmed.startsWith('v') ? trimmed : `v${trimmed}`;
}

function fetchLatestTag(): Promise<string> {
  if (!cachedTagPromise) {
    cachedTagPromise = fetch(GITHUB_LATEST_RELEASE_URL, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        return res.json() as Promise<{ tag_name?: string }>;
      })
      .then((data) => normalizeTag(data.tag_name ?? FALLBACK_TAG))
      .catch(() => FALLBACK_TAG);
  }
  return cachedTagPromise;
}

export function useLatestRelease() {
  const [tag, setTag] = useState(FALLBACK_TAG);

  useEffect(() => {
    let active = true;
    fetchLatestTag().then((latest) => {
      if (active) setTag(latest);
    });
    return () => {
      active = false;
    };
  }, []);

  const version = tag.replace(/^v/, '');
  return { tag, version };
}
