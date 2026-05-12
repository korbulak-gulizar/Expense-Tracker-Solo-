import { Router } from 'express'
import { getUsers, registerUser, updateUserController } from '../controllers/users.js'

const router = Router()
router.post('/', registerUser)

router.get('/', getUsers)
router.put('/', updateUserController)

export default router
