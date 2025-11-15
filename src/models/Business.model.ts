import { Schema, model, Document, Types } from 'mongoose';

export interface IBusiness extends Document {
  sellerId: Types.ObjectId;
  title: string;
  category?: string;
  description?: string;
  profit?: number;
  status?: 'pending' | 'approved' | 'sold' | 'rejected';
  askingPrice?: number;
  equityOffered?: number;
  annualRevenue?: number;
  images?: string[];
  documents?: string[];
}

const businessSchema = new Schema<IBusiness>(
  {
    sellerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    category: { type: String },
    description: { type: String },
    profit: { type: Number },
    status: { type: String, enum: ['pending', 'approved', 'sold', 'rejected'], default: 'pending' },
    askingPrice: { type: Number },
    equityOffered: { type: Number },
    annualRevenue: { type: Number },
    images: [{ type: String }],
    documents: [{ type: String }],
  },
  { timestamps: true }
);

export const BusinessModel = model<IBusiness>('Business', businessSchema);
