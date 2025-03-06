import { Prisma } from '@prisma/client';
import { prisma } from './db';

const userData: Prisma.UserCreateInput[] = [
  {
    name: 'Alice',
    username: 'alice',
    email: 'alice@prisma.io',
    password: 'hashed_password',
  },
  {
    name: 'Bob',
    username: 'bob',
    email: 'bob@prisma.io',
    password: 'hashed_password',
  },
]

async function main() {
  await prisma.user.createMany({
    data: userData
  })
  console.log("Database has been seeded.");
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });