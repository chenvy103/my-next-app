import { FieldErrors, FieldValues } from 'react-hook-form';

export type CustomFieldErrors<T extends FieldValues> = FieldErrors<T> & {
  afterSubmit?: { message: string };
};
