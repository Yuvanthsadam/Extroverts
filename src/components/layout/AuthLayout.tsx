import type { ReactNode } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";

interface AuthLayoutProps {
  children: ReactNode;
  showLogo?: boolean;
  className?: string;
}

export function AuthLayout({
  children,
  showLogo = true,
  className = "",
}: AuthLayoutProps) {
  return (
    <main
      className={`min-h-svh bg-brand-black text-text-primary ${className}`}
    >
      <div className="mx-auto flex min-h-svh w-full max-w-225 flex-col px-6 pb-8 pt-10 sm:px-10 sm:pt-12 lg:px-14">
        {showLogo && (
          <header className="shrink-0">
            <BrandLogo className="text-6xl sm:text-7xl" />
          </header>
        )}

        {children}
      </div>
    </main>
  );
}