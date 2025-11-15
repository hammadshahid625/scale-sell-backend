import { Schema, model, Document, Types } from 'mongoose';

export interface IAdminAction extends Document {
  adminId: Types.ObjectId;
  actionType: 'approve_listing' | 'reject_listing' | 'release_escrow' | 'ban_user';
  targetId: Types.ObjectId;
  note?: string;
  createdAt?: Date;
}

const adminActionSchema = new Schema<IAdminAction>(
  {
    adminId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    actionType: { type: String, enum: ['approve_listing','reject_listing','release_escrow','ban_user'], required: true },
    targetId: { type: Schema.Types.ObjectId, required: true },
    note: { type: String }
  },
  { timestamps: true }
);

export const AdminActionModel = model<IAdminAction>('AdminAction', adminActionSchema);
