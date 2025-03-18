import Image from "next/image";
import Link from "next/link";
import { auth } from "@/auth";
import { NAV_ITEMS } from "@/constants/nav-items";
import { getSystemRole } from "@/utils/auth";

export default async function SideNav() {
  const session = await auth();

  const currentRole = getSystemRole(session?.user?.isAdmin)

  const items = NAV_ITEMS.filter(({ roles }) => {
    return !roles?.length ? true : roles.includes(currentRole);
  })

  return (
    <>
      {items?.map(({ href, name, iconSrc }) => {
        return (
          <Link
            key={href}
            href={href}
            className={'nav-item min-w-[120px]'}
          >
            {iconSrc && <Image
              src={iconSrc}
              alt={`${name} Icon`}
              width={16}
              height={16}
              priority
            />}
            {name}
          </Link>
        )
      })}
    </>
  );
}
