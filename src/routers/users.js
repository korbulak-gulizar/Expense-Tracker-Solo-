import { Router } from 'express'
import { getUsers, registerUser } from '../controllers/users.js'

const router = Router()
router.post('/', registerUser)

router.get('/', getUsers)

export default router
