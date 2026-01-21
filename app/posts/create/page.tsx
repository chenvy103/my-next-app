import { Suspense } from 'react';
import { PATH_APP } from "@/constants/paths";
import Breadcrumbs from "@/components/Breadcrumbs";
import PostForm from "@/features/posts/PostForm";

const LINKS = [
  {
    name: 'Posts',
    href: PATH_APP.posts.index
  },
  {
    name: 'Start a post',
    href: PATH_APP.posts.create
  },
]

export default function Page() {

  return (
    <div>
      <Breadcrumbs links={LINKS} />
      <Suspense>
        <PostForm />
      </Suspense>
    </div>
  );
}