import { PrismaClient } from '@prisma/client'

const prismadbLocal = globalThis as unknown as {
    prisma: PrismaClient | undefined
}

export const db = prismadbLocal.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') prismadbLocal.prisma = db
