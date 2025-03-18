'use client';

import { useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { isEmpty } from "lodash";
import { Button } from "@mui/material";
import { RHFSwitch } from "@/components/hook-form";
import FormInputLabel from "@/components/FormInputLabel";
import { USER_FIELD } from "@/constants/user-fields";
import { createUser, updateUser } from "@/actions/user";
import { handleErrors } from "@/utils/errorHandlers";
import { objectToFormData } from "@/utils/form";
import { PublicUser } from "@/modules/user/entities/user.entity";
import findChangesInObject from "@/utils/findChangesInObject";

// ----------------------------------------------------------------------

export type UserFormInputs = {
  [USER_FIELD.name]: string;
  [USER_FIELD.username]: string;
  [USER_FIELD.email]: string;
  [USER_FIELD.password]?: string;
  [USER_FIELD.isAdmin]: boolean;
}

export default function UserForm({
  user,
  canEditRole = true,
} : {
  user?: PublicUser;
  canEditRole?: boolean;
}) {

  const defaultValues = useMemo(() => ({
    [USER_FIELD.name]: user?.name || '',
    [USER_FIELD.username]: user?.username || '',
    [USER_FIELD.email]: user?.email || '',
    [USER_FIELD.isAdmin]: user?.isAdmin || false,
    ...!user && { [USER_FIELD.password]: '' },
  }), [user])

  const methods = useForm<UserFormInputs>({
    defaultValues,
  });

  // Processing form submissions
  const onSubmit = async (formData: UserFormInputs) => {
    let acceptData = formData;

    if (user) {
      const changedData = findChangesInObject(defaultValues, formData)
      if (isEmpty(changedData)) return window.alert("No Data Changes!");
      acceptData = changedData as UserFormInputs;
    }

    const form = objectToFormData<UserFormInputs>(acceptData)

    try {
      const result = user ? await updateUser(Number(user.id), form) : await createUser(form);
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
          {!user && <FormInputLabel
            label="Password"
            name={USER_FIELD.password}
            required
            inputProps={{
              placeholder: "Enter your password",
              type: "password",
            }}
          />}
          <RHFSwitch
            label="Is this user a system administrator?"
            name={USER_FIELD.isAdmin}
            disabled={!canEditRole}
            labelPlacement="start"
            sx={{
              width: 'fit-content',
              ml: 0,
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
