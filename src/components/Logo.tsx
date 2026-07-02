type LogoProps = { reversed?: boolean; compact?: boolean };

export function Logo({ reversed = false, compact = false }: LogoProps) {
  const primary = reversed ? "#FFFFFF" : "#1F2A33";
  const secondary = reversed ? "#DDE6EB" : "#5F6F7A";
  const accent = "#D9822B";

  return (
    <div className="logoLockup" aria-label="MSR Fuel Consulting">
      <svg className="logoIcon" viewBox="0 0 64 64" role="img" aria-hidden="true">
        <rect x="8" y="52" width="48" height="4" rx="1.4" fill={accent} />
        <rect x="10" y="24" width="10" height="28" rx="1.3" fill={primary} />
        <rect x="25" y="14" width="14" height="38" rx="1.3" fill={primary} />
        <rect x="44" y="20" width="10" height="32" rx="1.3" fill={primary} />
        <path d="M32 23.5C32 23.5 26.2 31.4 26.2 36.9C26.2 41.6 28.8 44.4 32 44.4C35.2 44.4 37.8 41.6 37.8 36.9C37.8 31.4 32 23.5 32 23.5Z" fill={accent} />
        <path d="M32 29.2C30.5 32.1 29.6 34.7 29.6 37C29.6 39 30.5 40.5 32 41" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".72" />
      </svg>
      {!compact && (
        <span className="logoText">
          <strong style={{ color: primary }}>MSR</strong>
          <small style={{ color: secondary }}>Fuel Consulting</small>
        </span>
      )}
    </div>
  );
}
