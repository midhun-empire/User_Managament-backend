import mongoose, { Schema, Document } from 'mongoose'

export interface IUserProfile extends Document {
  userId: string    // links to PostgreSQL User.id
  bio: string
  avatar: string
  address: string
  phone: string
}

const UserProfileSchema = new Schema<IUserProfile>(
  {
    userId:  { type: String, required: true, unique: true },
    bio:     { type: String, default: '' },
    avatar:  { type: String, default: '' },
    address: { type: String, default: '' },
    phone:   { type: String, default: '' }
  },
  { timestamps: true }
)

export const UserProfile = mongoose.model<IUserProfile>(
  'UserProfile',
  UserProfileSchema
)