'use client';

import { Stack, TextFieldProps } from "@mui/material";
import { RHFTextField } from "./hook-form";

// ----------------------------------------------------------------------

export default function FormInputLabel(
  {
    label,
    name,
    required = false,
    placeholder,
    inputProps,
    ...props
  } : {
    label: string;
    name: string;
    required?: boolean;
    placeholder?: string;
    inputProps?: TextFieldProps;
  } & React.InputHTMLAttributes<HTMLInputElement>
) {

  return (
    <Stack>
      <label
        htmlFor={name}
        className="font-medium"
      >
        {label}{required && <span className="text-red-500">*</span>}
      </label>
      <RHFTextField
        name={name}
        required={required}
        placeholder={placeholder}
        {...inputProps}
      />
    </Stack>
  )
}
