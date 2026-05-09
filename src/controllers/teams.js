import { createTeam, getAllTeams, getTeamByName, getTeamByNameParams } from '../services/teams.js'

export const registerTeam = async (req, res) => {
  const team = await createTeam(req.body)
  res.status(201).json({
    status: 201,
    message: 'Basarili',
    data: team,
  })
}

export const getTeams = async (req, res) => {
  const teams = await getAllTeams()

  res.status(200).json({
    status: 200,
    data: teams,
  })
}

export const getTeam = async (req, res) => {
  const team = await getTeamByName(req.body)

  res.status(200).json({
    status: 200,
    data: team,
  })
}
export const getTeamParams = async (req, res) => {
  const { name } = req.params
  const team = await getTeamByNameParams(name)

  res.status(200).json({
    status: 200,
    data: team,
  })
}
