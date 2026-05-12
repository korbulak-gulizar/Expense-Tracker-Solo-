import { SessionCollection } from '../db/models/session.js'
import { UserCollection } from '../db/models/user.js'
import bcrypt from 'bcrypt'

export const getAllUsers = async () => {
  const users = await UserCollection.find()
  return users
}

export const createUser = async payload => {
  const hasUser = await UserCollection.findOne({ email: payload.email })
  if (hasUser) {
    throw new Error('Email already exists')
  }

  const encryptedPassword = await bcrypt.hash(payload.password, 10)
  //const payload = {
  //username: 'Gülizar',
  //password: '12344',
  //email: 'gulizar@example.com',
  //}

  console.log({ encryptedPassword })
  const user = await UserCollection.create({
    ...payload,
    password: encryptedPassword,
  })
  return user
}

export const updateUser = async payload => {
  const { id, ...updateData } = payload
  const updatedUser = await UserCollection.findByIdAndUpdate(id, updateData, { new: true })
  return updatedUser
}

export const loginUser = async payload => {
  const user = await UserCollection.findOne({ email: payload.email })
  if (!user) {
    throw new Error('User not found')
  }

  const isPasswordValid = await bcrypt.compare(payload.password, user.password)
  if (!isPasswordValid) {
    throw new Error('Invalid password')
  }

  await SessionCollection.deleteOne({ userId: user._id })

  const token = generateToken() // TODO:Implement your token generation logic here
  await SessionCollection.create({ userId: user._id, token })

  return { user, token }
}

export const logoutUser = async userId => {
  await SessionCollection.deleteOne({ userId })
}
