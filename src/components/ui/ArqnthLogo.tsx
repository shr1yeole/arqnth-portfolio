import Image from "next/image";

export default function ArqnthLogo({
  className = "h-11 w-11 md:h-12 md:w-12",
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <div className={`relative flex-shrink-0 ${className}`}>
      <Image
        src="/logo.png"
        alt="ARQ Nth DESIGNS"
        fill
        sizes="(max-width: 768px) 48px, 64px"
        className={`object-contain transition-all duration-200 ${
          invert ? "brightness-0 invert" : ""
        }`}
        priority
      />
    </div>
  );
}
