import { Request, Response } from 'express'
import { authService } from './auth.services'
import { ok, badRequest, serverError } from '../../utils/responce.utils'

export const authController = {
  async register(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body
      if (!name || !email || !password)
        return badRequest(res, 'name, email and password are required')

      const result = await authService.register(name, email, password)
      ok(res, 'Registered successfully', result)
    } catch (e: any) {
      e.message.includes('already')
        ? badRequest(res, e.message)
        : serverError(res, e.message)
    }
  },

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body
     
      if (!email || !password)
        return badRequest(res, 'email and password are required')

      const result = await authService.login(email, password)
       
      ok(res, 'Login successful', result)
    } catch (e: any) {
      badRequest(res, e.message)
    }
  }
}