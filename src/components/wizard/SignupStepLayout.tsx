import type { ReactNode } from "react";
import { GettingReadyHeader } from "@/components/brand/GettingReadyHeader";
import { Button } from "@/components/ui/Button";

interface SignupStepLayoutProps {
  children: ReactNode;
  onBack: () => void;
  primaryLabel: string;
  primaryLoading?: boolean;
  primaryDisabled?: boolean;
  showHeader?: boolean;
  onSubmit?: () => void;
}

export function SignupStepLayout({
  children,
  onBack,
  primaryLabel,
  primaryLoading = false,
  primaryDisabled = false,
  showHeader = true,
  onSubmit,
}: SignupStepLayoutProps) {
  return (
    <div className="flex min-h-[calc(100svh-8rem)] flex-1 flex-col">
      {showHeader && (
        <div className="pt-16 sm:pt-20">
          <GettingReadyHeader />
        </div>
      )}

      <div className="flex-1 pt-16 sm:pt-20">
        {children}
      </div>

      <div className="flex flex-col gap-4 pt-10">
        <Button
          type={onSubmit ? "submit" : "button"}
          onClick={onSubmit}
          loading={primaryLoading}
          disabled={primaryDisabled}
        >
          {primaryLabel}
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={onBack}
        >
          Back
        </Button>
      </div>
    </div>
  );
}