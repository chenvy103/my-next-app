import { format } from "date-fns";
import Link from "next/link";
import { auth } from "@/auth";
import { Author, Post } from "@/modules/post/entities/post.entity";
import { PATH_APP } from "@/constants/paths";
import DeletePost from "./DeletePost";

// ----------------------------------------------------------------------

export default async function PostDetail({ post }: { post: Post<Author> | Post }) {
  const session = await auth();
  const { id: postId = '', title, content, author, updatedAt, published } = post ?? {}

  const isOwner = Number(session?.user?.id) === post?.authorId;

  return (
    <div className="card">
      <h1>{title}</h1>
      <div className="flex flex-col sm:flex-row gap-2"
        style={{ justifyContent: 'space-between', color: "#637381" }}
      >
        {author?.id && (
          <p>
            Written by&nbsp;
            {session ? (
              <Link href={PATH_APP.users.view(author?.id)} className="link">
                {author?.email}
              </Link>
            ) : (
              <span>{author?.email}</span>
            )}
          </p>
        )}
        <p>
          {published ? `Published` : `Saved as draft`}
          &nbsp;on&nbsp;
          {updatedAt ? format(new Date(updatedAt), 'PPPP') : ''}
        </p>
      </div>
      <p style={{ whiteSpace: 'pre-wrap', marginTop: 16, marginBottom: 16 }}>{content}</p>
      {isOwner && (
        <div className="flex flex-row gap-4"
          style={{ alignItems: 'center' }}
        >
          {!published && (
            <Link href={PATH_APP.posts.edit(postId)}
              className="link flex"
            >
              <img
                src="https://img.icons8.com/?size=100&id=71201&format=png&color=228BE6"
                alt="Edit logo"
                style={{ width: 20, height: 20 }}
              />
              &nbsp;Edit post
            </Link>
          )}
          <DeletePost
            postId={postId}
            title={title}
          />
        </div>
      )}
    </div>
  )
}
