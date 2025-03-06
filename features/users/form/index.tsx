'use client';

import { FormProvider, useForm } from "react-hook-form";
import { Button } from "@mui/material";
import FormInputLabel from "@/components/FormInputLabel";
import { USER_FIELD } from "@/constants/user-fields";
import { createUser } from "@/actions/user";
import { handleErrors } from "@/utils/errorHandlers";
import { objectToFormData } from "@/utils/form";

// ----------------------------------------------------------------------

export type UserFormInputs = {
  [USER_FIELD.name]: string;
  [USER_FIELD.username]: string;
  [USER_FIELD.email]: string;
  [USER_FIELD.password]: string;
}

const defaultValues = {
  [USER_FIELD.name]: '',
  [USER_FIELD.username]: '',
  [USER_FIELD.email]: '',
  [USER_FIELD.password]: '',
}

export default function UserForm() {

  const methods = useForm<UserFormInputs>({
    defaultValues,
  });

  // Processing form submissions
  const onSubmit = async (formData: UserFormInputs) => {
    const form = objectToFormData<UserFormInputs>(formData)

    try {
      const result = await createUser(form);
      console.log("Result: ", result)
      if (result?.success === false) handleErrors(result, methods);
    } catch (error) {
      console.error("Caught error:", error);
    }
  };

  // Invoke the action using the "action" attribute
  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-2">
          <FormInputLabel
            label="Name"
            name={USER_FIELD.name}
            inputProps={{
              placeholder: "Enter your full name",
            }}
            required
          />
          <FormInputLabel
            label="Username"
            name={USER_FIELD.username}
            required
            inputProps={{
              placeholder: "Enter your username",
            }}
          />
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
        </div>
        <Button type="submit"
          disabled={methods.formState.isSubmitting}
          variant="contained"
          sx={{ mt: 3 }}
        >Submit</Button>
      </form>
    </FormProvider>
  )
}
