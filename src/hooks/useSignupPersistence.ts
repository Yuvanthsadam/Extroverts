"use client";

import {
  useEffect,
} from "react";

import type {
  SignupFormValues,
} from "@/features/signup/signup.types";

const STORAGE_KEY =
  "extroverts-signup-draft";

export function useSignupPersistence(
  values: SignupFormValues,
) {
  useEffect(() => {
    const draft = {
      email: values.email,
      username: values.username,
      age: values.age,
      inviteCode: values.inviteCode,
      newsletter: values.newsletter,
    };

    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(draft),
    );
  }, [
    values.email,
    values.username,
    values.age,
    values.inviteCode,
    values.newsletter,
  ]);
}

export function getSignupDraft() {
  if (typeof window === "undefined") {
    return null;
  }

  const raw =
    sessionStorage.getItem(STORAGE_KEY);

  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearSignupDraft() {
  if (typeof window === "undefined") {
    return;
  }

  sessionStorage.removeItem(STORAGE_KEY);
}