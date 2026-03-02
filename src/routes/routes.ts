import { Router } from 'express'
import authRoutes  from '../modules/auth/auth.routes'
import adminRoutes from '../modules/admin/admin.routes'

const router = Router()

router.get('/health', (_req, res) => res.json({ status: 'OK' }))

router.use('/auth',  authRoutes)   // user side
router.use('/admin/users', adminRoutes)  // admin side

export default router