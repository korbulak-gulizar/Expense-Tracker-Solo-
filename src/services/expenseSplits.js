import { ExpenseSplitCollection } from '../db/models/expense_splits.js'

export const getAllExpenseSplits = async () => {
  const expenseSplits = await ExpenseSplitCollection.find()
  return expenseSplits
}

export const createExpenseSplit = async payload => {
  const expenseSplit = await ExpenseSplitCollection.create(payload)
  return expenseSplit
}
