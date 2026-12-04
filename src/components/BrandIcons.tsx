export function LineIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.5C6.48 2.5 2 6.13 2 10.6c0 4 3.55 7.35 8.35 7.98.33.07.77.22.88.5.1.25.07.64.03.9l-.14.85c-.04.26-.2 1.01.89.55 1.09-.46 5.88-3.46 8.02-5.93C21.48 13.84 22 12.28 22 10.6 22 6.13 17.52 2.5 12 2.5zm-3.6 10.58H6.54a.55.55 0 0 1-.55-.55V8.69a.55.55 0 0 1 1.1 0v3.29H8.4a.55.55 0 0 1 0 1.1zm1.89-.55a.55.55 0 0 1-1.1 0V8.69a.55.55 0 0 1 1.1 0v3.84zm4.66 0a.55.55 0 0 1-.37.52.53.53 0 0 1-.18.03.55.55 0 0 1-.44-.22l-1.97-2.68v2.35a.55.55 0 0 1-1.1 0V8.69a.55.55 0 0 1 .37-.52.53.53 0 0 1 .62.19l1.97 2.68V8.69a.55.55 0 0 1 1.1 0v3.84zm3.43-2.46a.55.55 0 0 1 0 1.1h-1.31v.81h1.31a.55.55 0 0 1 0 1.1h-1.86a.55.55 0 0 1-.55-.55V8.69a.55.55 0 0 1 .55-.55h1.86a.55.55 0 0 1 0 1.1h-1.31v.83h1.31z" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#1877F2" />
      <path
        d="M13.5 19v-6.1h2.05l.31-2.38H13.5V9c0-.69.19-1.16 1.18-1.16h1.26V5.71c-.22-.03-.97-.09-1.84-.09-1.82 0-3.07 1.11-3.07 3.15v1.75H8.97v2.38h2.06V19h2.47z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function TikTokIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.6-2.59 2.59 2.59 0 0 1 2.6-2.59c.27 0 .52.04.77.12V9.66a5.65 5.65 0 0 0-.77-.05A5.68 5.68 0 0 0 4.18 15.3 5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.01a7.35 7.35 0 0 0 4.28 1.38V7.3a4.3 4.3 0 0 1-3.22-1.48z" />
    </svg>
  );
}

export function GoogleMapsIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.25c-4.14 0-7.5 3.32-7.5 7.42 0 1.84.66 3.52 1.76 4.82L12 21.75l5.74-7.26a7.37 7.37 0 0 0 1.76-4.82c0-4.1-3.36-7.42-7.5-7.42z"
        fill="#EA4335"
      />
      <path
        d="M12 2.25v7.42l5.74 4.82a7.37 7.37 0 0 0 1.76-4.82c0-4.1-3.36-7.42-7.5-7.42z"
        fill="#4285F4"
      />
      <path
        d="M6.26 14.49L12 21.75l5.74-7.26L12 9.67l-5.74 4.82z"
        fill="#34A853"
      />
      <path
        d="M4.5 9.67c0 1.84.66 3.52 1.76 4.82L12 9.67H4.5z"
        fill="#FBBC05"
      />
      <circle cx="12" cy="9.67" r="2.75" fill="#FFFFFF" />
    </svg>
  );
}
