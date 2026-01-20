import postService from "@/modules/post/post.service";
import { FilterParamsDTO } from "@/modules/post/dtos/filter-post.dto";
import PostDetail from "./PostDetail";

export default async function PublishedPosts() {
  const filterParams: FilterParamsDTO = {
    includeAuthor: true,
    published: true,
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
