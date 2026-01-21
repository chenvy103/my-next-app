
export const PATH_APP = {
  login: '/login',
  dashboard: '/dashboard',
  users: {
    index: '/users',
    create: '/users/create',
    view: (id?: string | number) => `/users/${id}`,
    edit: (id?: string | number) => `/users/${id}/edit`,
  },
  posts: {
    index: '/posts',
    myPosts: '/posts/mine',
    create: '/posts/create',
    edit: (id?: string) => `/posts/${id}/edit`,
  },
}
