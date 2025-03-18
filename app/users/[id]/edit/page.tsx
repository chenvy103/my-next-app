import { Suspense } from 'react';
import { auth } from '@/auth';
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

  // Parallel data fetching
  const [data, session] = await Promise.all([
    userService.getUserById(Number(id)),
    auth()
  ]);

  const isSelf = session?.user?.id === data?.id?.toString()

  return (
    <div>
      <Breadcrumbs links={generateLinks(data)} />
      <Suspense>
        <UserForm
          user={data}
          canEditRole={!isSelf}
        />
      </Suspense>
    </div>
  );
}