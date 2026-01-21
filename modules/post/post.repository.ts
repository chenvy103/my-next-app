import { prisma } from '@/prisma/db';
import { buildWhereClause } from '../lib/search';
import { Author, Post } from './entities/post.entity';
import { UpdatePostDTO } from './dtos/update-post.dto';

//---------------------------------------------------------------------------------------

const SEARCH_FIELDS = ['title'];

const AuthorSelectFields: { [K in keyof Author]: true } = {
  id: true,
  name: true,
  email: true,
  username: true,
};

interface GetPostParams {
  query?: string;
  title?: string;
  authorId?: number;
  published?: boolean;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
  includeAuthor?: boolean;
}

//---------------------------------------------------------------------------------------

async function getPosts(params?: GetPostParams): Promise<Post[] | Post<Author>[]> {
  const {
    sortBy = 'createdAt',
    sortDirection = 'desc',
    includeAuthor = false,
  } = params ?? {};

  const where: any = params ? buildWhereClause(params, SEARCH_FIELDS) : {};

  if (params?.authorId) where.authorId = params?.authorId;

  if (params?.published !== undefined) where.published = params?.published;

  const include = includeAuthor ? {
    author: {
      select: AuthorSelectFields,
    }
  } : undefined;

  const findArgs: object = {
    where: Object.keys(where).length ? where : undefined,
    orderBy: {
      [sortBy]: sortDirection,
    },
    include,
  }
  const posts = await prisma.post.findMany(findArgs);

  return posts;
}

//---------------------------------------------------------------------------------------

async function getPostById(id: string, includeAuthor: boolean = false) {
  const include = includeAuthor ? {
    author: {
      select: AuthorSelectFields,
    }
  } : undefined;

  return await prisma.post.findUnique({
    where: { id },
    include,
  });
}

//---------------------------------------------------------------------------------------

async function createPost(data: Post) {
  return await prisma.post.create({ data });
}

//---------------------------------------------------------------------------------------

async function updatePost(postId: string, updates: UpdatePostDTO) {
  return await prisma.post.update({
    where: { id: postId },
    data: updates,
  });
}

//---------------------------------------------------------------------------------------

async function deletePost(postId: string) {
  return await prisma.post.delete({
    where: { id: postId }
  });
}

//---------------------------------------------------------------------------------------

const postRepository = {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
}

export default postRepository;