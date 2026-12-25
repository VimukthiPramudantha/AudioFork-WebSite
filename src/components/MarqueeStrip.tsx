import { Fragment } from 'react';

const HIGHLIGHTS = [
  { label: 'Node Graph', emphasized: false },
  { label: 'Live Mic Peak', emphasized: false },
  { label: 'Per-App Routing', emphasized: true },
  { label: '5-Band EQ', emphasized: false },
  { label: 'Global Hotkeys', emphasized: false },
];

export function MarqueeStrip() {
  return (
    <section
      aria-label="Highlights"
      className="py-gutter-lg border-y border-light-outline-variant/60 bg-light-surface-container-low/60 overflow-hidden"
    >
      <div className="max-w-[1160px] mx-auto px-page-margin flex flex-wrap items-center justify-center gap-x-gutter-lg gap-y-gutter-sm text-center">
        {HIGHLIGHTS.map((item, index) => (
          <Fragment key={item.label}>
            {index > 0 && (
              <span className="text-light-primary" aria-hidden="true">
                ✦
              </span>
            )}
            <span
              data-design-text-token="headline-md"
              className={`font-headline text-headline-md ${
                item.emphasized
                  ? 'text-light-on-surface'
                  : 'text-light-on-surface-variant'
              }`}
            >
              {item.label}
            </span>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
