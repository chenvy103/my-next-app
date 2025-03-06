import userService from '@/modules/user/user.service';
import UserRow from './UserRow';

// ----------------------------------------------------------------------

export default async function UserTable() {
  const users = await userService.getUsers();

  return (
    <table>
      <thead>
        <tr>
          <td>#</td>
          <td>Username</td>
          <td>Full Name</td>
          <td>Email</td>
          <td>Last Updated</td>
        </tr>
      </thead>
      <tbody>
        {users?.map((user, index) => (
          <UserRow
            key={user.id}
            user={user}
            index={index + 1}
          />
        ))}
      </tbody>
    </table>
  );
}