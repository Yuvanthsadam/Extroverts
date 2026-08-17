import type { ReactNode } from "react";
import { FiAlertCircle } from "react-icons/fi";

interface AlertProps {
  children: ReactNode;
  variant?: "error" | "success";
}

export function Alert({
  children,
  variant = "error",
}: AlertProps) {
  const styles = {
    error:
      "border-state-error/50 bg-red-950/40 text-red-300",
    success:
      "border-state-success/50 bg-green-950/40 text-green-300",
  };

  return (
    <div
      role="alert"
      className={`fixed left-4 right-4 top-4 z-50 flex items-start gap-3 rounded-xl border px-5 py-4 text-sm shadow-2xl sm:left-auto sm:right-6 sm:max-w-md ${styles[variant]}`}
    >
      <FiAlertCircle
        className="mt-0.5 shrink-0"
        size={18}
      />

      <div>{children}</div>
    </div>
  );
}