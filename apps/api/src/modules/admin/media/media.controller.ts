import { Request, Response, NextFunction } from 'express';
import { MediaAssetModel } from '../../../models/MediaAsset';
import { sendSuccess } from '../../../utils/apiResponse';
import { AppError } from '../../../utils/appError';
import { ErrorCode } from '@englishup/shared-types';

export const uploadMedia = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.file) {
      throw new AppError(400, 'No file uploaded', ErrorCode.VALIDATION_ERROR);
    }
    
    // Configured by multer
    const { filename, originalname, mimetype, size } = req.file;
    const url = `/uploads/${filename}`;
    const adminId = req.user!.userId;

    const mediaAsset = new MediaAssetModel({
      fileName: filename,
      originalName: originalname,
      mimeType: mimetype,
      size,
      url,
      uploadedBy: adminId
    });

    await mediaAsset.save();
    sendSuccess(res, mediaAsset, 'File uploaded successfully', 201);
  } catch (error) {
    next(error);
  }
};

export const getMediaAssets = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const assets = await MediaAssetModel.find().sort({ createdAt: -1 });
    sendSuccess(res, assets, 'Media assets retrieved successfully');
  } catch (error) {
    next(error);
  }
};
