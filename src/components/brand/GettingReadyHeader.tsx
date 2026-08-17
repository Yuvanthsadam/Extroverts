import { BrandLogo } from "./BrandLogo";

interface GettingReadyHeaderProps {
  title?: string;
  centered?: boolean;
}

export function GettingReadyHeader({
  title = "GETTING READY",
  centered = false,
}: GettingReadyHeaderProps) {
  return (
    <header
      className={`flex items-start ${
        centered ? "justify-center" : "justify-between"
      }`}
    >
      <BrandLogo className="text-6xl sm:text-7xl" />

      {!centered && (
        <h1 className="pt-4 text-lg font-bold tracking-tight sm:text-2xl">
          {title}
        </h1>
      )}
    </header>
  );
}