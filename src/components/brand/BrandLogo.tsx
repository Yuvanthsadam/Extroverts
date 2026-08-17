interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <div
      aria-label="Extroverts"
      className={`font-serif text-7xl font-bold leading-none tracking-[-0.12em] ${className}`}
    >
      E<span className="relative -top-8 ml-0.5 text-3xl">•</span>
    </div>
  );
}