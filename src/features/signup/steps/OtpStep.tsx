"use client";

import { useFormikContext } from "formik";
import type { SignupFormValues } from "../signup.types";
import { OtpInput } from "@/components/ui/OtpInput";

interface OtpStepProps {
  onResend: () => void;
  resendDisabled: boolean;
}

export function OtpStep({
  onResend,
  resendDisabled,
}: OtpStepProps) {
  const { values, setFieldValue, errors, touched } =
    useFormikContext<SignupFormValues>();

  const hasError = Boolean(touched.otp && errors.otp);

  return (
    <div className="flex flex-col">
      <h2 className="text-lg font-normal uppercase text-text-secondary sm:text-xl">
        Enter OTP
      </h2>

      <div className="mt-10">
        <OtpInput
          value={values.otp}
          onChange={(value) =>
            setFieldValue("otp", value)
          }
        />

        {hasError && (
          <p className="mt-3 text-sm text-state-error">
            {errors.otp}
          </p>
        )}
      </div>

      <div className="mt-8 flex justify-end">
        <button
          type="button"
          disabled={resendDisabled}
          onClick={onResend}
          className="text-base text-text-muted transition-colors hover:text-text-primary disabled:opacity-50"
        >
          Resend OTP
        </button>
      </div>

      <p className="mt-12 text-sm leading-relaxed text-text-muted sm:text-base">
        <span className="mr-2">ⓘ</span>
        A 6-digit OTP has been sent to{" "}
        <span className="text-text-secondary">
          {values.email}
        </span>
        .
      </p>
    </div>
  );
}