import { Router } from 'express'
import { adminController } from './admin.controllers'
import { authenticate, isAdmin } from '../../middlewares/auth.middleware'

const router = Router()


router.post('/login', adminController.login)     
router.use(authenticate, isAdmin)

router.get('/',adminController.getAllUsers)
router.get('/:id', adminController.getUserById)
router.put('/:id', adminController.updateUser)
router.delete('/:id', adminController.deleteUser)

export default router