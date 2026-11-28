import React from "react";

export function VektorMark({
  className = "w-7 h-7",
  invertLight = false,
}: {
  className?: string;
  invertLight?: boolean;
}) {
  const primaryFill = invertLight ? "#121212" : "#FFFFFF";
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Vektor Studio mark"
    >
      {/* Left vertical structural bar */}
      <rect x="2" y="6" width="12" height="24" rx="2" fill={primaryFill} />
      {/* Vermilion sphere node */}
      <circle cx="20" cy="18" r="8" fill="#F84022" />
      {/* Right precision circle / counter-form */}
      <circle cx="28" cy="18" r="6" fill={primaryFill} />
    </svg>
  );
}

export function VektorHeroWordmark({
  className = "w-full h-auto",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1000 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="VEKTOR"
    >
      <defs>
        <linearGradient
          id="vektorHeroFade"
          x1="500"
          y1="0"
          x2="500"
          y2="220"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="196"
        fill="url(#vektorHeroFade)"
        fontFamily="var(--font-urbanist), sans-serif"
        fontWeight="800"
        fontSize="248"
        letterSpacing="-14"
      >
        VEKTOR
      </text>
    </svg>
  );
}

export function VektorFooterWordmark({
  className = "w-full h-auto",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1340 310"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="VEKTOR"
    >
      <defs>
        <linearGradient
          id="vektorFooterShade"
          x1="670"
          y1="0"
          x2="670"
          y2="310"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2A2A2A" />
          <stop offset="100%" stopColor="#161616" />
        </linearGradient>
      </defs>
      <text
        x="50%"
        y="272"
        textAnchor="middle"
        fill="url(#vektorFooterShade)"
        fontFamily="var(--font-urbanist), sans-serif"
        fontWeight="800"
        fontSize="332"
        letterSpacing="-18"
      >
        VEKTOR
      </text>
    </svg>
  );
}

export function PartnerLogoSvg({
  variant,
  className = "h-7 w-auto",
}: {
  variant: number;
  className?: string;
}) {
  const logos = [
    // 0: Kinetix
    <svg key={0} viewBox="0 0 140 32" fill="none" className={className}>
      <circle cx="14" cy="16" r="10" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="22" cy="16" r="5" fill="currentColor" />
      <text
        x="36"
        y="22"
        fill="currentColor"
        fontFamily="var(--font-urbanist), sans-serif"
        fontWeight="700"
        fontSize="18"
        letterSpacing="-0.5"
      >
        Kinetix
      </text>
    </svg>,
    // 1: Monolith
    <svg key={1} viewBox="0 0 140 32" fill="none" className={className}>
      <rect x="4" y="6" width="8" height="20" rx="1.5" fill="currentColor" />
      <rect x="15" y="10" width="8" height="16" rx="1.5" fill="currentColor" opacity="0.55" />
      <text
        x="32"
        y="22"
        fill="currentColor"
        fontFamily="var(--font-urbanist), sans-serif"
        fontWeight="700"
        fontSize="18"
        letterSpacing="-0.5"
      >
        Monolith
      </text>
    </svg>,
    // 2: Solaris
    <svg key={2} viewBox="0 0 140 32" fill="none" className={className}>
      <path
        d="M16 4L19.5 12.5L28 16L19.5 19.5L16 28L12.5 19.5L4 16L12.5 12.5L16 4Z"
        fill="currentColor"
      />
      <text
        x="36"
        y="22"
        fill="currentColor"
        fontFamily="var(--font-urbanist), sans-serif"
        fontWeight="700"
        fontSize="18"
        letterSpacing="-0.5"
      >
        Solaris
      </text>
    </svg>,
    // 3: Meridian
    <svg key={3} viewBox="0 0 140 32" fill="none" className={className}>
      <path
        d="M6 24V8L14 18L22 8V24"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="32"
        y="22"
        fill="currentColor"
        fontFamily="var(--font-urbanist), sans-serif"
        fontWeight="700"
        fontSize="18"
        letterSpacing="-0.5"
      >
        Meridian
      </text>
    </svg>,
    // 4: Forma
    <svg key={4} viewBox="0 0 140 32" fill="none" className={className}>
      <rect x="4" y="6" width="20" height="20" rx="10" stroke="currentColor" strokeWidth="2.5" />
      <rect x="11" y="13" width="6" height="6" rx="1" fill="currentColor" />
      <text
        x="32"
        y="22"
        fill="currentColor"
        fontFamily="var(--font-urbanist), sans-serif"
        fontWeight="700"
        fontSize="18"
        letterSpacing="-0.5"
      >
        Forma Labs
      </text>
    </svg>,
    // 5: Orbital
    <svg key={5} viewBox="0 0 140 32" fill="none" className={className}>
      <ellipse
        cx="16"
        cy="16"
        rx="11"
        ry="6"
        transform="rotate(-28 16 16)"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <circle cx="16" cy="16" r="3.5" fill="currentColor" />
      <text
        x="34"
        y="22"
        fill="currentColor"
        fontFamily="var(--font-urbanist), sans-serif"
        fontWeight="700"
        fontSize="18"
        letterSpacing="-0.5"
      >
        Orbital
      </text>
    </svg>,
  ];

  return logos[variant % logos.length];
}
