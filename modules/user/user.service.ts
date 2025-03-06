import { notFound } from 'next/navigation';
import { HTTP_STATUS_CODE } from '@/constants/status-codes';
import userRepository from './user.repository';

// ----------------------------------------------------------------------

async function getUserById(id: string | number) {
  const response = await fetch(`${process.env.API_BASE_URL}/api/users/${id}`);

  if (response.ok) {
    const data = await response.json();
    return data;
  } else {
    console.error('Failed to fetch user:', response.status);
    if (response.status === HTTP_STATUS_CODE.notfound) {
      notFound();
    }
    throw response;
  }
}

// ----------------------------------------------------------------------

async function getUsers() {
  return await userRepository.getUsers()
}

// ----------------------------------------------------------------------

const userService = {
  getUsers,
  getUserById,
}

export default userService;