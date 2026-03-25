import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IMediaAsset extends Document {
  fileName: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  uploadedBy: Types.ObjectId;
  createdAt: string;
  updatedAt: string;
}

const mediaAssetSchema = new Schema<IMediaAsset>(
  {
    fileName: { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    url: { type: String, required: true },
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  {
    timestamps: true,
  }
);

export const MediaAssetModel = mongoose.model<IMediaAsset>('MediaAsset', mediaAssetSchema);
