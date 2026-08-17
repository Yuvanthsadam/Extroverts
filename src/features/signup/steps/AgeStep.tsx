"use client";

import { useFormikContext } from "formik";
import type { SignupFormValues } from "../signup.types";
import { FormikTextInput } from "@/components/ui/FormikTextInput";

export function AgeStep() {
  return (
    <div className="flex flex-col">
      <h2 className="max-w-[650px] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
        How many years have you been partying?
      </h2>

      <div className="mt-12">
        <FormikTextInput
          name="age"
          id="age"
          label="Age"
          placeholder="AGE"
          inputMode="numeric"
          maxLength={3}
        />
      </div>

      <p className="mt-5 text-sm leading-relaxed text-text-muted sm:text-base">
        We need your age to verify you're eligible to
        join the community.
      </p>
    </div>
  );
}