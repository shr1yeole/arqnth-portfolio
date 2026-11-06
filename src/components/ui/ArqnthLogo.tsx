export default function ArqnthLogo({
  className = "h-7 w-7",
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  const primaryFill = invert ? "#FFFFFF" : "#111111";
  const secondaryFill = invert ? "rgba(255, 255, 255, 0.45)" : "rgba(17, 17, 17, 0.35)";
  const strokeColor = invert ? "#111111" : "#FFFFFF";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ArqNTH Designs Logo"
    >
      <rect x="8" y="8" width="18" height="32" fill={primaryFill} />
      <rect x="26" y="16" width="14" height="24" fill={secondaryFill} />
      <line x1="8" y1="8" x2="40" y2="40" stroke={primaryFill} strokeWidth="1" />
      <rect x="18" y="12" width="12" height="12" stroke={strokeColor} strokeWidth="1.5" fill="none" />
    </svg>
  );
}

