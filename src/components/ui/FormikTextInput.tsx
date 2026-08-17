"use client";

import { useField } from "formik";
import { TextInput } from "./TextInput";

interface FormikTextInputProps {
  name: string;
  label?: string;
  id?: string;
  type?: string;
  placeholder?: string;
  inputMode?: "text" | "numeric" | "email" | "tel";
  maxLength?: number;
  autoComplete?: string;
}

export function FormikTextInput({
  name,
  label,
  id = name,
  ...props
}: FormikTextInputProps) {
  const [field, meta] = useField(name);

  return (
    <TextInput
      id={id}
      label={label}
      error={meta.error}
      touched={meta.touched}
      {...field}
      {...props}
    />
  );
}