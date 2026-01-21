'use client';

import { useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Stack } from "@mui/material";
import { POST_FIELD } from "@/constants/post-fields";
import FormInputLabel from "@/components/FormInputLabel";
import { getPostYupSchema } from "@/schemas/post";
import { objectToFormData } from "@/utils/form";
import { createPost, updatePost } from "@/actions/post";
import { Post } from "@/modules/post/entities/post.entity";
import { handleErrors } from "@/utils/errorHandlers";

// ----------------------------------------------------------------------

export type PostFormInputs = {
  [POST_FIELD.title]: string;
  [POST_FIELD.content]?: string | null;
}

export default function PostForm({ post }: { post?: Post }) {

  const defaultValues = useMemo(() => ({
    [POST_FIELD.title]: post?.title || '',
    [POST_FIELD.content]: post?.content || '',
  }), [post])

  const methods = useForm<PostFormInputs>({
    defaultValues,
    resolver: yupResolver(getPostYupSchema()),
  });

  const onSubmit = async (formData: PostFormInputs, action: string) => {
    console.log("submit", formData, action)

    const form = objectToFormData<PostFormInputs>(formData)
    form.append(POST_FIELD.published, (action === "publish").toString())

    try {
      const result = post ? await updatePost(post.id!, form) : await createPost(form);
      console.log("Result: ", result)
      if (result?.success === false) handleErrors(result, methods);
    } catch (error) {
      console.error("Caught error:", error);
    }
  };

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Ngăn chặn submit mặc định
    // Detect the clicked button
    const buttonName = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('name');
    methods.handleSubmit((data) => onSubmit(data, buttonName || ''))();
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleFormSubmit}>
        <Stack spacing={2}>
          <FormInputLabel
            label="Title"
            name={POST_FIELD.title}
            required
            inputProps={{
              placeholder: "Enter post title",
            }}
          />
          <FormInputLabel
            label="Content"
            name={POST_FIELD.content}
            inputProps={{
              placeholder: "Enter detail content here...",
              multiline: Boolean(true),
              rows: 10,
            }}
          />
          <Stack direction={'row'} spacing={1.5}>
            <Button type="submit" name="save" variant="outlined">Save Draf</Button>
            <Button type="submit" name="publish" variant="contained">Publish</Button>
          </Stack>
        </Stack>
      </form>
    </FormProvider>
  )
}
