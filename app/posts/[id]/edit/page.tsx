import { Suspense } from 'react';
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import Alert from '@/components/Alert';
import Breadcrumbs from "@/components/Breadcrumbs";
import PostForm from "@/features/posts/PostForm";
import postService from "@/modules/post/post.service";
import { PATH_APP } from '@/constants/paths';
import { PageProps } from '@/types/page';

const generateLinks = (current: any) => ([
  {
    name: 'My Posts',
    href: PATH_APP.posts.myPosts
  },
  {
    name: `Edit Post (${current?.title})`,
    href: PATH_APP.posts.edit(current?.id)
  },
])

export default async function PostEditPage({ params }: PageProps) {
  const { id: postId } = await params

  // Parallel data fetching
  const [data, session] = await Promise.all([
    postService.getPostById(postId),
    auth()
  ]);

  if (!data) notFound();

  // Redirect non-authors
  if ((data.authorId).toString() !== session?.user?.id) {
    redirect('/unauthorized');
  }

  const canEdit = !data.published;

  return (
    <div>
      <Breadcrumbs links={generateLinks(data)} />
      {canEdit ? (
        <Suspense>
          <PostForm post={data} />
        </Suspense>
      ) : (
        <Alert variant="warning">
          This post cannot be edited.
        </Alert>
      )}
    </div>
  );
}