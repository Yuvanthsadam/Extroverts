"use client";

import { useFormikContext } from "formik";
import type { SignupFormValues } from "../signup.types";
import { FormikTextInput } from "@/components/ui/FormikTextInput";

export function UsernameStep() {
  const { errors, touched } =
    useFormikContext<SignupFormValues>();

  return (
    <div className="flex flex-col">
      <h2 className="max-w-[700px] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
        Create a username that fits your vibe!
      </h2>

      <div className="mt-12">
        <FormikTextInput
          name="username"
          id="username"
          label="Username"
          placeholder="USERNAME"
          autoComplete="username"
          maxLength={30}
        />
      </div>

      <p
        className={`mt-5 text-sm leading-relaxed sm:text-base ${
          touched.username && errors.username
            ? "text-state-error"
            : "text-text-muted"
        }`}
      >
        All your Superlatives, comments, and activities
        will be visible to everyone. Choose wisely!
      </p>
    </div>
  );
}