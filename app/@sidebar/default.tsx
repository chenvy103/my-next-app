import Image from "next/image";
import Link from "next/link";
import { auth } from "@/auth";
import { NAV_ITEMS } from "@/constants/nav-items";
import { SYSTEM_ROLE } from "@/constants/app";

export default async function SideNav() {
  const session = await auth();

  const currentRole = session?.user ? SYSTEM_ROLE.member : SYSTEM_ROLE.guest;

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
