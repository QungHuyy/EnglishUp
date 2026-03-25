import { Request, Response, NextFunction } from 'express';
import { SystemSettingModel } from '../../../models/SystemSetting';
import { StoreItemModel } from '../../../models/StoreItem';
import { QuestTemplateModel } from '../../../models/QuestTemplate';

// --- System Settings ---
export const getSettings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const settings = await SystemSettingModel.find();
    res.status(200).json({ success: true, data: settings });
  } catch (err) { next(err); }
};

export const updateSettings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { settings } = req.body; // Array of { key, value }
    if (!Array.isArray(settings)) return res.status(400).json({ success: false, message: 'settings must be an array' });
    
    for (const s of settings) {
      await SystemSettingModel.findOneAndUpdate(
        { key: s.key },
        { value: s.value },
        { upsert: true, new: true }
      );
    }
    const updated = await SystemSettingModel.find();
    res.status(200).json({ success: true, data: updated });
  } catch (err) { next(err); }
};

// --- Store Items ---
export const getStoreItems = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const items = await StoreItemModel.find();
    res.status(200).json({ success: true, count: items.length, data: items });
  } catch (err) { next(err); }
};

export const createStoreItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await StoreItemModel.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (err) { next(err); }
};

export const updateStoreItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await StoreItemModel.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    res.status(200).json({ success: true, data: item });
  } catch (err) { next(err); }
};

export const deleteStoreItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await StoreItemModel.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    res.status(200).json({ success: true, data: {} });
  } catch (err) { next(err); }
};

// --- Quest Templates ---
export const getQuestTemplates = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const templates = await QuestTemplateModel.find();
    res.status(200).json({ success: true, count: templates.length, data: templates });
  } catch (err) { next(err); }
};

export const createQuestTemplate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const template = await QuestTemplateModel.create(req.body);
    res.status(201).json({ success: true, data: template });
  } catch (err) { next(err); }
};

export const updateQuestTemplate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const template = await QuestTemplateModel.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!template) return res.status(404).json({ success: false, message: 'Template not found' });
    res.status(200).json({ success: true, data: template });
  } catch (err) { next(err); }
};

export const deleteQuestTemplate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const template = await QuestTemplateModel.findByIdAndDelete(req.params.id);
    if (!template) return res.status(404).json({ success: false, message: 'Template not found' });
    res.status(200).json({ success: true, data: {} });
  } catch (err) { next(err); }
};
