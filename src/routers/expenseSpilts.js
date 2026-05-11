import { Router } from 'express'
import { listExpenseSplits, registerExpenseSplit } from '../controllers/expenseSplits.js'

const router = Router()

router.get('/', listExpenseSplits)
router.post('/', registerExpenseSplit)

export default router
