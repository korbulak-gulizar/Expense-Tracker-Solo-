import { Schema, model } from 'mongoose'

export const expenseCategorySchema = new Schema(
  {
    team_id: { type: Schema.Types.ObjectId, ref: 'teams', required: true },
    name: { type: String, required: true },
  },
  {
    timestamps: true,
  },
)

export const ExpenseCategoryCollection = model('expense_categories', expenseCategorySchema)
