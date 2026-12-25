const LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDiZIYziDYYQGuL9EgTvcufm1hcvLP1QIEwtl1KuEZQN_fEqkd1k8s_Iq976Hg0Wy8YS_hCKcw_xTRU-iHixyW0QgNIhwDqWy8SdyXSxsH_MzRnMDw65Lgbfu9uYXddiZqJn5wdkVvVxwZLNGvwgeln7OAAXLH_I_EJ60idAm7cLQvNZ2yrd0OssqrzV1A3z0PwbQfKq5upVBgrrOvRtb3_xfk0ZwrFXOiey2h-ezh3HNfxtZ8p390BOKEW';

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
            src={LOGO_URL}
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
