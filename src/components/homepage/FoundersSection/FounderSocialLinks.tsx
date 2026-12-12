import type { FounderSocialLinks as FounderSocialLinksType } from './foundersData';

interface FounderSocialLinksProps {
  founderName: string;
  socialLinks?: FounderSocialLinksType;
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.94V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XBrandIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function FounderSocialLinks({ founderName, socialLinks }: FounderSocialLinksProps) {
  const platforms = [
    {
      key: 'linkedin' as const,
      label: `${founderName} on LinkedIn`,
      href: socialLinks?.linkedin,
      icon: <LinkedInIcon />,
    },
    {
      key: 'instagram' as const,
      label: `${founderName} on Instagram`,
      href: socialLinks?.instagram,
      icon: <InstagramIcon />,
    },
    {
      key: 'x' as const,
      label: `${founderName} on X`,
      href: socialLinks?.x,
      icon: <XBrandIcon />,
    },
  ];

  return (
    <div className="founders-ref-socials" role="group" aria-label={`${founderName} social profiles`}>
      {platforms.map((item) =>
        item.href ? (
          <a
            key={item.key}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="founders-ref-social-btn"
            aria-label={item.label}
          >
            {item.icon}
          </a>
        ) : (
          <button
            key={item.key}
            type="button"
            className="founders-ref-social-btn"
            aria-label={item.label}
          >
            {item.icon}
          </button>
        )
      )}
    </div>
  );
}
