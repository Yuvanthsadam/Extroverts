import type { SignupStep } from "./signup.types";

export const SIGNUP_STEPS: SignupStep[] = [
  "email",
  "otp",
  "username",
  "age",
  "invite",
];

export const PROFILE_STEPS: SignupStep[] = [
  "username",
  "age",
  "invite",
];

export const STEP_LABELS: Record<SignupStep, string> = {
  email: "Email",
  otp: "Verification",
  username: "Username",
  age: "Age",
  invite: "Invite Code",
};