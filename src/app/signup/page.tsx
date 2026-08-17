"use client";

import { useState } from "react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { GettingReadyHeader } from "@/components/brand/GettingReadyHeader";
import { Button } from "@/components/ui/Button";
import { WizardActions } from "@/components/wizard/WizardActions";

export default function SignupPage() {
  const [step, setStep] = useState(1);

  return (
    <AuthLayout>
      <section className="flex flex-1 flex-col pt-20 sm:pt-24">
        <GettingReadyHeader />

        <div className="mt-20 flex-1">
          <div>
            <p className="text-3xl font-bold leading-tight sm:text-4xl">
              Enter your email
            </p>
          </div>
        </div>

        <WizardActions
          primary={
            <Button onClick={() => setStep((current) => current + 1)}>
              Proceed
            </Button>
          }
          secondary={
            step > 1 ? (
              <Button
                variant="secondary"
                onClick={() => setStep((current) => current - 1)}
              >
                Back
              </Button>
            ) : undefined
          }
        />
      </section>
    </AuthLayout>
  );
}