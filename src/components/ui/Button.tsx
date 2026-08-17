import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "secondary";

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
  const baseStyles =
    "flex min-h-14 w-full items-center justify-center rounded-button px-6 text-base font-semibold uppercase tracking-wide transition-all duration-200";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-brand-white text-brand-black hover:bg-gray-200 active:scale-[0.99]",
    secondary:
      "border border-brand-white bg-transparent text-brand-white hover:bg-brand-white/5 active:scale-[0.99]",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${
        disabled || loading ? "opacity-50" : ""
      } ${className}`}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
          <span>Loading...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}