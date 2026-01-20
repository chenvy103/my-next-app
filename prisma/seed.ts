import { Prisma } from '@prisma/client';
import { prisma } from './db';

// ----------------------------------------------------------------------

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

// ----------------------------------------------------------------------

type SeedPost = Omit<Prisma.PostCreateManyInput, "authorId"> & {
  authorEmail: string;
};
const postData: SeedPost[] = [
  {
    title: "Alice first post",
    content: "Hello from Alice",
    published: true,
    authorEmail: "alice@prisma.io",
  },
  {
    title: "Bob first post",
    content: "Hello from Bob",
    published: true,
    authorEmail: "bob@prisma.io",
  },
];

// ----------------------------------------------------------------------

async function main() {
  // (Optional) Always clean the database every time:
  // await prisma.post.deleteMany();
  // await prisma.user.deleteMany();

  await prisma.user.createMany({
    skipDuplicates: true,
    data: userData
  })

  // Map userId by email
  const users = await prisma.user.findMany({
    where: { email: { in: userData.map((u) => u.email) } },
    select: { id: true, email: true },
  });

  const userIdByEmail = new Map(users.map((u) => [u.email, u.id]));

  // Resolve authorId for posts
  const resolvedPostData = postData.map((p) => ({
    title: p.title,
    content: p.content,
    published: p.published,
    authorId: userIdByEmail.get(p.authorEmail)!,
  }));

  await prisma.post.createMany({
    data: resolvedPostData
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