import { UseFormReturn, UseFormSetError } from "react-hook-form";
import { HTTP_STATUS_CODE } from "@/constants/status-codes";
import { ERROR_CODE } from "@/constants/error-codes";
import { ActionResult } from "@/types/action-result";
import { convert2UseFormFormat, FormInputError, ResponseInputError } from "./errorConverters";
import getResponseError from "./getResponseError";

// ----------------------------------------------------------------------

export function handleErrors(response: any, methods: UseFormReturn<any>) {
  const { setError } = methods;

  if (response.status === HTTP_STATUS_CODE.badRequest) return handleInputErrors(response, methods)

  const afterSubmit = getResponseError(response)

  return setError("afterSubmit", { ...response, message: afterSubmit });
}

// ----------------------------------------------------------------------

export function handleInputErrors(response: ActionResult, methods: UseFormReturn) {
  const { code, error, message } = response;
  const { setError } = methods;
  // const { keyConvert, messageConvert } = showErrorProps ?? {};

  switch (code) {
    case ERROR_CODE.invalidInput:
      return showErrors(error, setError);
    default:
      return setError("afterSubmit", { ...response, message: message || 'unknownError' });
  }
}

// ----------------------------------------------------------------------

/** Show errors from response to use form */
export function showErrors(
  errors: ResponseInputError | any,
  setError: UseFormSetError<any>,
  keyConvert?: (originalKey: string) => string,
  messageConvert?: (key: string, message: string) => string
) {
  const convertedError: FormInputError = convert2UseFormFormat(errors)

  Object.keys(convertedError).forEach(key => {
    const customKey = keyConvert?.(key) || key
    const currentError = convertedError[key]

    const customMess = messageConvert?.(customKey, currentError?.message)
    if (customMess) currentError.message = customMess

    setError(customKey, currentError)
  })
}
