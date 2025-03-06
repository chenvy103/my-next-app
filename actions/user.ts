'use server';

// Next.js requires the server action to return a void or Promise<void> type, or perform an action like a redirect.

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isEmpty } from "lodash";
import { PATH_APP } from "@/constants/paths";
import { USER_FIELD } from "@/constants/user-fields";
import { convert2Exception, InvalidInput, ResponseInputError } from "@/utils/errorConverters";
import { extractFormData } from "@/utils/form";
import { validateWithZod } from "@/utils/validation";
import { getUserZodSchema } from "@/schemas/user";
import userService from "@/modules/user/user.service";

// ----------------------------------------------------------------------

/** Retrieves input error when user information already exists. */
function getExistError(errorCode: number): ResponseInputError {
  const error: ResponseInputError = {};
  if (errorCode === -1 || errorCode === 0) {
    error[USER_FIELD.email] = ['Email already exists'];
  }
  if (errorCode === -2 || errorCode === 0) {
    error[USER_FIELD.username] = ['Username already exists'];
  }
  return error;
}

// ----------------------------------------------------------------------

/** Check for duplicate username and email */
async function checkDuplicateUserData(username?: string, email?: string) {
  const existErrorCode = await userService.verifyUniqueUser(username, email);
  if (existErrorCode <= 0) {
    const error = getExistError(existErrorCode)
    throw new InvalidInput('Duplicate input', error)
  }
}

// ----------------------------------------------------------------------

export async function createUser(formData: FormData) {
  const rawFormData = extractFormData(formData);

  try {
    const validatedData = await validateWithZod(rawFormData, getUserZodSchema());

    await checkDuplicateUserData(validatedData?.username, validatedData?.email);

    const createdUser = await userService.createUser(validatedData)
    console.log("createdUser: ", createdUser)
  } catch (error) {
    //  || error instanceof UniqueConstraint
    if (error instanceof InvalidInput) return convert2Exception(error)

    throw error;
  }

  // Only be reachable if try is successful
  revalidatePath(PATH_APP.users.index);
  redirect(PATH_APP.users.index);
}

// ----------------------------------------------------------------------

export async function updateUser(userId: number, formData: FormData) {
  const rawFormData = extractFormData(formData);

  const changedKeys = Object.keys(rawFormData)

  try {
    const validatedData = await validateWithZod(rawFormData, getUserZodSchema(changedKeys));

    const shouldCheckDup = !isEmpty(rawFormData?.username) || !isEmpty(rawFormData?.email)

    if (shouldCheckDup) await checkDuplicateUserData(validatedData?.username, validatedData?.email);

    await userService.updateUser(userId, validatedData)
  } catch (error) {
    //  || error instanceof UniqueConstraint
    if (error instanceof InvalidInput) return convert2Exception(error)

    throw error;
  }

  // Only be reachable if try is successful
  revalidatePath(PATH_APP.users.index);
  revalidatePath(PATH_APP.users.view(userId));
  redirect(PATH_APP.users.view(userId));
}
