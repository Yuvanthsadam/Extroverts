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
  const inputRef = useRef<HTMLInputElement>(null);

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

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
    }
  };

  return (
    <div className="relative">
      <input
        ref={inputRef}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={length}
        disabled={disabled}
        aria-label="Enter 6 digit OTP"
        className="absolute inset-0 h-full w-full cursor-text opacity-0"
      />

      <div
        aria-hidden="true"
        className="grid grid-cols-6 gap-3"
        onClick={() => inputRef.current?.focus()}
      >
        {Array.from({ length }).map((_, index) => {
          const digit = value[index];

          return (
            <div
              key={index}
              className="flex h-14 items-end justify-center border-b-2 border-brand-white pb-2 sm:h-16"
            >
              <span className="text-4xl font-bold leading-none">
                {digit || ""}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}