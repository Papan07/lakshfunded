interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "nav-logo-img h-auto" }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="165"
      height="60"
      viewBox="0 0 165 60"
      fill="none"
      className={className}
      role="img"
      aria-label="Lakshfunded"
    >
      {/* Architectural interlocking LF monogram */}
      {/* L: strong left pillar + rounded-cap base */}
      <path
        d="M4 4.5H15.5V44.5H50C53.0376 44.5 55.5 46.9624 55.5 50C55.5 53.0376 53.0376 55.5 50 55.5H4V4.5Z"
        fill="#444444"
      />
      {/* F: nested stem with capsule-ended top and middle arms */}
      <path
        d="M22 4.5H50C53.0376 4.5 55.5 6.96243 55.5 10C55.5 13.0376 53.0376 15.5 50 15.5H33.5V21.5H43C46.0376 21.5 48.5 23.9624 48.5 27C48.5 30.0376 46.0376 32.5 43 32.5H33.5V38.5H22V4.5Z"
        fill="#444444"
      />

      {/* Stacked uppercase tracked wordmark */}
      <text
        x="68"
        y="25.5"
        fill="#444444"
        fontFamily="Metropolis, var(--font-montserrat), Montserrat, sans-serif"
        fontSize="13.5"
        fontWeight="400"
        letterSpacing="3.4"
      >
        LAKSH
      </text>
      <text
        x="68"
        y="45.5"
        fill="#444444"
        fontFamily="Metropolis, var(--font-montserrat), Montserrat, sans-serif"
        fontSize="13.5"
        fontWeight="400"
        letterSpacing="3.4"
      >
        FUNDED
      </text>
    </svg>
  );
}
