import { notFound } from 'next/navigation';
import { HTTP_STATUS_CODE } from '@/constants/status-codes';
import userRepository from './user.repository';
import { FilterParamsDTO, GetUserParamsDTO } from './dtos/filter-user.dto';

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

async function getUsers(params?: GetUserParamsDTO) {
  return await userRepository.getUsers(params)
}

async function getPaginatedUsers(params?: FilterParamsDTO) {
  return await userRepository.paginate(params)
}

// ----------------------------------------------------------------------

const userService = {
  getUsers,
  getPaginatedUsers,
  getUserById,
}

export default userService;