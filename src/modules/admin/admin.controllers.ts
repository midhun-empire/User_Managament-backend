import { Request, Response } from 'express'
import { adminService } from './admin.services'
import { authService } from '../auth/auth.services'
import { ok, notFound, serverError, badRequest } from '../../utils/responce.utils'




export const adminController = {

 
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body
      if (!email || !password)
        return badRequest(res, 'email and password are required')

      const result = await authService.login(email, password)

         console.log(result)
      // Block if not admin
      if ((result.user as any).role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Access denied. Admins only.' })
      }

      ok(res, 'Admin login successful', result)
    } catch (e: any) {
      badRequest(res, e.message)
    }
  },

  async getAllUsers(_req: Request, res: Response) {
    try {
      const users = await adminService.getAllUsers()
      ok(res, 'All users', users)
    } catch (e: any) { serverError(res, e.message) }
  },

  async getUserById(req: Request, res: Response) {
    try {
        console.log(req.params)
      const user = await adminService.getUserById(req.params.id as string)

      ok(res, 'User found', user)
    } catch (e: any) {
      e.message.includes('not found')
        ? notFound(res, e.message)
        : serverError(res, e.message)
    }
  },

  async updateUser(req: Request, res: Response) {
    try {
      const { name, email, role, bio, avatar, address, phone } = req.body

      const result = await adminService.updateUser(
        req.params.id as string,
        { name, email, role },           // goes to PostgreSQL
        { bio, avatar, address, phone }   // goes to MongoDB
      )
      ok(res, 'User updated', result)
    } catch (e: any) {
      e.message.includes('not found')
        ? notFound(res, e.message)
        : serverError(res, e.message)
    }
  },

  async deleteUser(req: Request, res: Response) {
    try {
      await adminService.deleteUser(req.params.id as string)
      ok(res, 'User deleted')
    } catch (e: any) {
      e.message.includes('not found')
        ? notFound(res, e.message)
        : serverError(res, e.message)
    }
  }
}