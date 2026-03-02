import { prisma } from '../../config/postgres'
import { UserProfile } from '../../models/user.models'

export const adminRepository = {
  // PostgreSQL
  getAllUsers: () =>
    prisma.user.findMany({
      select: {
        id: true, name: true,
        email: true, role: true, createdAt: true
       
      }
    }),

  findById: (id: string) =>
    prisma.user.findUnique({ where: { id } }),

  updateUser: (id: string, data: { name?: string; email?: string; role?: string }) =>
    prisma.user.update({ where: { id }, data }),

  deleteUser: (id: string) =>
    prisma.user.delete({ where: { id } }),

  // MongoDB
  getProfile: (userId: string) =>
    UserProfile.findOne({ userId }),

  deleteProfile: (userId: string) =>
    UserProfile.findOneAndDelete({ userId }),

  updateProfile: (userId: string, data: { bio?: string; avatar?: string; address?: string; phone?: string }) =>
    UserProfile.findOneAndUpdate({ userId }, data, { new: true })
}