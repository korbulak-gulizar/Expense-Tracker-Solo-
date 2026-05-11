import { Router } from 'express'
import { getExpenses, registerExpenses } from '../controllers/expenses.js'

const router = Router()
router.post('/', registerExpenses)

router.get('/', getExpenses)

export default router
