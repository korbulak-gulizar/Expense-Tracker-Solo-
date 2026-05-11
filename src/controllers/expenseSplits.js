import { createExpenseSplit, getAllExpenseSplits } from '../services/expenseSplits.js'

export const registerExpenseSplit = async (req, res) => {
  const expenseSplit = await createExpenseSplit(req.body)
  res.status(201).json({
    status: 201,
    message: 'Basarili',
    data: expenseSplit,
  })
}

export const listExpenseSplits = async (req, res) => {
  const expenseSplits = await getAllExpenseSplits()

  res.status(200).json({
    status: 200,
    data: expenseSplits,
  })
}
