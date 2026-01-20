import postRepository from './post.repository';
import { FilterParamsDTO, FilterParamsWithAuthorDTO, FilterParamsWithoutAuthorDTO } from './dtos/filter-post.dto';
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

const postService = {
  getPosts,
}

export default postService;