import mongoose, { Schema, Document } from 'mongoose';

export interface IStoreItem extends Document {
  title: string;
  description: string;
  price: number;
  type: string; // e.g. 'ROLEPLAY', 'COSMETIC', 'BOOST'
  imageUrl: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const storeItemSchema = new Schema<IStoreItem>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    type: { type: String, required: true },
    imageUrl: { type: String, required: true },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const StoreItemModel = mongoose.model<IStoreItem>('StoreItem', storeItemSchema);
