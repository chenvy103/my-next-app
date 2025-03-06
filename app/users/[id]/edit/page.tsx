import { Suspense } from 'react';
import Breadcrumbs from "@/components/Breadcrumbs";
import UserForm from "@/features/users/form";
import userService from "@/modules/user/user.service";
import { PATH_APP } from '@/constants/paths';
import { PageProps } from '@/types/page';

const generateLinks = (current: any) => ([
  {
    name: 'Users',
    href: PATH_APP.users.index
  },
  {
    name: `User Detail (${current?.email})`,
    href: PATH_APP.users.view(current?.id)
  },
  {
    name: 'Edit User',
    href: PATH_APP.users.edit(current?.id)
  },
])

export default async function UserEditPage({ params }: PageProps) {
  const { id } = await params

  const data = await userService.getUserById(Number(id));

  return (
    <div>
      <Breadcrumbs links={generateLinks(data)} />
      <Suspense>
        <UserForm user={data} />
      </Suspense>
    </div>
  );
}