import logoBlack from '../assets/logo-black.png';

const FOOTER_LINKS = [
  {
    label: 'Releases',
    href: 'https://github.com/VimukthiPramudantha/audiofork/releases',
  },
  {
    label: 'Build Guide',
    href: 'https://github.com/VimukthiPramudantha/audiofork#building-from-source',
  },
  {
    label: 'Contributing',
    href: 'https://github.com/VimukthiPramudantha/audiofork/blob/main/CONTRIBUTING.md',
  },
  {
    label: 'Security',
    href: 'https://github.com/VimukthiPramudantha/audiofork/blob/main/SECURITY.md',
  },
];

export function Footer() {
  return (
    <footer className="bg-light-surface py-gutter-xl px-page-margin">
      <div className="max-w-[1160px] mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <img
            src={logoBlack}
            alt="AudioFork logo"
            className="w-5 h-5 object-contain"
          />
          <span
            data-design-text-token="label-lg"
            className="font-headline text-label-lg text-light-on-surface"
          >
            AudioFork
          </span>
          <span
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-on-surface-variant"
          >
            · MIT License
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-lg">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              <span
                data-design-text-token="body-sm"
                className="font-body text-body-sm"
              >
                {link.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
