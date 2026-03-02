import { adminRepository } from './admin.repository'

export const adminService = {
  // Get all users with their profiles
  async getAllUsers() {
    const users = await adminRepository.getAllUsers()

    // Attach MongoDB profile to each user
    const withProfiles = await Promise.all(
      users.map(async (user) => {
        const profile = await adminRepository.getProfile(user.id)
        return { ...user, profile }
      })
    )

    return withProfiles
  },

  // Get single user with profile
  async getUserById(id: string) {
    const user = await adminRepository.findById(id)
    if (!user) throw new Error('User not found')

    const profile = await adminRepository.getProfile(id)
    const { password, ...safeUser } = user
    return { ...safeUser, profile }
  },

  // Update user info (PostgreSQL) and/or profile (MongoDB)
  async updateUser(
    id: string,
    userData: { name?: string; email?: string; role?: string },
    profileData: { bio?: string; avatar?: string; address?: string; phone?: string }
  ) {
    const user = await adminRepository.findById(id)
    if (!user) throw new Error('User not found')

    // Update PostgreSQL if any user fields provided
    let updatedUser = user
    if (Object.keys(userData).length > 0) {
      updatedUser = await adminRepository.updateUser(id, userData)
    }

    // Update MongoDB if any profile fields provided
    let updatedProfile = null
    if (Object.keys(profileData).length > 0) {
      updatedProfile = await adminRepository.updateProfile(id, profileData)
    }

    const { password, ...safeUser } = updatedUser
    return { ...safeUser, profile: updatedProfile }
  },

  // Delete user from both DBs
  async deleteUser(id: string) {
    const user = await adminRepository.findById(id)
    if (!user) throw new Error('User not found')

    await adminRepository.deleteProfile(id)  // MongoDB first
    await adminRepository.deleteUser(id)      // then PostgreSQL
  }
}