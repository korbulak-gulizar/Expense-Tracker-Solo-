import { Schema, model } from 'mongoose'

export const expenseSplitSchema = new Schema(
  {
    expense_id: { type: Schema.Types.ObjectId, ref: 'expenses', required: true },
    user_id: { type: Schema.Types.ObjectId, ref: 'users', required: true },
    amount: { type: Number, required: true },
  },
  {
    timestamps: true,
  },
)

export const ExpenseSplitCollection = model('expense_splits', expenseSplitSchema)
