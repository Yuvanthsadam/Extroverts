"use client";

import { useCallback, useState } from "react";
import {
  SIGNUP_STEPS,
} from "@/features/signup/signup.config";
import type { SignupStep } from "@/features/signup/signup.types";

export function useSignupWizard() {
  const [stepIndex, setStepIndex] = useState(0);

  const currentStep = SIGNUP_STEPS[stepIndex];

  const nextStep = useCallback(() => {
    setStepIndex((current) =>
      Math.min(
        current + 1,
        SIGNUP_STEPS.length - 1,
      ),
    );
  }, []);

  const previousStep = useCallback(() => {
    setStepIndex((current) =>
      Math.max(current - 1, 0),
    );
  }, []);

  const goToStep = useCallback(
    (step: SignupStep) => {
      const index = SIGNUP_STEPS.indexOf(step);

      if (index !== -1) {
        setStepIndex(index);
      }
    },
    [],
  );

  return {
    currentStep,
    stepIndex,
    totalSteps: SIGNUP_STEPS.length,
    isFirstStep: stepIndex === 0,
    isLastStep:
      stepIndex === SIGNUP_STEPS.length - 1,
    nextStep,
    previousStep,
    goToStep,
  };
}