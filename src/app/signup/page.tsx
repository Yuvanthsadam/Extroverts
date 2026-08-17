"use client";

import { useState } from "react";
import { Formik, Form } from "formik";
import { useRouter } from "next/navigation";

import { AuthLayout } from "@/components/layout/AuthLayout";
import { GettingReadyHeader } from "@/components/brand/GettingReadyHeader";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";
import { WizardActions } from "@/components/wizard/WizardActions";

import { EmailStep } from "@/features/signup/steps/EmailStep";
import { OtpStep } from "@/features/signup/steps/OtpStep";

import {
  INITIAL_SIGNUP_VALUES,
} from "@/features/signup/signup.types";

import {
  emailSchema,
  otpSchema,
} from "@/features/signup/signup.schema";

import {
  sendOtp,
  verifyOtp,
} from "@/features/signup/signup.service";

import { useSignupWizard } from "@/hooks/useSignupWizard";

export default function SignupPage() {
  const router = useRouter();

  const {
    currentStep,
    nextStep,
    previousStep,
    isFirstStep,
  } = useSignupWizard();

  const [isSendingOtp, setIsSendingOtp] =
    useState(false);

  const [isVerifyingOtp, setIsVerifyingOtp] =
    useState(false);

  const [resendDisabled, setResendDisabled] =
    useState(false);

  const [globalError, setGlobalError] =
    useState<string | null>(null);

  const handleResend = async (
    email: string,
  ) => {
    setGlobalError(null);
    setResendDisabled(true);
    setIsSendingOtp(true);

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
      setIsSendingOtp(false);
    }
  };

  return (
    <AuthLayout>
      <Formik
        initialValues={INITIAL_SIGNUP_VALUES}
        validationSchema={
          currentStep === "email"
            ? emailSchema
            : currentStep === "otp"
              ? otpSchema
              : undefined
        }
        validateOnBlur
        validateOnChange
        onSubmit={async (values) => {
          setGlobalError(null);

          if (currentStep === "email") {
            setIsSendingOtp(true);

            try {
              await sendOtp(values.email);
              nextStep();
            } catch (error) {
              setGlobalError(
                error instanceof Error
                  ? error.message
                  : "Unable to send OTP.",
              );
            } finally {
              setIsSendingOtp(false);
            }

            return;
          }

          if (currentStep === "otp") {
            setIsVerifyingOtp(true);

            try {
              await verifyOtp(values.otp);
              nextStep();
            } catch (error) {
              setGlobalError(
                error instanceof Error
                  ? error.message
                  : "Unable to verify OTP.",
              );
            } finally {
              setIsVerifyingOtp(false);
            }
          }
        }}
      >
        {({ values, validateForm, setTouched }) => (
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
                      loading={isSendingOtp}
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
                        resendDisabled ||
                        isSendingOtp
                      }
                    />
                  </div>
                </div>

                <WizardActions
                  primary={
                    <Button
                      type="submit"
                      loading={isVerifyingOtp}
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