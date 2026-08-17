"use client";

import {
  useEffect,
  useRef,
} from "react";

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  disabled?: boolean;
}

export function OtpInput({
  value,
  onChange,
  length = 6,
  disabled = false,
}: OtpInputProps) {
  const inputRef =
    useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const nextValue = event.target.value
      .replace(/\D/g, "")
      .slice(0, length);

    onChange(nextValue);
  };

  const handlePaste = (
    event: React.ClipboardEvent<HTMLInputElement>,
  ) => {
    event.preventDefault();

    const pastedValue =
      event.clipboardData
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, length);

    onChange(pastedValue);
  };

  return (
    <div
      className="relative w-full"
      onClick={() =>
        inputRef.current?.focus()
      }
    >
      <input
        ref={inputRef}
        value={value}
        onChange={handleChange}
        onPaste={handlePaste}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={length}
        disabled={disabled}
        aria-label="Enter verification code"
        className="absolute inset-0 h-full w-full opacity-0"
      />

      <div
        aria-hidden="true"
        className="grid grid-cols-6 gap-2 sm:gap-4"
      >
        {Array.from({ length }).map(
          (_, index) => {
            const digit = value[index];
            const active =
              index === value.length;

            return (
              <div
                key={index}
                className={`flex h-14 items-end justify-center border-b-2 pb-2 transition-colors sm:h-16 ${
                  active
                    ? "border-brand-white"
                    : "border-border-primary"
                }`}
              >
                <span className="text-3xl font-semibold sm:text-4xl">
                  {digit ?? ""}
                </span>
              </div>
            );
          },
        )}
      </div>
    </div>
  );
}