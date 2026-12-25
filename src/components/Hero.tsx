import logoBlack from '../assets/logo-black.png';

interface MiniTile {
  icon: string;
  title: string;
  subtitle: string;
  tabular?: boolean;
}

const MINI_TILES: MiniTile[] = [
  {
    icon: 'alt_route',
    title: 'WASAPI',
    subtitle: 'Instant per-app routing',
  },
  {
    icon: 'memory',
    title: '~130 MB',
    subtitle: 'Freed in tray mode',
    tabular: true,
  },
  {
    icon: 'tune',
    title: '5-Band EQ',
    subtitle: '-12 to +12 dB tuning',
    tabular: true,
  },
];

export function Hero() {
  return (
    <section className="pt-gutter-xl pb-section px-page-margin">
      <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Column: Commanding M3 Display + Precision Routing Card + 3 Spec Tiles + Dual Action Pills */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-light-on-surface text-light-surface">
              <span
                className="w-1.5 h-1.5 rounded-full bg-success"
                aria-hidden="true"
              />
              <span
                data-design-text-token="mono-sm"
                className="font-mono text-mono-sm uppercase tracking-wider"
              >
                Windows WASAPI Engine
              </span>
            </div>

            <h1
              data-design-text-token="display-lg"
              className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance tracking-tight"
            >
              AudioFork.
            </h1>
            <p
              data-design-text-token="body-lg"
              className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-xl"
            >
              Total control over every Windows audio stream. Isolate, reroute, and
              shape any running process to any output device in real time—zero
              compromise, quietly from your tray.
            </p>
          </div>

          {/* High-Contrast M3 Tonal Routing Widget */}
          <div className="bg-light-surface-container-low border border-light-outline-variant/40 rounded-xl p-gutter-md flex flex-col gap-gutter-md max-w-xl shadow-sm">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant/30 rounded-lg p-gutter-md shadow-sm flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md min-w-0">
                <div className="w-11 h-11 rounded-md bg-light-on-surface text-light-surface flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[22px]"
                    aria-hidden="true"
                  >
                    graphic_eq
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      data-design-text-token="title-md"
                      className="font-headline text-title-md text-light-on-surface truncate"
                    >
                      Spotify → Desk Speakers
                    </span>
                    <span
                      data-design-text-token="label-sm"
                      className="font-mono text-label-sm uppercase tracking-wider text-success shrink-0"
                    >
                      Active
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-sm mt-1.5">
                    <div className="w-32 sm:w-44 h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
                      <div
                        className="h-full bg-light-primary rounded-full"
                        style={{ width: '78%' }}
                      />
                    </div>
                    <span
                      data-design-text-token="mono-sm"
                      className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
                    >
                      78%
                    </span>
                  </div>
                </div>
              </div>

              <a
                href="#download"
                aria-label="Download AudioFork"
                className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 hover:bg-light-primary-container hover:shadow-md active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  download
                </span>
              </a>
            </div>

            {/* 3 Compact Tonal Mini-Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              {MINI_TILES.map((tile) => (
                <div
                  key={tile.title}
                  className="bg-light-surface-container-lowest border border-light-outline-variant/30 hover:border-light-primary/50 transition-colors rounded-md p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary"
                    aria-hidden="true"
                  >
                    {tile.icon}
                  </span>
                  <span
                    data-design-text-token="title-md"
                    className={`font-headline text-title-md text-light-on-surface${
                      tile.tabular ? ' tabular-nums' : ''
                    }`}
                  >
                    {tile.title}
                  </span>
                  <span
                    data-design-text-token="body-sm"
                    className={`font-body text-body-sm text-light-on-surface-variant${
                      tile.tabular ? ' tabular-nums' : ''
                    }`}
                  >
                    {tile.subtitle}
                  </span>
                </div>
              ))}
            </div>

            {/* 2 Wide M3 Action Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <a
                href="#download"
                data-component-id="m3-filled-button"
                data-component-type="button"
                data-component-variant="filled"
                className="inline-flex items-center justify-between px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span
                  data-design-text-token="label-lg"
                  className="font-body text-label-lg"
                >
                  Download for Windows
                </span>
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  arrow_outward
                </span>
              </a>
              <a
                href="https://github.com/VimukthiPramudantha/audiofork"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-gutter-lg py-3 rounded-full border border-light-outline-variant/60 bg-light-surface-container-lowest text-light-on-surface hover:bg-light-secondary-container hover:text-light-on-secondary-container hover:border-transparent transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span
                  data-design-text-token="label-lg"
                  className="font-body text-label-lg"
                >
                  View on GitHub
                </span>
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  arrow_outward
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Sculptural M3 Circular Medallion */}
        <div className="lg:col-span-5 flex items-center justify-center py-gutter-md">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
            <svg
              viewBox="0 0 300 300"
              className="w-full h-full spin-ring text-light-on-surface-variant"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="circleTextPath"
                  d="M 150, 150 m -116, 0 a 116,116 0 1,1 232,0 a 116,116 0 1,1 -232,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontFamily="Roboto Mono, monospace"
                fontSize="11.5"
                fontWeight="500"
                letterSpacing="4.2"
              >
                <textPath href="#circleTextPath" startOffset="0%">
                  • AUDIOFORK • EVERY APP ITS OWN OUTPUT • WASAPI
                </textPath>
              </text>
            </svg>

            <div className="absolute inset-12 rounded-full bg-light-surface-container-low border border-light-outline-variant/40 shadow-sm flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-md flex items-center justify-center">
                <img
                  src={logoBlack}
                  alt="AudioFork emblem"
                  className="w-16 h-16 object-contain"
                />
              </div>
            </div>

            <div className="absolute bottom-8 right-4 px-3.5 py-1.5 rounded-full bg-light-on-surface text-light-surface shadow-md">
              <span
                data-design-text-token="mono-sm"
                className="font-mono text-mono-sm tabular-nums"
              >
                Rust + Tauri v2
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
