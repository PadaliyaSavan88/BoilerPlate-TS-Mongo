import mongoose, { Schema, Document } from 'mongoose';

interface UserAttributes extends Document {
  name: string;
  password: string;
  username: string;
  email: string;
  country?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const UserSchema: Schema = new Schema(
  {
    username: { type: String, required: true, maxlength: 100 },
    name: { type: String, required: true, maxlength: 100 },
    password: { type: String, required: true },
    country: { type: String, maxlength: 100 },
    email: { type: String, required: true, maxlength: 100 },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model<UserAttributes>('User', UserSchema);

export { User, UserAttributes };