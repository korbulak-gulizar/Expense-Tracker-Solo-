import { Router } from 'express'

import teamsRouter from './teams.js'
import usersRouter from './users.js'
import teamMemberRouter from './teamMembers.js'
import expenseRouter from './expenses.js'
import expenseCategoriesRouter from './expenseCategories.js'
import expenseSpiltsRouter from './expenseSpilts.js'

const router = Router()

router.use('/teams', teamsRouter)
router.use('/users', usersRouter)
router.use('/teamMembers', teamMemberRouter)
router.use('/expenses', expenseRouter)
router.use('/expense-categories', expenseCategoriesRouter)
router.use('/expense-splits', expenseSpiltsRouter)

export default router
