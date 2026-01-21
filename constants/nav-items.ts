import { NavItem } from "@/types/navigation"
import { PATH_APP } from "./paths"
import { SYSTEM_ROLE } from "./app"

// ----------------------------------------------------------------------

export const NAV_ITEMS: NavItem[] = [
  {
    href: PATH_APP.login,
    name: 'Login',
    roles: [SYSTEM_ROLE.guest],
  },
  {
    href: PATH_APP.dashboard,
    name: 'Dashboard',
    roles: [SYSTEM_ROLE.member, SYSTEM_ROLE.administrator],
  },
  {
    href: PATH_APP.users.index,
    name: 'User Management',
    roles: [SYSTEM_ROLE.administrator],
  },
  {
    href: PATH_APP.users.create,
    name: 'New User Creation',
    roles: [SYSTEM_ROLE.administrator],
  },
  {
    href: PATH_APP.posts.index,
    name: 'Blog posts',
  },
  {
    href: PATH_APP.posts.myPosts,
    name: 'My Posts',
    roles: [SYSTEM_ROLE.member, SYSTEM_ROLE.administrator],
  },
  {
    href: PATH_APP.posts.create,
    name: 'Start a post',
    roles: [SYSTEM_ROLE.member, SYSTEM_ROLE.administrator],
  },
]
