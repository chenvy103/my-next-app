'use server';

// Next.js requires the server action to return a void or Promise<void> type, or perform an action like a redirect.

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { convert2Exception, InvalidInput } from "@/utils/errorConverters";
import { extractFormData } from "@/utils/form";
import { validateWithZod } from "@/utils/validation";
import { getPostZodSchema } from "@/schemas/post";
import postService from "@/modules/post/post.service";
import { PATH_APP } from "@/constants/paths";
import { POST_FIELD } from "@/constants/post-fields";

// ----------------------------------------------------------------------

export async function createPost(formData: FormData) {
  const rawFormData = extractFormData(formData);

  try {
    const validatedData = await validateWithZod(rawFormData, getPostZodSchema());

    const session = await auth()

    const createdPost = await postService.createPost({
      ...validatedData,
      [POST_FIELD.authorId]: Number(session?.user?.id)
    })
    console.log("createdPost: ", createdPost)
  } catch (error) {
    //  || error instanceof UniqueConstraint
    if (error instanceof InvalidInput) return convert2Exception(error)
    throw error;
  }

  // Only be reachable if try is successful
  if (rawFormData?.[POST_FIELD.published]) {
    revalidatePath(PATH_APP.posts.index);
  }
  revalidatePath(PATH_APP.posts.myPosts);
  redirect(PATH_APP.posts.myPosts);
}

// ----------------------------------------------------------------------

export async function updatePost(postId: string, formData: FormData) {
  const rawFormData = extractFormData(formData);

  try {
    const validatedData = await validateWithZod(rawFormData, getPostZodSchema());
    await postService.updatePost(postId, validatedData);
  } catch (error) {
    //  || error instanceof UniqueConstraint
    if (error instanceof InvalidInput) return convert2Exception(error)
    throw error;
  }

  // Only be reachable if try is successful
  revalidatePath(PATH_APP.posts.index);
  revalidatePath(PATH_APP.posts.myPosts);
  redirect(PATH_APP.posts.myPosts);
}

// ----------------------------------------------------------------------

export async function deletePost(postId: string) {
  try {
    await postService.deletePost(postId)
  } catch (error) {
    throw error;
  }

  // Only be reachable if try is successful
  revalidatePath(PATH_APP.posts.index);
  revalidatePath(PATH_APP.posts.myPosts);
}
