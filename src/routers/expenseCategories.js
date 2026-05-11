import { Router } from 'express'
import { listExpenseCategories, registerExpenseCategory } from '../controllers/expenseCategories.js'

const router = Router()

router.get('/', listExpenseCategories)
router.post('/', registerExpenseCategory)

export default router
