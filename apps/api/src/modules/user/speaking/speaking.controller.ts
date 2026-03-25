import { Request, Response } from 'express';
import { UserSpeakingService } from './speaking.service';
import { z } from 'zod';

export class UserSpeakingController {
  static async pronounce(req: Request, res: Response) {
    try {
      const schema = z.object({
        audioBase64: z.string().min(1),
        mimeType: z.string(),
        targetText: z.string().min(1),
        prompt: z.string().optional()
      });
      const parsed = schema.parse(req.body);

      const result = await UserSpeakingService.evaluatePronunciation(
        parsed.audioBase64, 
        parsed.mimeType, 
        parsed.targetText, 
        parsed.prompt || ''
      );

      res.json({ success: true, data: result });
    } catch (err: any) {
      if (err instanceof z.ZodError) return res.status(400).json({ success: false, errors: err.errors });
      res.status(err.statusCode || 500).json({ success: false, message: err.message });
    }
  }

  static async startRoleplay(req: Request, res: Response) {
    try {
      const schema = z.object({ scenarioPrompt: z.string().min(1) });
      const { scenarioPrompt } = schema.parse(req.body);

      const openingLine = await UserSpeakingService.startRoleplay(scenarioPrompt);
      res.json({ success: true, data: { text: openingLine } });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  static async turnRoleplay(req: Request, res: Response) {
    try {
      const schema = z.object({
        audioBase64: z.string().min(1),
        mimeType: z.string(),
        history: z.array(z.any()),
        scenarioPrompt: z.string()
      });
      const parsed = schema.parse(req.body);

      const replyText = await UserSpeakingService.turnRoleplay(
        parsed.audioBase64,
        parsed.mimeType,
        parsed.history,
        parsed.scenarioPrompt
      );

      res.json({ success: true, data: { text: replyText } });
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ success: false, message: err.message });
    }
  }

  static async evaluateRoleplay(req: Request, res: Response) {
    try {
      const schema = z.object({
        transcript: z.array(z.any()),
        passCondition: z.string()
      });
      const parsed = schema.parse(req.body);

      const result = await UserSpeakingService.evaluateRoleplay(parsed.transcript, parsed.passCondition);
      
      res.json({ success: true, data: result });
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ success: false, message: err.message });
    }
  }
}
