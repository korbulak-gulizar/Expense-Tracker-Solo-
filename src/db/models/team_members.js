import { Schema, model } from 'mongoose'

export const teamMemberSchema = new Schema(
  {
    team_id: { type: Schema.Types.ObjectId, ref: 'teams', required: true },
    user_id: { type: Schema.Types.ObjectId, ref: 'users', required: true },
    role: { type: String, default: 'member' },
  },
  {
    timestamps: true,
  },
)

// Aynı kullanıcı aynı takıma iki kere eklenemesin
teamMemberSchema.index({ team_id: 1, user_id: 1 }, { unique: true })

export const TeamMemberCollection = model('team_members', teamMemberSchema)
