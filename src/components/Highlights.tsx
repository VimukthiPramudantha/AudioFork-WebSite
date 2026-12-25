import { useEffect, useState } from 'react';

const HIGHLIGHT_FONTS = [
  '"Smokum", serif',
  '"New Rocker", system-ui',
  '"Irish Grover", system-ui',
  '"Notable", sans-serif',
  '"Lavishly Yours", cursive',
] as const;

interface HighlightSlide {
  tag: string;
  phrase: string;
  detail: string;
}

const HIGHLIGHTS: HighlightSlide[] = [
  {
    tag: 'Per-App Routing',
    phrase: 'Every App Its Own Output',
    detail: 'Redirect any running Windows process to any playback device in real time.',
  },
  {
    tag: 'Zero Bloat',
    phrase: 'Quietly Runs From Your Tray',
    detail: 'Unloads WebView2 when closed, freeing ~130 MB RAM while Rust keeps routing.',
  },
  {
    tag: 'Precision Audio',
    phrase: 'Five Band EQ And Live Peaks',
    detail: 'Shape -12 to +12 dB per device with real-time dBFS input metering.',
  },
];

export function Highlights() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HIGHLIGHTS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = HIGHLIGHTS[activeIndex];
  const words = current.phrase.split(' ');

  return (
    <section
      id="highlights"
      className="py-section px-page-margin"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="bg-light-surface-container-low border border-light-outline-variant/40 rounded-xl p-gutter-xl flex flex-col gap-gutter-lg shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container">
              <span
                className="material-symbols-outlined text-[16px]"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <span
                data-design-text-token="label-sm"
                className="font-mono text-label-sm uppercase tracking-wider"
              >
                Highlights • {current.tag}
              </span>
            </div>

            <div className="flex items-center gap-2" role="tablist" aria-label="Highlight slides">
              {HIGHLIGHTS.map((item, idx) => (
                <button
                  key={item.tag}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show highlight: ${item.tag}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    idx === activeIndex
                      ? 'w-8 bg-light-primary'
                      : 'w-2.5 bg-light-outline-variant hover:bg-light-outline'
                  }`}
                />
              ))}
            </div>
          </div>

          <h2 className="text-headline-lg-mobile md:text-[44px] md:leading-[56px] text-light-on-surface flex flex-wrap items-baseline gap-x-4 gap-y-2">
            {words.map((word, wordIdx) => (
              <span
                key={`${activeIndex}-${wordIdx}-${word}`}
                style={{
                  fontFamily:
                    HIGHLIGHT_FONTS[(wordIdx + activeIndex) % HIGHLIGHT_FONTS.length],
                }}
                className="inline-block transition-transform duration-300 hover:scale-105"
              >
                {word}
              </span>
            ))}
          </h2>

          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-light-on-surface-variant max-w-2xl"
          >
            {current.detail}
          </p>
        </div>
      </div>
    </section>
  );
}
