/** Transparent artwork; the SVG frame trims the asset's empty outer padding. */
export function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`brand-logo ${className}`}
      viewBox="155 145 1865 445"
      width="184"
      height="50"
      role="img"
      aria-label="i-FixeR"
      focusable="false"
    >
      <image href="/images/brand/ifixer-logo-transparent.png" width="2172" height="724" />
    </svg>
  );
}
