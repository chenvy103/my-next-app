'use client';

import { useFormContext, Controller } from 'react-hook-form';
import { TextField, TextFieldProps } from '@mui/material';

// ----------------------------------------------------------------------

export default function RHFTextField({ name, ...other }: { name: string } & TextFieldProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          fullWidth
          error={!!error}
          helperText={error?.message}
          autoComplete={other?.type === 'password' ? 'cur-pass' : ''}
          {...other}
        />
      )}
    />
  );
}
