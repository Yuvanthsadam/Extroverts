"use client";

import { useFormikContext } from "formik";
import type { SignupFormValues } from "../signup.types";
import { FormikTextInput } from "@/components/ui/FormikTextInput";

export function EmailStep() {
  const { values, setFieldValue } =
    useFormikContext<SignupFormValues>();

  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        Enter your email
      </h2>

      <FormikTextInput
        name="email"
        id="email"
        type="email"
        label="Email"
        placeholder="EMAIL"
        inputMode="email"
        autoComplete="email"
      />

      <label className="flex cursor-pointer items-center gap-4">
        <input
          type="checkbox"
          checked={values.newsletter}
          onChange={(event) =>
            setFieldValue(
              "newsletter",
              event.target.checked,
            )
          }
          className="h-12 w-12 appearance-none rounded-xl border-2 border-border-primary bg-transparent checked:bg-brand-white"
        />

        <span className="text-lg font-semibold leading-tight sm:text-xl">
          I&apos;d like to subscribe to your newsletter
        </span>
      </label>
    </div>
  );
}