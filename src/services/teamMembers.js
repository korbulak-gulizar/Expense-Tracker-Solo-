import { TeamMemberCollection } from '../db/models/team_members.js'

export const getAllTeamMembers = async () => {
  const teamMembers = await TeamMemberCollection.find()
  return teamMembers
}

export const createTeamMember = async payload => {
  const teamMember = await TeamMemberCollection.create(payload)
  return teamMember
}
