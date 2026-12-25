import { useState } from 'react';
import logoBlack from '../assets/logo-black.png';
import { useLatestRelease } from '../hooks/useLatestRelease';

export function Header() {
  const { tag } = useLatestRelease();
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  );

  const handleThemeChange = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = !isDark;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const applyTheme = () => {
      setIsDark(next);
      document.documentElement.classList.toggle('dark', next);
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition) {
      applyTheme();
      return;
    }

    const transition = doc.startViewTransition(applyTheme);
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: 'cubic-bezier(0.2, 0, 0, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    });
  };
  return (
    <header className="sticky top-0 z-30 bg-light-surface/95">
      <div className="max-w-[1160px] mx-auto px-page-margin h-[72px] flex items-center justify-between gap-gutter-md">
        <a
          href="#"
          className="inline-flex items-center gap-gutter-sm px-2 py-1 rounded-full hover:bg-light-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <img
            src={logoBlack}
            alt="AudioFork logo"
            className="w-6 h-6 object-contain"
          />
          <span
            data-design-text-token="title-md"
            className="font-headline text-title-md text-light-on-surface"
          >
            AudioFork
          </span>
        </a>

        <div className="flex items-center gap-gutter-sm">
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-gutter-xs mr-gutter-sm"
          >
            <a
              href="#features"
              className="px-gutter-md py-2 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors"
            >
              <span
                data-design-text-token="label-lg"
                className="font-body text-label-lg"
              >
                Capabilities
              </span>
            </a>
            <a
              href="#download"
              className="px-gutter-md py-2 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors"
            >
              <span
                data-design-text-token="label-lg"
                className="font-body text-label-lg"
              >
                Download
              </span>
            </a>
            <a
              href="https://github.com/VimukthiPramudantha/audiofork"
              target="_blank"
              rel="noopener noreferrer"
              className="px-gutter-md py-2 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors"
            >
              <span
                data-design-text-token="label-lg"
                className="font-body text-label-lg"
              >
                GitHub
              </span>
            </a>
          </nav>

          <div className="inline-flex items-center rounded-full bg-light-surface-container p-1">
            <span
              data-design-text-token="label-sm"
              className="font-mono text-label-sm px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container tabular-nums"
            >
              {tag}
            </span>
            <span
              data-design-text-token="label-sm"
              className="font-mono text-label-sm px-2.5 py-1 text-light-on-surface-variant"
            >
              WIN x64
            </span>
          </div>

          <button
            type="button"
            onClick={handleThemeChange}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface-variant hover:bg-light-secondary-container hover:text-light-on-secondary-container flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
