import { useEffect, useState } from 'react';

const FALLBACK_TAG = 'v0.2.0';
const GITHUB_LATEST_RELEASE_URL =
  'https://api.github.com/repos/VimukthiPramudantha/audiofork/releases/latest';

export interface ReleaseAsset {
  name: string;
  downloadCount: number;
  browserDownloadUrl: string;
}

interface ReleaseInfo {
  tag: string;
  assetDownloads: Record<string, number>;
  assets: ReleaseAsset[];
}

let cachedReleasePromise: Promise<ReleaseInfo> | null = null;

function normalizeTag(rawTag: string): string {
  const trimmed = rawTag.trim();
  if (!trimmed) return FALLBACK_TAG;
  return trimmed.startsWith('v') ? trimmed : `v${trimmed}`;
}

function fetchLatestRelease(): Promise<ReleaseInfo> {
  if (!cachedReleasePromise) {
    cachedReleasePromise = fetch(GITHUB_LATEST_RELEASE_URL, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        return res.json() as Promise<{
          tag_name?: string;
          assets?: Array<{
            name?: string;
            download_count?: number;
            browser_download_url?: string;
          }>;
        }>;
      })
      .then((data) => {
        const assetDownloads: Record<string, number> = {};
        const assets: ReleaseAsset[] = [];
        if (Array.isArray(data.assets)) {
          for (const asset of data.assets) {
            if (!asset.name) continue;
            const downloadCount =
              typeof asset.download_count === 'number'
                ? asset.download_count
                : 0;
            assetDownloads[asset.name] = downloadCount;
            assets.push({
              name: asset.name,
              downloadCount,
              browserDownloadUrl:
                asset.browser_download_url ??
                `https://github.com/VimukthiPramudantha/audiofork/releases/latest/download/${asset.name}`,
            });
          }
        }
        return {
          tag: normalizeTag(data.tag_name ?? FALLBACK_TAG),
          assetDownloads,
          assets,
        };
      })
      .catch(() => ({ tag: FALLBACK_TAG, assetDownloads: {}, assets: [] }));
  }
  return cachedReleasePromise;
}

export function useLatestRelease() {
  const [release, setRelease] = useState<ReleaseInfo>({
    tag: FALLBACK_TAG,
    assetDownloads: {},
    assets: [],
  });

  useEffect(() => {
    let active = true;
    fetchLatestRelease().then((latest) => {
      if (active) setRelease(latest);
    });
    return () => {
      active = false;
    };
  }, []);

  const version = release.tag.replace(/^v/, '');
  return {
    tag: release.tag,
    version,
    assetDownloads: release.assetDownloads,
    assets: release.assets,
  };
}
