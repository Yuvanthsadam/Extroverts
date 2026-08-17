"use client";

import { useCallback, useState } from "react";
import type { SignupStep } from "@/features/signup/signup.types";

const STEPS: SignupStep[] = [
  "email",
  "otp",
  "username",
  "age",
  "invite",
];

export function useSignupWizard() {
  const [stepIndex, setStepIndex] = useState(0);

  const currentStep = STEPS[stepIndex];

  const nextStep = useCallback(() => {
    setStepIndex((current) =>
      Math.min(current + 1, STEPS.length - 1),
    );
  }, []);

  const previousStep = useCallback(() => {
    setStepIndex((current) => Math.max(current - 1, 0));
  }, []);

  const goToStep = useCallback((step: SignupStep) => {
    const index = STEPS.indexOf(step);

    if (index !== -1) {
      setStepIndex(index);
    }
  }, []);

  return {
    currentStep,
    stepIndex,
    totalSteps: STEPS.length,
    isFirstStep: stepIndex === 0,
    isLastStep: stepIndex === STEPS.length - 1,
    nextStep,
    previousStep,
    goToStep,
  };
}