'use server';

import { AuthError } from 'next-auth';
import { redirect } from 'next/navigation';
import { signIn } from '@/auth';
import { convert2Exception, InvalidInput } from '@/utils/errorConverters';
import { extractFormData } from '@/utils/form';
import { validateWithZod } from '@/utils/validation';
import { LoginZodSchema } from '@/schemas/login';
import { HTTP_STATUS_CODE } from '@/constants/status-codes';
import { ERROR_CODE } from '@/constants/error-codes';
import { PATH_APP } from '@/constants/paths';

// ----------------------------------------------------------------------

export async function authenticate(formData: FormData) {
  const rawFormData = extractFormData(formData)

  try {
    const validatedData = await validateWithZod(rawFormData, LoginZodSchema);

    const result = await signIn('credentials', {
      ...validatedData,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof InvalidInput) return convert2Exception(error)

    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return {
            success: false,
            status: HTTP_STATUS_CODE.badRequest,
            code: ERROR_CODE.invalidCredentials,
            message: "Your email or password do not match."
          };
        default:
          break;
      }
    }

    throw error;
  }

  redirect(PATH_APP.dashboard);
}
