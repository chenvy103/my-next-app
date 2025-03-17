import { SYSTEM_ROLE } from "@/constants/app";

export type NavItem = {
  href: string,
  name: string,
  roles?: Array<SYSTEM_ROLE>,
  iconSrc?: string,
};
