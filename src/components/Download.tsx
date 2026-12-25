import { useState } from 'react';
import { useLatestRelease } from '../hooks/useLatestRelease';

interface InstallerOption {
  title: string;
  badge: string;
  filename: string;
  description: string;
  buttonLabel: string;
  buttonIcon: string;
  recommended?: boolean;
  tabularFilename?: boolean;
}

const getInstallers = (version: string): InstallerOption[] => [
  {
    title: 'NSIS Installer',
    badge: 'Recommended',
    filename: `audiofork_${version}_x64-setup.exe`,
    description:
      'Guided setup with Start Menu shortcut and built-in one-tap updater support.',
    buttonLabel: 'Download .exe',
    buttonIcon: 'download',
    recommended: true,
    tabularFilename: true,
  },
  {
    title: 'MSI Package',
    badge: 'Windows Installer',
    filename: `audiofork_${version}_x64_en-US.msi`,
    description:
      'Standard Windows Installer package for clean system-wide deployment.',
    buttonLabel: 'Download .msi',
    buttonIcon: 'download',
    tabularFilename: true,
  },
  {
    title: 'Portable Build',
    badge: 'No Install',
    filename: 'audiofork-portable.exe',
    description:
      'Run directly from any folder or USB drive without modifying Windows registry entries.',
    buttonLabel: 'Download Portable',
    buttonIcon: 'folder_zip',
  },
];

export function Download() {
  const { tag, version, assetDownloads } = useLatestRelease();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const installers = getInstallers(version);
  return (
    <section
      id="download"
      className="py-section px-page-margin bg-light-surface-container-low"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="max-w-2xl mb-gutter-xl flex flex-col gap-gutter-sm">
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
          >
            Download AudioFork {tag}
          </h2>
          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-light-on-surface-variant text-pretty"
          >
            Choose the Windows installer that fits your setup. All builds are
            compiled via GitHub Actions and released under the MIT License.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {installers.map((item, index) => {
            const isHighlighted =
              hoveredIndex === index ||
              (hoveredIndex === null && Boolean(item.recommended));

            return (
            <article
              key={item.title}
              className={`bg-light-surface-container-lowest rounded-xl p-gutter-xl${
                item.recommended ? ' shadow-sm ring-2 ring-light-primary/20' : ''
              } flex flex-col justify-between gap-gutter-lg h-full`}
            >
              <div className="flex flex-col gap-gutter-sm">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <h3
                    data-design-text-token="title-lg"
                    className="font-headline text-title-lg text-light-on-surface"
                  >
                    {item.title}
                  </h3>
                  <span
                    data-design-text-token="label-sm"
                    className={`font-body text-label-sm shrink-0 whitespace-nowrap px-3 py-1 rounded-full ${
                      item.recommended
                        ? 'bg-light-secondary-container text-light-on-secondary-container'
                        : 'bg-light-surface-container text-light-on-surface-variant'
                    }`}
                  >
                    {item.badge}
                  </span>
                </header>
                <p
                  data-design-text-token="mono-sm"
                  className={`font-mono text-mono-sm text-light-on-surface-variant${
                    item.tabularFilename ? ' tabular-nums' : ''
                  }`}
                >
                  {item.filename}
                </p>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  {item.description}
                </p>
              </div>
              <footer className="flex flex-col gap-gutter-xs">
                <a
                  href={`https://github.com/VimukthiPramudantha/audiofork/releases/download/${tag}/${item.filename}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full ${
                    isHighlighted
                      ? 'bg-light-primary text-light-on-primary shadow-md scale-[1.02]'
                      : 'bg-light-secondary-container text-light-on-secondary-container scale-100'
                  } transition-all duration-300 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary`}
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    {item.buttonIcon}
                  </span>
                  <span
                    data-design-text-token="label-lg"
                    className="font-body text-label-lg"
                  >
                    {item.buttonLabel}
                  </span>
                </a>
                <p
                  data-design-text-token="mono-sm"
                  className="font-mono text-mono-sm text-light-on-surface-variant text-center tabular-nums"
                >
                  {typeof assetDownloads[item.filename] === 'number'
                    ? `${assetDownloads[item.filename].toLocaleString()} downloads (${tag})`
                    : `Release ${tag}`}
                </p>
              </footer>
            </article>
            );
          })}
        </div>

        {/* System Requirements & Architecture Tonal Strip */}
        <div className="mt-gutter-md rounded-xl bg-light-surface-container-lowest p-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h3
              data-design-text-token="title-md"
              className="font-headline text-title-md text-light-on-surface"
            >
              System Requirements
            </h3>
            <p
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              Windows 10 (1803 / RS4 or later) or Windows 11 (64-bit x64) with
              Microsoft Edge WebView2 Runtime (pre-installed on Windows 11).
            </p>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h3
              data-design-text-token="title-md"
              className="font-headline text-title-md text-light-on-surface"
            >
              Open-Source Architecture
            </h3>
            <p
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              Built with Tauri v2, React 19, TypeScript, and Rust (Windows WASAPI).
              Licensed under the MIT License.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
