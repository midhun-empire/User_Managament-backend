import bcrypt from 'bcryptjs'
import { authRepository } from './auth.repository'
import { signToken } from '../../utils/jwt.utils'

export const authService = {
  async register(name: string, email: string, password: string) {
    // 1. Check if email exists
    const exists = await authRepository.findByEmail(email)
    if (exists) throw new Error('Email already registered')

    // 2. Hash password
    const hashed = await bcrypt.hash(password, 10)

    // 3. Save user in PostgreSQL
    const user = await authRepository.createUser({ name, email, password: hashed })

    // 4. Create empty profile in MongoDB
    await authRepository.createProfile(user.id)

    // 5. Return token
    const token = signToken({ userId: user.id, role: user.role })
    return {
      token,
      user: { id: user.id, name: user.name, email: user.email }
    }
  },

  async login(email: string, password: string) {
    // 1. Find user
    const user = await authRepository.findByEmail(email)

    
    if (!user) throw new Error('Invalid credentials')

    // 2. Check password
    const match = await bcrypt.compare(password, user.password)
    if (!match) throw new Error('Invalid credentials')

    // 3. Return token
    const token = signToken({ userId: user.id, role: user.role })
    return {
      token,
      user: { id: user.id, name: user.name, email: user.email ,role: user.role}
    }
  }
}