import { TeamCollection } from '../db/models/teams.js'

export const getAllTeams = async () => {
  const teams = await TeamCollection.find()
  return teams
}

export const createTeam = async payload => {
  const team = await TeamCollection.create(payload)
  console.log(team)
  return team
}

export const getTeamByName = async payload => {
  const team = await TeamCollection.findOne({ name: payload.name })
  if (!team) throw 'takim bulunamadi'
  return team
}
export const getTeamByNameParams = async name => {
  const team = await TeamCollection.findOne({ name: name })
  if (!team) throw 'takim bulunamadi'
  return team
}
