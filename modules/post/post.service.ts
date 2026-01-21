import postRepository from './post.repository';
import { FilterParamsDTO, FilterParamsWithAuthorDTO, FilterParamsWithoutAuthorDTO } from './dtos/filter-post.dto';
import { CreatePostDTO } from './dtos/create-post.dto';
import { UpdatePostDTO } from './dtos/update-post.dto';
import { Author, Post } from './entities/post.entity';

// ----------------------------------------------------------------------

// Overload definitions
async function getPosts(params: FilterParamsWithAuthorDTO): Promise<Post<Author>[]>;
async function getPosts(params?: FilterParamsWithoutAuthorDTO): Promise<Post[]>;

// Implementation
async function getPosts(params?: FilterParamsDTO) {
  return await postRepository.getPosts(params)
}

// ----------------------------------------------------------------------

async function getPostById(postId: string, includeAuthor?: boolean) {
  return await postRepository.getPostById(postId, includeAuthor)
}

// ----------------------------------------------------------------------

async function createPost(payload: CreatePostDTO) {
  return await postRepository.createPost(payload)
}

// ----------------------------------------------------------------------

async function updatePost(postId: string, payload: UpdatePostDTO) {
  return await postRepository.updatePost(postId, payload)
}

// ----------------------------------------------------------------------

async function deletePost(postId: string) {
  return await postRepository.deletePost(postId)
}

// ----------------------------------------------------------------------

const postService = {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
}

export default postService;