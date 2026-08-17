import type { SignupFormValues } from "./signup.types";

const wait = (milliseconds: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, milliseconds);
  });

export async function sendOtp(email: string) {
  await wait(1200);

  if (email.toLowerCase().includes("fail")) {
    throw new Error(
      "Unable to send OTP. Please try again.",
    );
  }

  return {
    success: true,
    message: "OTP sent successfully",
  };
}

export async function verifyOtp(otp: string) {
  await wait(1000);

  if (otp !== "123456") {
    throw new Error(
      "The OTP you entered is incorrect.",
    );
  }

  return {
    success: true,
    message: "OTP verified successfully",
  };
}

export async function completeSignup(
  values: SignupFormValues,
) {
  await wait(1500);

  if (
    values.inviteCode.trim().toLowerCase() ===
    "fail"
  ) {
    throw new Error(
      "Unable to complete signup. Please try again.",
    );
  }

  return {
    success: true,
    user: {
      email: values.email,
      username: values.username,
      age: Number(values.age),
    },
  };
}