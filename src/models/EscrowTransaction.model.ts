import { Schema, model, Document, Types } from 'mongoose';

export interface IEscrowTransaction extends Document {
  buyerId: Types.ObjectId;
  sellerId: Types.ObjectId;
  businessId: Types.ObjectId;
  amount: number;
  status?: 'pending' | 'holding' | 'released' | 'cancelled';
  transactionDate?: Date;
  releasedByAdmin?: boolean;
}

const escrowSchema = new Schema<IEscrowTransaction>(
  {
    buyerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    sellerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['pending','holding','released','cancelled'], default: 'holding' },
    transactionDate: { type: Date, default: Date.now },
    releasedByAdmin: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const EscrowTransactionModel = model<IEscrowTransaction>('EscrowTransaction', escrowSchema);
