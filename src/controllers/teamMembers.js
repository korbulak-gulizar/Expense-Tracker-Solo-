import { createTeamMember, getAllTeamMembers } from '../services/teamMembers.js'

export const registerTeamMember = async (req, res) => {
  const teamMember = await createTeamMember(req.body)
  res.status(201).json({
    status: 201,
    message: 'Basarili',
    data: teamMember,
  })
}

export const listTeamMembers = async (req, res) => {
  const teamMembers = await getAllTeamMembers()

  res.status(200).json({
    status: 200,
    data: teamMembers,
  })
}
