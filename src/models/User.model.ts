import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role: 'admin' | 'seller' | 'investor';
  location?: string;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    role: { type: String, enum: ['admin', 'seller', 'investor'], default: 'investor' },
    location: { type: String },
  },
  { timestamps: true }
);

export const UserModel = model<IUser>('User', userSchema);
