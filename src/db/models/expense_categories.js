import { Schema, model } from 'mongoose'

export const expenseCategorySchema = new Schema(
  {
    name: { type: String, required: true },
  },
  {
    timestamps: true,
  },
)

export const ExpenseCategoryCollection = model('expense_categories', expenseCategorySchema)
