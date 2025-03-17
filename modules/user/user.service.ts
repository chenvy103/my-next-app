import { notFound } from 'next/navigation';
import { Prisma } from '@prisma/client';
import { cookies } from 'next/headers';
import { HTTP_STATUS_CODE } from '@/constants/status-codes';
import { hashPassword } from '@/utils/auth';
import userRepository from './user.repository';
import { PublicUser } from './entities/user.entity';
import { FilterParamsDTO, GetUserParamsDTO } from './dtos/filter-user.dto';

// ----------------------------------------------------------------------

async function getUserById(id: string | number) {
  // Get token from NextAuth cookie
  const cookieStore = await cookies();
  const token = cookieStore.get("authjs.session-token")?.value

  const response = await fetch(`${process.env.API_BASE_URL}/api/users/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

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

/**
 * @throws {UniqueConstraint} if have unique constraint failed.
 */
async function createUser(payload: Prisma.UserCreateInput) {
  const hashedPassword = await hashPassword(payload?.password)

  return await userRepository.createUser({
    ...payload,
    password: hashedPassword,
  });
}

// ----------------------------------------------------------------------

/**
 * @throws {UniqueConstraint} if have unique constraint failed.
 */
async function updateUser(userId: number, updates: Prisma.UserUpdateInput) {
  return await userRepository.updateUser(userId, updates);
}

// ----------------------------------------------------------------------

/**
 * Verifies the uniqueness of the provided username and/or email
 * ### Code:
 * -  `1`: No existing user.
 * -  `0`: Both email and username already exist.
 * - `-1`: Email already exists.
 * - `-2`: Username already exists.
 */
async function verifyUniqueUser(username?: string, email?: string, userId?: number): Promise<number> {
  const foundUsers: any = await userRepository.getUsers({ username, email })

  const existingUsers = foundUsers?.filter((user: PublicUser) => user.id !== userId)

  if (!existingUsers?.length) return 1;

  let isEmailExist = false;
  let isUsernameExist = false;

  existingUsers?.forEach((user: PublicUser) => {
    if (user.email === email) isEmailExist = true;
    if (user.username === username) isUsernameExist = true;
  });

  if (isEmailExist && isUsernameExist) return 0;

  return isEmailExist ? -1 : -2;
}

// ----------------------------------------------------------------------

const userService = {
  getUsers,
  getPaginatedUsers,
  getUserById,
  createUser,
  updateUser,
  verifyUniqueUser,
}

export default userService;