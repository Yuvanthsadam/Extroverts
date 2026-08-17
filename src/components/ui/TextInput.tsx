import type {
  InputHTMLAttributes,
} from "react";

interface TextInputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  touched?: boolean;
}

export function TextInput({
  label,
  error,
  touched,
  className = "",
  id,
  ...props
}: TextInputProps) {
  const hasError = Boolean(touched && error);

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-3 block text-base font-normal uppercase text-text-secondary sm:text-lg"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${id}-error` : undefined}
        className={`min-h-14 w-full rounded-input border bg-transparent px-6 text-lg text-text-primary outline-none transition-colors placeholder:text-text-muted ${
          hasError
            ? "border-state-error"
            : "border-border-primary focus:border-border-active"
        } ${className}`}
        {...props}
      />

      {hasError && (
        <p
          id={`${id}-error`}
          className="mt-2 text-sm text-state-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}