import * as yup from 'yup';
import { z } from 'zod';
import { POST_FIELD } from '@/constants/post-fields';

// ----------------------------------------------------------------------

export const getPostYupSchema = () => yup.object({
  [POST_FIELD.title]: yup.string()
    .required('This is required field.')
    .max(128, 'Post title cannot exceed 128 characters.'),
  [POST_FIELD.content]: yup.string().nullable(),
    // .max(255, 'Please enter below 255 characters.'),
});

// ----------------------------------------------------------------------

export const getPostZodSchema = () => z.object({
  [POST_FIELD.title]: z
    .string()
    .min(3, { message: "Title must be at least 3 characters long" })
    .max(128, { message: "Title cannot exceed 128 characters" }),
  [POST_FIELD.content]: z
    .string(),
    // .min(3, { message: "Content must be at least 3 characters long" })
  // [POST_FIELD.authorId]: z.number().min(0),
  [POST_FIELD.published]: z.boolean(),
});
