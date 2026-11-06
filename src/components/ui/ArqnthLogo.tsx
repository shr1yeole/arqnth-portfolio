import Image from "next/image";

export default function ArqnthLogo({
  className = "h-14 md:h-16 w-auto",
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
      className={`object-contain transition-all duration-200 ${className} ${
        invert ? "brightness-0 invert" : ""
      }`}
      priority
    />
  );
}
