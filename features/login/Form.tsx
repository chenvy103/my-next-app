'use client';

import { FormProvider, useForm, UseFormReturn } from 'react-hook-form';
import { Button, Card, Stack } from '@mui/material';
import FormInputLabel from '@/components/FormInputLabel';
import { authenticate } from '@/actions/auth';
import { USER_FIELD } from '@/constants/user-fields';
import { objectToFormData } from '@/utils/form';
import { handleErrors } from '@/utils/errorHandlers';
import { CustomFieldErrors } from '@/types/form';

// ----------------------------------------------------------------------

interface LoginFormInputs {
  [USER_FIELD.email]: string;
  [USER_FIELD.password]: string;
}

const defaultValues: LoginFormInputs = {
  [USER_FIELD.email]: '',
  [USER_FIELD.password]: ''
}

export default function LoginForm() {

  const methods = useForm<LoginFormInputs>({ defaultValues });
  const { clearErrors, formState: { isSubmitting } } = methods as UseFormReturn<LoginFormInputs>;
  const errors: CustomFieldErrors<LoginFormInputs> = methods.formState.errors;

  // Processing form submissions
  const onSubmit = async (formData: LoginFormInputs) => {
    const form = objectToFormData<LoginFormInputs>(formData)

    try {
      const result = await authenticate(form);
      console.log("Result: ", result)
      if (result?.success === false) handleErrors(result, methods);
    } catch (error) {
      console.error("Caught error:", error);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (errors?.afterSubmit) clearErrors("afterSubmit" as any)
    methods.handleSubmit(onSubmit)(event);
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit}>
        <Card sx={{ p: 3, bgcolor: '#FCFDFD' }}>
          <Stack spacing={2}>
            <FormInputLabel
              label="Email"
              name={USER_FIELD.email}
              required
              inputProps={{
                placeholder: "Enter your email",
              }}
            />
            <FormInputLabel
              label="Password"
              name={USER_FIELD.password}
              required
              inputProps={{
                placeholder: "Enter your password",
                type: "password",
              }}
            />
            {errors?.afterSubmit && <p style={{ color: 'red' }}>{errors.afterSubmit.message}</p>}
          </Stack>
          <Button type='submit'
            disabled={isSubmitting}
            variant='contained'
            sx={{ mt: 3 }}
          >Log in</Button>
        </Card>
      </form>
    </FormProvider>
  );
}