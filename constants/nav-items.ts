import { NavItem } from "@/types/navigation"
import { PATH_APP } from "./paths"

// ----------------------------------------------------------------------

export const NAV_ITEMS: NavItem[] = [
  {
    href: PATH_APP.dashboard,
    name: 'Dashboard',
  },
  {
    href: PATH_APP.users.index,
    name: 'User Management',
  },
  {
    href: PATH_APP.users.create,
    name: 'New User Creation',
  },
]
