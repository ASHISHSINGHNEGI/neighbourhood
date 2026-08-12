import { PrismaClient } from '@prisma/client';

// We export a single instance of the Prisma client to be reused across the application
export const prisma = new PrismaClient();
