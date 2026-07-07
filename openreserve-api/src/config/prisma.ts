/*import * as Prisma from '@prisma/client';

const { PrismaClient } = Prisma as typeof Prisma & {
  PrismaClient: new (...args: any[]) => any;
};

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: InstanceType<typeof PrismaClient>;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;*/

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;
