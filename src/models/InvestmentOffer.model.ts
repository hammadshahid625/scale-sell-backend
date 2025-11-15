import { Schema, model, Document, Types } from 'mongoose';

export interface IInvestmentOffer extends Document {
  investorId: Types.ObjectId;
  businessId: Types.ObjectId;
  offeredAmount: number;
  message?: string;
  status?: 'pending' | 'accepted' | 'rejected';
  createdAt?: Date;
}

const offerSchema = new Schema<IInvestmentOffer>(
  {
    investorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', required: true },
    offeredAmount: { type: Number, required: true },
    message: { type: String },
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  },
  { timestamps: true }
);

export const InvestmentOfferModel = model<IInvestmentOffer>('InvestmentOffer', offerSchema);
