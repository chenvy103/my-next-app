import { auth } from "@/auth";
import postService from "@/modules/post/post.service";
import { FilterParamsDTO } from "@/modules/post/dtos/filter-post.dto";
import PostDetail from "./PostDetail";

export default async function MyPosts() {
  const session = await auth()

  const filterParams: FilterParamsDTO = {
    authorId: Number(session?.user?.id),
  }

  const posts = await postService.getPosts(filterParams);

  return (
    <ul className="spaced-list">
      {posts?.map((post) => (
        <li key={post.id}>
          <PostDetail post={post} />
        </li>
      ))}
    </ul>
  )
}
