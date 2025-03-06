import { z } from 'zod';
import { USER_FIELD } from '@/constants/user-fields';
import { pickSchemaFields } from '@/utils/schemaHelper';

// ----------------------------------------------------------------------

const baseZodSchema = z.object({
  [USER_FIELD.name]: z
    .string()
    .min(3, { message: "Name must be at least 3 characters long" })
    .max(50, { message: "Name cannot exceed 50 characters" }),
  [USER_FIELD.username]: z
    .string()
    .min(3, { message: "Username must be at least 3 characters long" })
    .max(20, { message: "Username cannot exceed 20 characters" }),
  [USER_FIELD.email]: z.string()
    .email({ message: "Invalid email format" })
    .max(255, { message: "Email cannot exceed 255 characters" }),
  [USER_FIELD.password]: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" })
    .max(50, { message: "Password cannot exceed 50 characters" }),
});

const CREATE_FIELDS = [USER_FIELD.name, USER_FIELD.username, USER_FIELD.email, USER_FIELD.password]

export const getUserZodSchema = (fields: string[] = CREATE_FIELDS) => {
  return pickSchemaFields(baseZodSchema, fields as Array<keyof typeof baseZodSchema.shape>);
}
