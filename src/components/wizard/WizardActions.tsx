import type { ReactNode } from "react";

interface WizardActionsProps {
  primary: ReactNode;
  secondary?: ReactNode;
}

export function WizardActions({
  primary,
  secondary,
}: WizardActionsProps) {
  return (
    <div className="mt-auto flex flex-col gap-4 pt-10">
      {primary}
      {secondary}
    </div>
  );
}