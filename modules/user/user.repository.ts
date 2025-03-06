import { prisma } from '@/prisma/db';
import { PublicUser } from './entities/user.entity';

//---------------------------------------------------------------------------------------

const SelectFields: { [K in keyof PublicUser]: true } = {
  id: true,
  name: true,
  email: true,
  username: true,
  createdAt: true,
  updatedAt: true,
};

//---------------------------------------------------------------------------------------

async function getUsers(): Promise<PublicUser[]> {
  const users = await prisma.user.findMany();

  return users;
}

//---------------------------------------------------------------------------------------

async function getUserById(id: number): Promise<PublicUser | null> {
  return await prisma.user.findUnique({
    where: { id },
    select: SelectFields,
  });
}

//---------------------------------------------------------------------------------------

const userRepository = {
  getUsers,
  getUserById,
}

export default userRepository;