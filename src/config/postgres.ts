import { PrismaClient } from '@prisma/client'

export const prisma = new PrismaClient()

export const connectPostgres = async () => {
  try {
    await prisma.$connect()
    console.log('✅ PostgreSQL connected')
  } catch (error) {
    console.error('❌ PostgreSQL failed', error)
    process.exit(1)
  }
}