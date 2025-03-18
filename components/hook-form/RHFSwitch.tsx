// form
import { useFormContext, Controller } from 'react-hook-form';
// @mui
import { Switch, FormControlLabel, FormControlLabelProps } from '@mui/material';

// ----------------------------------------------------------------------

export default function RHFSwitch({
  name,
  label,
  ...other
} : {
  name: string;
  label: string;
} & Omit<FormControlLabelProps, 'control'>) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormControlLabel
          {...other}
          label={label}
          control={<Switch {...field} checked={field.value || false} />}
        />
      )}
    />
  );
}
