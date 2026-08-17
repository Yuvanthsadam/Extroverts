"use client";

import { Formik, Form } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { AuthLayout } from "@/components/layout/AuthLayout";
import { GettingReadyHeader } from "@/components/brand/GettingReadyHeader";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";
import { WizardActions } from "@/components/wizard/WizardActions";

import { EmailStep } from "@/features/signup/steps/EmailStep";
import { OtpStep } from "@/features/signup/steps/OtpStep";
import { UsernameStep } from "@/features/signup/steps/UsernameStep";
import { AgeStep } from "@/features/signup/steps/AgeStep";
import { InviteCodeStep } from "@/features/signup/steps/InviteCodeStep";

import {
  INITIAL_SIGNUP_VALUES,
} from "@/features/signup/signup.types";

import {
  emailSchema,
  otpSchema,
  usernameSchema,
  ageSchema,
  inviteCodeSchema,
} from "@/features/signup/signup.schema";

import {
  sendOtp,
  verifyOtp,
  completeSignup,
} from "@/features/signup/signup.service";

import { useSignupWizard } from "@/hooks/useSignupWizard";

const schemas = {
  email: emailSchema,
  otp: otpSchema,
  username: usernameSchema,
  age: ageSchema,
  invite: inviteCodeSchema,
};

export default function SignupPage() {
  const router = useRouter();

  const {
    currentStep,
    nextStep,
    previousStep,
  } = useSignupWizard();

  const shouldShowBrandLogo = currentStep === "email";

  const [globalError, setGlobalError] =
    useState<string | null>(null);

  const [isLoading, setIsLoading] =
    useState(false);

  const [resendDisabled, setResendDisabled] =
    useState(false);

  const handleResend = async (
    email: string,
  ) => {
    setGlobalError(null);
    setResendDisabled(true);
    setIsLoading(true);

    try {
      await sendOtp(email);

      window.setTimeout(() => {
        setResendDisabled(false);
      }, 30000);
    } catch (error) {
      setGlobalError(
        error instanceof Error
          ? error.message
          : "Unable to resend OTP.",
      );

      setResendDisabled(false);
    } finally {
      setIsLoading(false);
    }
  };

//   const renderStep = (
//     step: SignupStep,
//     values: typeof INITIAL_SIGNUP_VALUES,
//   ) => {
//     switch (step) {
//       case "email":
//         return <EmailStep />;

//       case "otp":
//         return (
//           <OtpStep
//             onResend={() =>
//               handleResend(values.email)
//             }
//             resendDisabled={
//               resendDisabled || isLoading
//             }
//           />
//         );

//       case "username":
//         return <UsernameStep />;

//       case "age":
//         return <AgeStep />;

//       case "invite":
//         return <InviteCodeStep />;

//       default:
//         return null;
//     }
//   };

  return (
    <AuthLayout showLogo={shouldShowBrandLogo}>
      <Formik
        initialValues={INITIAL_SIGNUP_VALUES}
        validationSchema={schemas[currentStep]}
        validateOnBlur
        validateOnChange
        onSubmit={async (values) => {
          setGlobalError(null);

          try {
            setIsLoading(true);

            switch (currentStep) {
              case "email":
                await sendOtp(values.email);
                nextStep();
                break;

              case "otp":
                await verifyOtp(values.otp);
                nextStep();
                break;

              case "username":
                nextStep();
                break;

              case "age":
                nextStep();
                break;

              case "invite":
                await completeSignup(values);
                router.push("/success");
                break;
            }
          } catch (error) {
            setGlobalError(
              error instanceof Error
                ? error.message
                : "Something went wrong. Please try again.",
            );
          } finally {
            setIsLoading(false);
          }
        }}
      >
        {({ values }) => (
          <Form className="flex min-h-[calc(100svh-8rem)] flex-1 flex-col">
            {currentStep === "email" && (
              <>
                <div className="pt-20 sm:pt-24">
                  <EmailStep />
                </div>

                <WizardActions
                  primary={
                    <Button
                      type="submit"
                      loading={isLoading}
                    >
                      Proceed
                    </Button>
                  }
                />
              </>
            )}

            {currentStep === "otp" && (
              <>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-center pt-4">
                    <BrandLogo className="text-6xl" />
                  </div>

                  <div className="mt-28">
                    <OtpStep
                      onResend={() =>
                        handleResend(values.email)
                      }
                      resendDisabled={
                        resendDisabled || isLoading
                      }
                    />
                  </div>
                </div>

                <WizardActions
                  primary={
                    <Button
                      type="submit"
                      loading={isLoading}
                    >
                      Verify
                    </Button>
                  }
                  secondary={
                    <Button
                      variant="secondary"
                      onClick={previousStep}
                    >
                      Go Back
                    </Button>
                  }
                />
              </>
            )}

            {currentStep === "username" && (
              <>
                <div className="flex flex-1 flex-col pt-20 sm:pt-24">
                  <GettingReadyHeader />

                  <div className="mt-20">
                    <UsernameStep />
                  </div>
                </div>

                <WizardActions
                  primary={
                    <Button
                      type="submit"
                      loading={isLoading}
                    >
                      Next
                    </Button>
                  }
                  secondary={
                    <Button
                      variant="secondary"
                      onClick={previousStep}
                    >
                      Back
                    </Button>
                  }
                />
              </>
            )}

            {currentStep === "age" && (
              <>
                <div className="flex flex-1 flex-col pt-20 sm:pt-24">
                  <GettingReadyHeader />

                  <div className="mt-20">
                    <AgeStep />
                  </div>
                </div>

                <WizardActions
                  primary={
                    <Button
                      type="submit"
                      loading={isLoading}
                    >
                      Next
                    </Button>
                  }
                  secondary={
                    <Button
                      variant="secondary"
                      onClick={previousStep}
                    >
                      Back
                    </Button>
                  }
                />
              </>
            )}

            {currentStep === "invite" && (
              <>
                <div className="flex flex-1 flex-col pt-20 sm:pt-24">
                  <GettingReadyHeader />

                  <div className="mt-20">
                    <InviteCodeStep />
                  </div>
                </div>

                <WizardActions
                  primary={
                    <Button
                      type="submit"
                      loading={isLoading}
                    >
                      Sign Up
                    </Button>
                  }
                  secondary={
                    <Button
                      variant="secondary"
                      onClick={previousStep}
                    >
                      Back
                    </Button>
                  }
                />
              </>
            )}

            {globalError && (
              <div
                role="alert"
                className="fixed left-4 right-4 top-4 z-50 rounded-xl border border-state-error/50 bg-[#1d0808] px-5 py-4 text-sm text-red-300 shadow-2xl sm:left-auto sm:right-6 sm:max-w-md"
              >
                {globalError}
              </div>
            )}
          </Form>
        )}
      </Formik>
    </AuthLayout>
  );
}