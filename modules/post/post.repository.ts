import { prisma } from '@/prisma/db';
import { buildWhereClause } from '../lib/search';
import { Author, Post } from './entities/post.entity';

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

async function createPost(data: Post) {
  return await prisma.post.create({ data });
}

//---------------------------------------------------------------------------------------

const postRepository = {
  getPosts,
  createPost,
}

export default postRepository;