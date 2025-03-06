import { ZodSchema } from "zod";
import { convert2ResponseError, InvalidInput } from "@/utils/errorConverters";

// ----------------------------------------------------------------------

/** Validates the raw form data using the provided Zod schema */
export async function validateWithZod(rawFormData: Record<string, any>, schema: ZodSchema) {
  const validationResult = schema.safeParse(rawFormData);

  if (!validationResult.success) {
    const error = convert2ResponseError(validationResult.error.errors)
    throw new InvalidInput('Invalid input', error)
  }

  return validationResult.data;
}
