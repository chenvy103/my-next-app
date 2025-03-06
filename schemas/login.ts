import { z } from 'zod';

export const LoginZodSchema = z.object({
  email: z
    .string()
    .email({ message: 'Invalid email format' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' })
    .max(50, { message: 'Password cannot exceed 50 characters' }),
});
