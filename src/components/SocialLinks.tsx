import type { SocialLink } from "@/lib/types";

const socialMeta: Record<string, { label: string; icon: React.ReactNode }> = {
  facebook: {
    label: "פייסבוק",
    icon: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#1877F2" />
        <path
          fill="#fff"
          d="M15.4 12.56h-2.1v6.94h-2.87v-6.94H9v-2.44h1.43V8.69c0-1.98.86-3.16 3.19-3.16h1.97v2.44h-1.23c-.92 0-.98.34-.98.98v1.17h2.23l-.21 2.44Z"
        />
      </svg>
    ),
  },
  instagram: {
    label: "אינסטגרם",
    icon: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="ig-gradient" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#FDF497" />
            <stop offset="5%" stopColor="#FDF497" />
            <stop offset="45%" stopColor="#FD5949" />
            <stop offset="60%" stopColor="#D6249F" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="24" height="24" rx="6" fill="url(#ig-gradient)" />
        <rect x="6.2" y="6.2" width="11.6" height="11.6" rx="3.6" fill="none" stroke="#fff" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" strokeWidth="1.5" />
        <circle cx="16.1" cy="7.9" r="1" fill="#fff" />
      </svg>
    ),
  },
  tiktok: {
    label: "טיקטוק",
    icon: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#000" />
        <path
          fill="#25F4EE"
          d="M14.8 6.3c.52.78 1.33 1.35 2.4 1.56v1.95a4.6 4.6 0 0 1-2.4-.67v4.47a3.56 3.56 0 1 1-3.56-3.56c.17 0 .33.01.49.03v1.98a1.58 1.58 0 1 0 1.1 1.5V5.2h1.97v1.1Z"
        />
        <path
          fill="#FE2C55"
          d="M14.4 6c.52.78 1.33 1.35 2.4 1.56v1.95a4.6 4.6 0 0 1-2.4-.67v4.47a3.56 3.56 0 1 1-3.56-3.56c.17 0 .33.01.49.03v1.98a1.58 1.58 0 1 0 1.1 1.5V4.9h1.97v1.1Z"
        />
        <path
          fill="#fff"
          d="M14.6 6.15c.52.78 1.33 1.35 2.4 1.56v1.95a4.6 4.6 0 0 1-2.4-.67v4.47a3.56 3.56 0 1 1-3.56-3.56c.17 0 .33.01.49.03v1.98a1.58 1.58 0 1 0 1.1 1.5V5.05h1.97v1.1Z"
        />
      </svg>
    ),
  },
};

export default function SocialLinks({
  links,
  size = 32,
  className = "",
}: {
  links?: SocialLink[];
  size?: number;
  className?: string;
}) {
  const items = (links ?? []).filter((link) => socialMeta[link.platform]);
  if (items.length === 0) return null;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {items.map((link) => (
        <a
          key={link.platform}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={socialMeta[link.platform].label}
          className="overflow-hidden rounded-full transition hover:opacity-80"
          style={{ width: size, height: size }}
        >
          {socialMeta[link.platform].icon}
        </a>
      ))}
    </div>
  );
}
