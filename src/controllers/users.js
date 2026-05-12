import { createUser, getAllUsers, updateUser } from '../services/users.js'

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
    status: 200,
    data: users,
  })
}

export const updateUserController = async (req, res) => {
  const updatedUser = await updateUser(req.body)

  res.status(200).json({
    status: 200,
    data: updatedUser,
  })
}
