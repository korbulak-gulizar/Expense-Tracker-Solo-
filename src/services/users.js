import { UserCollection } from '../db/models/user.js'

export const getAllUsers = async () => {
  const users = await UserCollection.find()
  return users
}
