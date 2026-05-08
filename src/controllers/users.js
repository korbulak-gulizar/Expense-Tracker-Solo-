import { createUser, getAllUsers } from '../services/users'

export const registerUser = async (req, res) => {
  const user = await createUser(req.body)
  res.status(201).json({
    status: 201,
    message: 'Basarili',
    data: user,
  })
}

export const getUsers = async (req, res) => {
  const users = await getAllUsers()

  res.status(200).json({
    data: users,
  })
}
