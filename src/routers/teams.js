import { Router } from 'express'
import { getTeams, registerTeam, getTeam, getTeamParams } from '../controllers/teams.js'

const router = Router()
router.post('/', registerTeam)
router.post('/find', getTeam)

router.get('/', getTeams)
router.get('/:name', getTeamParams)

export default router
