import { ExpenseCategoryCollection } from '../db/models/expense_categories.js'

export const createExpenseCategory = async payload => {
  return await ExpenseCategoryCollection.create(payload)
}

export const getAllExpenseCategories = async () => {
  return await ExpenseCategoryCollection.find()
}
