import { prisma } from '@/prisma/db';
import { PublicUser } from './entities/user.entity';

//---------------------------------------------------------------------------------------

async function getUsers(): Promise<PublicUser[]> {
  const users = await prisma.user.findMany();

  return users;
}

//---------------------------------------------------------------------------------------

const userRepository = {
  getUsers,
}

export default userRepository;