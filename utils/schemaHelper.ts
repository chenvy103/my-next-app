import { z } from 'zod';

// ----------------------------------------------------------------------

/**
 * Pick specific fields from a Zod object schema.
 * @param schema - The Zod object schema to pick fields from.
 * @param fields -List of field names to pick from the schema.
 */
export const pickSchemaFields = <
  T extends z.ZodRawShape,
  K extends (keyof T)[]
>(
  schema: z.ZodObject<T>,
  fields: K
) => {
  const pickedFields = fields.reduce((acc, key) => {
    if (key in schema.shape) {
      acc[key] = schema.shape[key];
    }
    return acc;
  }, {} as Pick<T, K[number]>);

  return z.object(pickedFields);
};
