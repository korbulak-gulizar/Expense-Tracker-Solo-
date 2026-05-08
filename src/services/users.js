import { UserCollection } from '../db/models/user.js'

export const getAllUsers = async () => {
  const users = await UserCollection.find()
  return users
}

export const createUser = async payload => {
  //const payload = {
  //username: 'Gülizar',
  //password: '12344',
  //email: 'gulizar@example.com',
  //}
  const user = await UserCollection.create(payload)
  console.log(user)
  return user
}
