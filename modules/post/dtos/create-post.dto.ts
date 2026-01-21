
export interface CreatePostDTO {
  title: string,
  content?: string | null,
  published: boolean,
  authorId: number,
}
