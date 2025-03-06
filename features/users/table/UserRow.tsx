'use client';

import { useRouter } from 'next/navigation';
import { formatDistance } from 'date-fns';
import { PublicUser } from '@/modules/user/entities/user.entity';
import { PATH_APP } from '@/constants/paths';

// ----------------------------------------------------------------------

export default function UserRow({ user, index }: {
  user: PublicUser;
  index: number
}) {
  const router = useRouter();

  const gotoView = () => {
    router.push(PATH_APP.users.view(user.id));
  };

  return (
    <tr
      onDoubleClick={gotoView}
    >
      <td>{index}</td>
      <td>{user.username}</td>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>
        {user?.updatedAt &&
          formatDistance(new Date(user.updatedAt), new Date(), {
            addSuffix: true,
          })
        }
      </td>
    </tr>
  );
}