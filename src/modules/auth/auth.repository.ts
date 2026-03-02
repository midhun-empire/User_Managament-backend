import { prisma } from '../../config/postgres'
import { UserProfile } from '../../models/user.models'

export const authRepository = {
  // PostgreSql
  findByEmail: (email: string) =>
    prisma.user.findUnique({ where: { email } }),

  findById: (id: string) =>
    prisma.user.findUnique({ where: { id } }),

  createUser: (data: { name: string; email: string; password: string }) =>
    prisma.user.create({ data }),

  // MongoDB
  createProfile: (userId: string) =>
    UserProfile.create({ userId }),

  getProfile: (userId: string) =>
    UserProfile.findOne({ userId })
}