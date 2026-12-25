const LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDiZIYziDYYQGuL9EgTvcufm1hcvLP1QIEwtl1KuEZQN_fEqkd1k8s_Iq976Hg0Wy8YS_hCKcw_xTRU-iHixyW0QgNIhwDqWy8SdyXSxsH_MzRnMDw65Lgbfu9uYXddiZqJn5wdkVvVxwZLNGvwgeln7OAAXLH_I_EJ60idAm7cLQvNZ2yrd0OssqrzV1A3z0PwbQfKq5upVBgrrOvRtb3_xfk0ZwrFXOiey2h-ezh3HNfxtZ8p390BOKEW';

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-light-surface/95">
      <div className="max-w-[1160px] mx-auto px-page-margin h-[72px] flex items-center justify-between gap-gutter-md">
        <a
          href="#"
          className="inline-flex items-center gap-gutter-sm px-2 py-1 rounded-full hover:bg-light-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <img
            src={LOGO_URL}
            alt="AudioFork logo"
            className="w-6 h-6 object-contain"
          />
          <span
            data-design-text-token="title-md"
            className="font-headline text-title-md text-light-on-surface"
          >
            audiofork.app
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
              v0.2.0
            </span>
            <span
              data-design-text-token="label-sm"
              className="font-mono text-label-sm px-2.5 py-1 text-light-on-surface-variant"
            >
              WIN x64
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
