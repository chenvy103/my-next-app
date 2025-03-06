import { prisma } from '@/prisma/db';
import { PublicUser } from './entities/user.entity';
import { FilterParamsDTO, GetUserParamsDTO } from './dtos/filter-user.dto';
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

//---------------------------------------------------------------------------------------

const userRepository = {
  getUsers,
  paginate,
  getUserById,
}

export default userRepository;