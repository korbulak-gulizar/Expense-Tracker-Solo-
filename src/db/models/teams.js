import { Schema, model } from 'mongoose'

export const teamSchema = new Schema(
  {
    name: { type: String, required: true },
  },
  {
    timestamps: true,
  },
)

export const TeamCollection = model('teams', teamSchema)
