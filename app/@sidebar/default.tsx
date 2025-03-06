import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS } from "@/constants/nav-items";

export default async function SideNav() {

  return (
    <>
      {NAV_ITEMS.map(({ href, name, iconSrc }) => {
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
