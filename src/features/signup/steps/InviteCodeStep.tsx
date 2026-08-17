"use client";

import { FormikTextInput } from "@/components/ui/FormikTextInput";

export function InviteCodeStep() {
  return (
    <div className="flex flex-col">
      <h2 className="max-w-[650px] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
        Got an invite code?
      </h2>

      <div className="mt-12">
        <FormikTextInput
          name="inviteCode"
          id="inviteCode"
          label="Invite Code"
          placeholder="INVITE CODE"
          maxLength={30}
        />
      </div>

      <p className="mt-5 text-sm leading-relaxed text-text-muted sm:text-base">
        Don&apos;t have one? No worries, you can continue
        without an invite code.
      </p>
    </div>
  );
}