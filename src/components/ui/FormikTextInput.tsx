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

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    let value = event.target.value;

    if (props.inputMode === "numeric") {
      value = value.replace(/\D/g, "");
    }

    field.onChange({
      ...event,
      target: {
        ...event.target,
        name,
        value,
      },
    });
  };

  return (
    <TextInput
      id={id}
      label={label}
      error={meta.error}
      touched={meta.touched}
      {...field}
      {...props}
      onChange={handleChange}
    />
  );
}