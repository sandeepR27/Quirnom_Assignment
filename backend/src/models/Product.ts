import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  price: number;
  location?: string;
  images: string[];
  merchant: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true, index: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    subcategory: { type: String },
    price: { type: Number, required: true, index: true },
    location: { type: String, index: true },
    images: { type: [String], default: [] },
    merchant: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true }
  },
  { timestamps: true }
);

ProductSchema.index({ title: 'text', description: 'text' });

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
