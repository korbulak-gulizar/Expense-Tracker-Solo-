import { ExpenseCollection } from '../db/models/expenses.js'

export const getAllExpenses = async () => {
  const expenses = await ExpenseCollection.find()
  return expenses
}

export const createExpense = async payload => {
  const expense = await ExpenseCollection.create(payload)
  return expense
}
