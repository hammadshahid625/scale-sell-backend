import { Schema, model, Document, Types } from 'mongoose';

export interface IContract extends Document {
  businessId: Types.ObjectId;
  sellerId: Types.ObjectId;
  investorId: Types.ObjectId;
  contractText?: string;
  signedSeller?: boolean;
  signedInvestor?: boolean;
  signedAt?: Date;
}

const contractSchema = new Schema<IContract>(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', required: true },
    sellerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    investorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    contractText: { type: String },
    signedSeller: { type: Boolean, default: false },
    signedInvestor: { type: Boolean, default: false },
    signedAt: { type: Date },
  },
  { timestamps: true }
);

export const ContractModel = model<IContract>('Contract', contractSchema);
