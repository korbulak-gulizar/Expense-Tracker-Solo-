import { model, Schema } from 'mongoose'

const sessionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  token: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: '7d' }, // Session expires after 7 days
})

export const SessionCollection = model('Session', sessionSchema)
