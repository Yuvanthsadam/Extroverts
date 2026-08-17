export interface SignupFormValues {
  email: string;
  otp: string;
  username: string;
  age: string;
  inviteCode: string;
  newsletter: boolean;
}

export type SignupStep =
  | "email"
  | "otp"
  | "username"
  | "age"
  | "invite";

export const INITIAL_SIGNUP_VALUES: SignupFormValues = {
  email: "",
  otp: "",
  username: "",
  age: "",
  inviteCode: "",
  newsletter: false,
};