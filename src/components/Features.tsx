interface FeatureItem {
  colSpan: string;
  padding: string;
  iconBoxSize: string;
  iconSize: string;
  icon: string;
  badge?: string;
  title: string;
  subtitle?: string;
  description: string;
  footerMeta?: string;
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
    badge: 'Core Engine',
    title: 'Per-App Audio Routing',
    subtitle: 'Immediate WASAPI stream redirection',
    description:
      'Drag any active application onto an output device card to redirect its audio immediately—no app restarts required. Switch between interactive Matrix and read-only Node Graph views anytime.',
    footerMeta: 'Matrix + Node Graph',
    justifyBetween: true,
  },
  {
    colSpan: 'lg:col-span-5',
    padding: 'p-gutter-xl',
    iconBoxSize: 'w-12 h-12',
    iconSize: 'text-[24px]',
    icon: 'memory',
    badge: 'Efficiency',
    title: 'Low-Memory System Tray',
    subtitle: 'Frees ~130 MB RAM when closed',
    description:
      'Closing the window minimizes AudioFork to the Windows taskbar tray and unloads the WebView2 frontend, leaving only the lightweight Rust backend running.',
    footerMeta: 'Rust Backend Only',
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
  {
    colSpan: 'lg:col-span-4',
    padding: 'p-gutter-lg',
    iconBoxSize: 'w-11 h-11',
    iconSize: 'text-[22px]',
    icon: 'rocket_launch',
    title: 'Launch on Startup',
    description:
      'Start AudioFork automatically when Windows boots, minimized straight to the system tray so your audio routing is ready immediately.',
  },
  {
    colSpan: 'lg:col-span-4',
    padding: 'p-gutter-lg',
    iconBoxSize: 'w-11 h-11',
    iconSize: 'text-[22px]',
    icon: 'bluetooth_audio',
    title: 'Wireless & Bluetooth Routing',
    description:
      'Route individual apps to Bluetooth headphones, wireless speakers, or USB DACs seamlessly with automatic device reconnect handling.',
  },
  {
    colSpan: 'lg:col-span-4',
    padding: 'p-gutter-lg',
    iconBoxSize: 'w-11 h-11',
    iconSize: 'text-[22px]',
    icon: 'upgrade',
    title: 'App Update',
    description:
      'Stay up to date with built-in release notifications and seamless in-app updates directly from GitHub Releases.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-section px-page-margin">
      <div className="max-w-[1160px] mx-auto">
        <div className="max-w-2xl mb-gutter-xl flex flex-col gap-gutter-sm">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container">
            <span
              className="material-symbols-outlined text-[16px]"
              aria-hidden="true"
            >
              tune
            </span>
            <span
              data-design-text-token="label-sm"
              className="font-mono text-label-sm uppercase tracking-wider"
            >
              Capabilities
            </span>
          </div>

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
              className={`${feature.colSpan} group bg-light-surface-container-low border border-light-outline-variant/40 hover:bg-light-surface-container hover:border-light-primary/40 transition-all rounded-xl ${
                feature.padding
              } flex flex-col ${
                feature.justifyBetween ? 'justify-between ' : ''
              }gap-gutter-md h-full`}
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex items-start justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <div
                      className={`${feature.iconBoxSize} rounded-md bg-light-secondary-container text-light-on-secondary-container group-hover:bg-light-primary group-hover:text-light-on-primary transition-colors flex items-center justify-center shrink-0`}
                    >
                      <span
                        className={`material-symbols-outlined ${feature.iconSize}`}
                        aria-hidden="true"
                      >
                        {feature.icon}
                      </span>
                    </div>
                    <div className="min-w-0">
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
                  </div>

                  {feature.badge && (
                    <span
                      data-design-text-token="label-sm"
                      className="font-mono text-label-sm uppercase tracking-wider px-2.5 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/40 text-light-on-surface-variant shrink-0"
                    >
                      {feature.badge}
                    </span>
                  )}
                </header>

                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  {feature.description}
                </p>
              </div>

              {feature.footerMeta && (
                <footer className="pt-gutter-sm border-t border-light-outline-variant/30 flex items-center justify-between">
                  <span
                    data-design-text-token="mono-sm"
                    className="font-mono text-mono-sm text-light-on-surface-variant"
                  >
                    {feature.footerMeta}
                  </span>
                  <span
                    className="material-symbols-outlined text-[18px] text-light-primary opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </footer>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
