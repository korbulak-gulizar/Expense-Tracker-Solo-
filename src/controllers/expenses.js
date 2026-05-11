import { createExpense, getAllExpenses } from '../services/expenses.js'

export const registerExpenses = async (req, res) => {
  const expense = await createExpense(req.body)
  res.status(201).json({
    status: 201,
    message: 'Basarili',
    data: expense,
  })
}

export const getExpenses = async (req, res) => {
  const expenses = await getAllExpenses()

  res.status(200).json({
    status: 200,
    data: expenses,
  })
}
