import { PrismaClient } from '../../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

// We export a single instance of the Prisma client to be reused across the application
export const prisma = new PrismaClient({ adapter });
