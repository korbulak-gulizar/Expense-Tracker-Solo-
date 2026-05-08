import { Schema, model } from 'mongoose'

export const expenseSchema = new Schema(
  {
    team_id: { type: Schema.Types.ObjectId, ref: 'teams', required: true },

    created_by: { type: Schema.Types.ObjectId, ref: 'users', required: true },

    category_id: { type: Schema.Types.ObjectId, ref: 'expense_categories', required: true },

    amount: { type: Number, required: true },

    description: { type: String },

    date: { type: Date, required: true },
  },
  {
    timestamps: true,
  },
)

export const ExpenseCollection = model('expenses', expenseSchema)
