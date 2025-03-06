'use client';

import { Breadcrumbs as MUIBreadcrumbs } from '@mui/material'
import NextLink from "next/link";

type Link = {
  name: string,
  href?: string | any,
};

export default function Breadcrumbs({ links }: { links: Link[]}) {

  return (
    <div className='mb-6'>
      <MUIBreadcrumbs>
        {links.map((link, index) => {
          const isLast = index === links?.length - 1;

          if (isLast) return <div key={index} className='text-black'>{link.name}</div>

          return (
            <NextLink
              key={link.href}
              href={link.href || '#'}
              className={`hover:text-black hover:underline`}
            >
              {link.name}
            </NextLink>
          )
        })}
      </MUIBreadcrumbs>
    </div>
  );
}
