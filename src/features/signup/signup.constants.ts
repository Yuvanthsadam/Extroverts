export const SIGNUP_RULES = {
  OTP_LENGTH: 6,

  MIN_USERNAME_LENGTH: 6,
  MAX_USERNAME_LENGTH: 20,

  MIN_AGE: 18,
  MAX_AGE: 100,

  MAX_INVITE_CODE_LENGTH: 30,
} as const;

export const SIGNUP_STEPS = {
  EMAIL: 1,
  OTP: 2,
  USERNAME: 3,
  AGE: 4,
  INVITE: 5,
} as const;

export const VALIDATION_MESSAGES = {
  EMAIL_REQUIRED: "Email is required.",
  EMAIL_INVALID: "Please enter a valid email address.",

  OTP_REQUIRED: "Please enter the OTP.",
  OTP_INVALID: "Please enter a valid 6-digit OTP.",

  USERNAME_REQUIRED: "Username is required.",
  USERNAME_TOO_SHORT: "Username must be at least 6 characters.",
  USERNAME_TOO_LONG: "Username must be 20 characters or less.",

  AGE_REQUIRED: "Age is required.",
  AGE_INVALID: "Please enter a valid age.",
  AGE_TOO_YOUNG: "You must be at least 18 years old to join.",

  INVITE_CODE_TOO_LONG: "Invite code is too long.",
} as const;