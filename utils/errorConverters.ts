import { ZodIssue } from "zod";
import { UniqueConstraint } from "@/modules/exceptions/unique-constraint.exception";
import { HTTP_STATUS_CODE } from "@/constants/status-codes";
import { ERROR_CODE } from "@/constants/error-codes";

// ----------------------------------------------------------------------

export class InvalidInput extends Error {
  constructor(message: string, private readonly error?: ResponseInputError) {
    super(message);
  }
}

export interface ResponseInputError {
  [key: string]: string[] | null;
}

export interface FormInputError {
  [key: string]: { message: string | '' };
}

// ----------------------------------------------------------------------

export function convert2Exception(err: Error) {
  if (err instanceof InvalidInput) return {
    ...err,
    success: false,
    status: HTTP_STATUS_CODE.badRequest,
    code: ERROR_CODE.invalidInput,
  }
  if (err instanceof UniqueConstraint) return {
    success: false,
    status: HTTP_STATUS_CODE.badRequest,
    code: ERROR_CODE.duplicate,
  }
  throw new Error("Can not convert this exception.")
}

// ----------------------------------------------------------------------

/** Convert schema validation to response error */
export function convert2ResponseError(errors: ZodIssue[]): ResponseInputError {
  const error: ResponseInputError = {};

  errors?.forEach(({ path, message }) => {
    const field = path[0] || '';
    error[field] = [message];
  });

  return error;
}

// ----------------------------------------------------------------------

/** Convert errors from response to use form error format */
export function convert2UseFormFormat(error: ResponseInputError): FormInputError {
  const convertedError: FormInputError = {};

  Object.keys(error).forEach(fieldName =>{
    const message = error?.[fieldName]?.[0] || '';
    convertedError[fieldName] = { message };
  })

  return convertedError;
}
