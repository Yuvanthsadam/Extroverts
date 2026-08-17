import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant =
  | "primary"
  | "secondary";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  loading?: boolean;
}

export function Button({
  children,
  variant = "primary",
  loading = false,
  disabled,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const base =
    "flex min-h-[58px] w-full items-center justify-center rounded-[14px] px-6 text-[15px] font-semibold uppercase tracking-[0.08em] transition-all duration-200";

  const variants = {
    primary:
      "bg-brand-white text-brand-black hover:bg-neutral-200 active:scale-[0.99]",
    secondary:
      "border border-border-primary bg-transparent text-brand-white hover:border-brand-white hover:bg-white/[0.03] active:scale-[0.99]",
  };

  const disabledStyles =
    disabled || loading
      ? "cursor-not-allowed opacity-45"
      : "";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${disabledStyles} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-3">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          <span>Loading...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}