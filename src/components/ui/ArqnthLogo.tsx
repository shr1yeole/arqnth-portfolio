import Image from "next/image";

export default function ArqnthLogo({
  className = "h-10 sm:h-14 md:h-24 lg:h-28 w-auto",
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <Image
      src={invert ? "/logo-white.png" : "/logo.png"}
      alt="ARQ Nth DESIGNS"
      width={488}
      height={743}
      className={`object-contain transition-opacity duration-200 ${className}`}
      priority
    />
  );
}
