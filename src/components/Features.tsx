interface FeatureItem {
  colSpan: string;
  padding: string;
  iconBoxSize: string;
  iconSize: string;
  icon: string;
  title: string;
  subtitle?: string;
  description: string;
  justifyBetween?: boolean;
  balanceTitle?: boolean;
  tabularSubtitle?: boolean;
}

const FEATURES: FeatureItem[] = [
  {
    colSpan: 'lg:col-span-7',
    padding: 'p-gutter-xl',
    iconBoxSize: 'w-12 h-12',
    iconSize: 'text-[24px]',
    icon: 'alt_route',
    title: 'Per-App Audio Routing',
    subtitle: 'Immediate WASAPI stream redirection',
    description:
      'Drag any active application onto an output device card to redirect its audio immediately—no app restarts required. Switch between interactive Matrix and read-only Node Graph views anytime.',
    justifyBetween: true,
  },
  {
    colSpan: 'lg:col-span-5',
    padding: 'p-gutter-xl',
    iconBoxSize: 'w-12 h-12',
    iconSize: 'text-[24px]',
    icon: 'memory',
    title: 'Low-Memory System Tray',
    subtitle: 'Frees ~130 MB RAM when closed',
    description:
      'Closing the window minimizes AudioFork to the Windows taskbar tray and unloads the WebView2 frontend, leaving only the lightweight Rust backend running.',
    justifyBetween: true,
    balanceTitle: true,
    tabularSubtitle: true,
  },
  {
    colSpan: 'lg:col-span-4',
    padding: 'p-gutter-lg',
    iconBoxSize: 'w-11 h-11',
    iconSize: 'text-[22px]',
    icon: 'mic',
    title: 'Live Mic Peak Meter',
    description:
      'Monitor real-time input signal peaks with dBFS readout, hardware preamp gain control, and per-app capture levels.',
  },
  {
    colSpan: 'lg:col-span-4',
    padding: 'p-gutter-lg',
    iconBoxSize: 'w-11 h-11',
    iconSize: 'text-[22px]',
    icon: 'keyboard',
    title: 'Global Hotkeys',
    description:
      'Configure system-wide shortcuts for mic mute, cycling favorite devices, and routing presets—even while minimized to the tray.',
  },
  {
    colSpan: 'lg:col-span-4',
    padding: 'p-gutter-lg',
    iconBoxSize: 'w-11 h-11',
    iconSize: 'text-[22px]',
    icon: 'system_update_alt',
    title: 'One-Tap Updater',
    description:
      'Checks GitHub Releases automatically and installs updates right from Settings, alongside Light/Dark theme sync with Windows.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-section px-page-margin">
      <div className="max-w-[1160px] mx-auto">
        <div className="max-w-2xl mb-gutter-xl flex flex-col gap-gutter-sm">
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
          >
            Built for quiet focus and instant control.
          </h2>
          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-light-on-surface-variant text-pretty"
          >
            AudioFork talks directly to Windows WASAPI in Rust, giving you per-app
            routing and live metering without background bloat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className={`${feature.colSpan} bg-light-surface-container-low rounded-xl ${
                feature.padding
              } flex flex-col ${
                feature.justifyBetween ? 'justify-between ' : ''
              }gap-gutter-md h-full`}
            >
              <header className="flex items-center gap-gutter-md">
                <div
                  className={`${feature.iconBoxSize} rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0`}
                >
                  <span
                    className={`material-symbols-outlined ${feature.iconSize}`}
                    aria-hidden="true"
                  >
                    {feature.icon}
                  </span>
                </div>
                <div>
                  <h3
                    data-design-text-token="title-lg"
                    className={`font-headline text-title-lg text-light-on-surface${
                      feature.balanceTitle ? ' text-balance' : ''
                    }`}
                  >
                    {feature.title}
                  </h3>
                  {feature.subtitle && (
                    <p
                      data-design-text-token="body-sm"
                      className={`font-body text-body-sm text-light-on-surface-variant${
                        feature.tabularSubtitle ? ' tabular-nums' : ''
                      }`}
                    >
                      {feature.subtitle}
                    </p>
                  )}
                </div>
              </header>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant"
              >
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
