// Prisma client with fallback for when database is not set up
let prismaInstance: any = null

try {
  const { PrismaClient } = require('@prisma/client')
  
  const globalForPrisma = globalThis as unknown as {
    prisma: any | undefined
  }

  prismaInstance = globalForPrisma.prisma ?? new PrismaClient()

  if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prismaInstance
} catch (error) {
  console.warn('Prisma client not available, using fallback mode')
}

export const prisma = prismaInstance

export const isPrismaAvailable = () => !!prisma


