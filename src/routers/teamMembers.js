import { Router } from 'express'
import { listTeamMembers, registerTeamMember } from '../controllers/teamMembers.js'

const router = Router()

router.get('/', listTeamMembers)
router.post('/', registerTeamMember)

export default router
