
export type Author = {
  id: string;
  name: string;
  email: string;
  username: string;
}

export type Post<TAuthor = undefined> = {
  id?: string,
  title: string,
  content?: string | null,
  published: boolean,
  authorId: number,
  createdAt?: Date,
  updatedAt?: Date,
  author?: TAuthor;
};
