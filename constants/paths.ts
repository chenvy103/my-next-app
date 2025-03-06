
export const PATH_APP = {
  dashboard: '/dashboard',
  users: {
    index: '/users',
    create: '/users/create',
    view: (id?: string | number) => `/users/${id}`,
    edit: (id?: string | number) => `/users/${id}/edit`,
  },
}
