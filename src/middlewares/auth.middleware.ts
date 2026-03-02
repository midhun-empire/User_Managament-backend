import { Request, Response, NextFunction } from 'express'
import { verifyToken } from '../utils/jwt.utils'
import { unauthorized, forbidden } from '../utils/responce.utils'


export interface AuthRequest extends Request {
  user?: { userId: string; role: string }
}


export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const header = req.headers.authorization

  if (!header?.startsWith('Bearer ')) {
    return unauthorized(res, 'No token provided')
  }

  try {
    const token = header.split(' ')[1]
    req.user = verifyToken(token)
    next()
  } catch {
    return unauthorized(res, 'Invalid or expired token')
  }
}

// Check if user is admin
export const isAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (req.user?.role !== 'admin') {
    return forbidden(res, 'Admins only')
  }
  next()
}