import type { FormikErrors } from "formik";
import type { SignupFormValues } from "./signup.types";
import {
  ageSchema,
  emailSchema,
  inviteCodeSchema,
  otpSchema,
  usernameSchema,
} from "./signup.schema";

const schemas = {
  email: emailSchema,
  otp: otpSchema,
  username: usernameSchema,
  age: ageSchema,
  invite: inviteCodeSchema,
};

export async function validateSignupStep(
  step: keyof typeof schemas,
  values: SignupFormValues,
): Promise<FormikErrors<SignupFormValues>> {
  try {
    await schemas[step].validate(values, {
      abortEarly: false,
    });

    return {};
  } catch (error) {
    const errors: FormikErrors<SignupFormValues> = {};

    if (error instanceof Error && "inner" in error) {
      const validationError =
        error as {
          inner?: Array<{
            path?: string;
            message: string;
          }>;
        };

      validationError.inner?.forEach(
        ({ path, message }) => {
          if (path) {
            errors[path as keyof SignupFormValues] =
              message;
          }
        },
      );
    }

    return errors;
  }
}