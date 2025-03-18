import { prisma } from '@/prisma/db';
import { Prisma, User } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { PublicUser } from './entities/user.entity';
import { FilterParamsDTO, GetUserParamsDTO } from './dtos/filter-user.dto';
import { UniqueConstraint } from '../exceptions/unique-constraint.exception';
import { createPaginator, Paginator } from '../lib/pagination';
import { buildWhereClause } from '../lib/search';
import { SORT_DIRECTION } from '@/constants/filters';

//---------------------------------------------------------------------------------------

const SEARCH_FIELDS = ['name', 'username', 'email'];

const SelectFields: { [K in keyof PublicUser]: true } = {
  id: true,
  name: true,
  email: true,
  username: true,
  isAdmin: true,
  createdAt: true,
  updatedAt: true,
};

//---------------------------------------------------------------------------------------

async function getUsers(params?: GetUserParamsDTO): Promise<PublicUser[]> {
  const {
    sortBy = 'createdAt',
    sortDirection = SORT_DIRECTION.desc,
  } = params ?? {};

  const whereClause: any = params ? buildWhereClause(params, SEARCH_FIELDS) : {};

  const where = Object.keys(whereClause).length ? whereClause : undefined;

  // Query user list with flexible conditions
  const findArgs: object = {
    where,
    orderBy: {
      [sortBy]: sortDirection,
    },
    select: SelectFields,
  }
  const users = await prisma.user.findMany(findArgs);

  return users;
}

//---------------------------------------------------------------------------------------

async function paginate(params?: FilterParamsDTO): Promise<Paginator<PublicUser>> {
  const {
    page = 1,
    limit = 25,
    sortBy = 'createdAt',
    sortDirection = SORT_DIRECTION.desc,
  } = params ?? {};

  const whereClause: any = params ? buildWhereClause(params, SEARCH_FIELDS) : {};

  const where = Object.keys(whereClause).length ? whereClause : undefined;

  // Query user list with flexible conditions
  const findArgs: object = {
    where,
    skip: (page - 1) * limit,
    take: limit,
    orderBy: {
      [sortBy]: sortDirection,
    },
    select: SelectFields,
  }

  const users = await prisma.user.findMany(findArgs);

  // Count the total number of records that match the condition
  const countArgs: object = { where };
  const totalCount = await prisma.user.count(countArgs);

  return createPaginator(users, totalCount, page, limit);
}

//---------------------------------------------------------------------------------------

async function getUserById(id: number): Promise<PublicUser | null> {
  return await prisma.user.findUnique({
    where: { id },
    select: SelectFields,
  });
}

async function getUserByEmail(email: string, includePassword?: boolean): Promise<User | null> {
  const select = includePassword ? undefined : SelectFields;

  return await prisma.user.findUnique({
    where: { email },
    select,
  });
}

//---------------------------------------------------------------------------------------

async function createUser(data: Prisma.UserCreateInput) {
  try {
    return await prisma.user.create({
      data,
      select: SelectFields,
    });
  } catch (error: any) {
    if (error instanceof PrismaClientKnownRequestError) {
      console.log("prisma error: ", JSON.stringify(error))
      if (error.code === 'P2002') {
        // P2002 is a unique key duplication error in Prisma
        throw new UniqueConstraint("Email duplicated", error);
      }
    }
  }
}

//---------------------------------------------------------------------------------------

async function updateUser(userId: number, updates: Prisma.UserUpdateInput) {
  try {
    return await prisma.user.update({
      where: { id: userId },
      data: updates,
      select: SelectFields,
    });
  } catch (error: any) {
    if (error instanceof PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        throw new UniqueConstraint("Email duplicated", error);
      }
    }
  }
}

//---------------------------------------------------------------------------------------

const userRepository = {
  getUsers,
  paginate,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
}

export default userRepository;