import { PrismaClient } from "@prisma/client";

// Using a global variable to store the Prisma Client instance
const globalForPrisma = global as unknown as { prisma?: PrismaClient };

// Check if a Prisma instance already exists (in development mode)
export const prisma = globalForPrisma.prisma ?? new PrismaClient();

// In development mode, store the Prisma instance globally to avoid creating multiple instances
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;