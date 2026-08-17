import * as Yup from "yup";

export const emailSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Please enter a valid email address")
    .required("Email is required"),
});

export const otpSchema = Yup.object({
  otp: Yup.string()
    .matches(/^\d{6}$/, "OTP must be 6 digits")
    .required("OTP is required"),
});

export const usernameSchema = Yup.object({
  username: Yup.string()
    .trim()
    .required("Username is required")
    .min(6, "Username must be at least 6 characters")
    .max(30, "Username must not exceed 30 characters")
    .matches(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers and underscores",
    ),
});

export const ageSchema = Yup.object({
  age: Yup.string()
    .trim()
    .required("Age is required")
    .matches(/^\d+$/, "Age must contain numbers only")
    .test(
      "minimum-age",
      "You must be at least 18 years old",
      (value) => Number(value) >= 18,
    )
    .test(
      "maximum-age",
      "Please enter a valid age",
      (value) => Number(value) <= 100,
    ),
});

export const inviteCodeSchema = Yup.object({
  inviteCode: Yup.string()
    .trim()
    .max(30, "Invite code must not exceed 30 characters"),
});

export const signupSchema = Yup.object({
  email: emailSchema.fields.email,
  otp: otpSchema.fields.otp,
  username: usernameSchema.fields.username,
  age: ageSchema.fields.age,
  inviteCode: inviteCodeSchema.fields.inviteCode,
});