import userService from '@/modules/user/user.service';
import UserRow from './UserRow';
import Pagination from './Pagination';
import { getPaginatedIndex } from '@/utils/pagination';
import { PageProps } from '@/types/page';
import { UserFilterParams } from '../consts';
import { convertSearchParams } from '../utils';

// ----------------------------------------------------------------------

export default async function UserTable({ searchParams }: PageProps) {
  const filtlerParams: UserFilterParams = await searchParams;

  const convertedParams = convertSearchParams(filtlerParams)

  const { items: users, meta } = await userService.getPaginatedUsers(convertedParams);

  return <>
    <Pagination total={meta?.total} />
    <table>
      <thead>
        <tr>
          <td>#</td>
          <td>Username</td>
          <td>Full Name</td>
          <td>Email</td>
          <td>Role</td>
          <td>Last Updated</td>
        </tr>
      </thead>
      <tbody>
        {users?.map((user, index) => (
          <UserRow
            key={user.id}
            user={user}
            index={getPaginatedIndex(index, meta)}
          />
        ))}
      </tbody>
    </table>
  </>;
}