import Image from "next/image";

export default function ArqnthLogo({
  className = "h-9 w-auto",
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <Image
      src={invert ? "/logo-white.png" : "/logo.png"}
      alt="Logo"
      width={519}
      height={776}
      className={`object-contain transition-opacity duration-200 ${className}`}
      priority
    />
  );
}
