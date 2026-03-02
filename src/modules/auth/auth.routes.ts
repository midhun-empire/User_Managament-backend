import { Router } from 'express'
import { authController } from './auth.controllers'

const router = Router()

// Public routes — no token needed
router.post('/register',  authController.register)
router.post('/login',    authController.login)

export default router